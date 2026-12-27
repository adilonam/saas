import { PrismaClient } from '../prisma/generated/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as fs from 'fs';
import * as path from 'path';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

interface BlogPostData {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string;
  content: string;
  coverImage?: string;
  relatedTools?: string;
  category?: string;
  publishedAt?: string;
}

async function seedBlogPosts() {
  try {
    console.log('Starting blog post seeding...');
    
    const seedDataPath = path.join(__dirname, 'seed-blog-posts.json');
    const seedData = JSON.parse(fs.readFileSync(seedDataPath, 'utf8')) as { posts: BlogPostData[] };

    // Merge per-article JSON files (scripts/blog-*-article.json). Article files win on slug match
    // so new SEO guides can live in a dedicated file and still seed on deploy.
    const articleFiles = fs
      .readdirSync(__dirname)
      .filter((f) => f.startsWith('blog-') && f.endsWith('-article.json'))
      .sort();
    for (const file of articleFiles) {
      try {
        const articleData = JSON.parse(
          fs.readFileSync(path.join(__dirname, file), 'utf8')
        ) as { posts: BlogPostData[] };
        for (const post of articleData.posts || []) {
          const idx = seedData.posts.findIndex((p) => p.slug === post.slug);
          if (idx >= 0) {
            seedData.posts[idx] = { ...seedData.posts[idx], ...post };
            console.log(`↪ Merged article file into seed: ${file} (${post.slug})`);
          } else {
            seedData.posts.push(post);
            console.log(`↪ Added from article file: ${file} (${post.slug})`);
          }
        }
      } catch (err) {
        console.error(`✗ Failed to merge ${file}:`, err instanceof Error ? err.message : err);
      }
    }
    
    let created = 0;
    let updated = 0;
    let skipped = 0;
    
    for (const post of seedData.posts) {
      try {
        const existing = await prisma.blogPost.findUnique({
          where: { slug: post.slug },
        });
        
        if (existing) {
          // Skip no-op updates so Prisma @updatedAt stays stable across deploys.
          // Sitemap lastmod uses updatedAt — rewriting every post on every build
          // made all /blog/* look freshly changed and hurt crawl/index signals.
          const nextCover = post.coverImage || null;
          const nextRelated = post.relatedTools || null;
          const nextCategory = post.category || null;
          const nextPublishedAt = post.publishedAt
            ? new Date(post.publishedAt)
            : null;
          const contentUnchanged =
            existing.title === post.title &&
            existing.metaDescription === post.metaDescription &&
            existing.keywords === post.keywords &&
            existing.content === post.content &&
            (existing.coverImage ?? null) === nextCover &&
            (existing.relatedTools ?? null) === nextRelated &&
            (existing.category ?? null) === nextCategory &&
            existing.status === 'PUBLISHED' &&
            (nextPublishedAt === null ||
              (existing.publishedAt !== null &&
                existing.publishedAt.getTime() === nextPublishedAt.getTime()));

          if (contentUnchanged) {
            // One-time repair: the Dec 25, 2026 build rewrote every post's updatedAt.
            // Restore the date of the last actual content change recorded in Git.
            const repairStart = new Date('2026-12-25T09:31:38.000Z');
            const repairEnd = new Date('2026-12-25T09:31:40.000Z');
            if (existing.updatedAt >= repairStart && existing.updatedAt < repairEnd) {
              const repairDates = JSON.parse(
                fs.readFileSync(path.join(__dirname, 'blog-lastmod-repair.json'), 'utf8')
              ) as Record<string, string>;
              const repaired = repairDates[post.slug];
              if (repaired) {
                await prisma.blogPost.updateMany({
                  where: { slug: post.slug, updatedAt: existing.updatedAt },
                  data: { updatedAt: new Date(repaired) },
                });
                console.log(`↷ Restored last modified date: ${post.slug} (${repaired})`);
              }
            }
            skipped++;
            console.log(`↷ Unchanged (skip): ${post.slug}`);
          } else {
            await prisma.blogPost.update({
              where: { slug: post.slug },
              data: {
                title: post.title,
                metaDescription: post.metaDescription,
                keywords: post.keywords,
                content: post.content,
                coverImage: nextCover,
                relatedTools: nextRelated,
                category: nextCategory,
                ...(nextPublishedAt ? { publishedAt: nextPublishedAt } : {}),
                status: 'PUBLISHED',
              },
            });
            updated++;
            console.log(`✓ Updated: ${post.slug}`);
          }
        } else {
          // Create new post
          await prisma.blogPost.create({
            data: {
              slug: post.slug,
              title: post.title,
              metaDescription: post.metaDescription,
              keywords: post.keywords,
              content: post.content,
              coverImage: post.coverImage || null,
              relatedTools: post.relatedTools || null,
              category: post.category || null,
              publishedAt: post.publishedAt ? new Date(post.publishedAt) : new Date(),
              status: 'PUBLISHED',
            },
          });
          created++;
          console.log(`✓ Created: ${post.slug}`);
        }
      } catch (error) {
        console.error(`✗ Error processing ${post.slug}:`, error instanceof Error ? error.message : error);
        skipped++;
      }
    }
    
    console.log(`\nSeeding complete:`);
    console.log(`  Created: ${created}`);
    console.log(`  Updated: ${updated}`);
    console.log(`  Skipped: ${skipped}`);
    console.log(`  Total: ${seedData.posts.length}`);
    
    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ FATAL: Error seeding blog posts:', error);
    await prisma.$disconnect();
    process.exit(1); // Fail loudly so build catches it
  }
}

// Run if called directly
seedBlogPosts().catch(err => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});
