import { unstable_cache } from 'next/cache';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getPayload } from 'payload';
import configPromise from '@payload-config';
import { ArticlesList } from './components/ArticlesList';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Insightful Articles on AI & Technology | Dotnitron',
  description: 'Explore our collection of expert articles on AI, technology trends, and business innovation. Stay updated with the latest insights from Dotnitron Technologies.',
  keywords: ['AI articles', 'technology insights', 'business innovation', 'tech trends', 'Dotnitron blog', 'AI research'],
  authors: [{ name: 'Dotnitron Technologies' }],
};

const POSTS_PER_PAGE = 10;

const getAllPosts = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise });
    
    const { docs: posts } = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { _status: { equals: 'published' } },
          { postType: { equals: 'insight' } }
        ]
      },
      sort: '-publishedAt',
      depth: 2, // To get author and category data
      limit: 100, // Fetch up to 100 posts at once
    });

    return posts;
  },
  ['articles-all-posts'],
  { revalidate: 3600 } // Revalidate every hour
);

export default async function ArticlesPage() {
  const allPosts = await getAllPosts();

  if (!allPosts?.length) {
    return notFound();
  }

  // Filter out posts with missing required fields and ensure type compatibility
  const validPosts = allPosts
    .filter((post) => {
      // Ensure required fields exist
      return Boolean(
        post &&
        post.id &&
        post.title &&
        post.slug &&
        post.publishedAt
      );
    })
    .map(post => ({
      id: String(post.id),
      title: String(post.title),
      slug: String(post.slug),
      publishedAt: String(post.publishedAt),
      content: post.content || null,
      meta: post.meta || {},
      readTime: post.readTime || 5,
      populatedAuthors: post.populatedAuthors || null,
      categories: post.categories || null,
      heroImage: post.heroImage || null,
    }));

  if (!validPosts.length) {
    return notFound();
  }

  return (
    <div className="bg-white text-black page-wrapper py-24">
      
      <div className="container px-6 mx-auto">
        <div className="w-full flex flex-col pb-8 pt-16">
          <div className="w-full pb-20">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 md:mb-12">
              Latest <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">Articles</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Explore our collection of articles, insights, and thought leadership pieces.
            </p>
          </div>
          <ArticlesList posts={validPosts} />
        </div>
      </div>
      
    </div>
  );
}