import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import Link from "next/link";
import { format } from 'date-fns';
import { formatAuthors } from '@/utilities/formatAuthors';
import Image from 'next/image';

// This component is now a Server Component by default
export const dynamic = 'force-static';
export const revalidate = 600;

// Cache the posts query at the page level
const getInsightPosts = unstable_cache(
  async (category?: string) => {
    const payload = await getPayload({ config: configPromise });
    
    const andConditions: any[] = [
      { postType: { equals: "insight" } },
      { _status: { equals: "published" } },
    ];

    // Add category filter if provided
    if (category && category !== 'All') {
      andConditions.push({
        'categories.title': {
          equals: category,
        },
      });
    }

    const result = await payload.find({
      collection: "posts",
      where: {
        and: andConditions,
      },
      depth: 2,
      sort: "-publishedAt",
      limit: 4,
      overrideAccess: false,
    });
    return result;
  },
  ["featured-insights"],
  {
    revalidate: 600,
    tags: ["insights"],
  }
);

// Cache the categories query
const getAllCategories = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "categories",
      limit: 100,
      sort: "title",
      overrideAccess: false,
    });
    return result.docs;
  },
  ["all-categories"],
  {
    revalidate: 600,
    tags: ["categories"],
  }
);

interface FeaturedInsightsProps {
  searchParams?: { [key: string]: string | string[] | undefined };
  category?: string;
}

async function getData(category?: string) {
  const [posts, allCategories] = await Promise.all([
    getInsightPosts(category && category !== 'All' ? category : undefined),
    getAllCategories()
  ]);
  
  return { posts, allCategories };
}

export default async function FeaturedInsights({ searchParams = {} }: FeaturedInsightsProps) {
  // Safely get category from searchParams
  const categoryParam = Array.isArray(searchParams?.category) 
    ? searchParams.category[0] 
    : searchParams?.category;
  
  const selectedCategory = typeof categoryParam === 'string' ? categoryParam : 'All';
  
  // Fetch data
  const { posts, allCategories } = await getData(selectedCategory);

  // Format categories for the filter
  const categories = ["All", ...allCategories.map(cat => cat.title as string)];
  
  // Format posts for display
  const insights = posts.docs.map((post) => {
    // Get the first category for this post
    const postCategory = Array.isArray(post.categories) && post.categories.length > 0
      ? typeof post.categories[0] === 'object' && post.categories[0] !== null
        ? post.categories[0].title || "Uncategorized"
        : post.categories[0] || "Uncategorized"
      : "Uncategorized";

    // Format the date
    const publishedDate = post.publishedAt ? new Date(post.publishedAt) : new Date();
    const formattedDate = format(publishedDate, 'MMMM d, yyyy');
    
    // Get author name using populatedAuthors
    const authorName = post.populatedAuthors && post.populatedAuthors.length > 0
      ? formatAuthors(post.populatedAuthors.filter((author): author is NonNullable<typeof author> => Boolean(author)))
      : 'dotnitron';
    
    // Get the image URL - handling both string and Media type
    const imageUrl = typeof post.heroImage === 'object' && post.heroImage?.url 
      ? post.heroImage.url 
      : post.heroImage || '/placeholder-image.jpg';

    // Extract description from meta or content
    const extractTextFromContent = (content: any): string => {
      if (!content?.root?.children) return '';
      
      // Extract text from the first text node we find
      const extractText = (nodes: any[]): string => {
        for (const node of nodes) {
          if (node.text) return node.text;
          if (node.children) {
            const text = extractText(node.children);
            if (text) return text;
          }
        }
        return '';
      };
      
      return extractText(content.root.children);
    };

    // Get description from meta or extract from content
    const descriptionText = post.meta?.description 
      ? post.meta.description 
      : extractTextFromContent(post.content);
      
    // Clean up and limit the description
    const sanitizedDescription = descriptionText 
      ? descriptionText
          .replace(/\s+/g, ' ') // Replace multiple spaces with single space
          .replace(/^\s+|\s+$/g, '') // Trim whitespace
          .substring(0, 250) // Increased length for featured posts (2-3 lines)
          .replace(/\s+\S*$/, '') + '...' // Don't cut off mid-word
      : 'Read more...';

    return {
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: sanitizedDescription,
      image: imageUrl,
      category: postCategory,
      author: authorName,
      date: formattedDate,
      readTime: post.readTime || "5 min read"
    };
  });
  
  // Get the featured post (first in the array) and other posts
  const featuredPost = insights[0];
  const otherPosts = insights.slice(1);

  return (
    <section className="py-20 font-inter">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured <span className="bg-gradient-to-r from-[#D420FF] to-[#FF6A00] bg-clip-text text-transparent">Insights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends, best practices, and insights from our team of experts.
            Discover valuable knowledge that can help drive your next project's success.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => {
            const isActive = category === selectedCategory || (index === 0 && selectedCategory === 'All');
            const searchParams = new URLSearchParams();
            if (index !== 0) {
              searchParams.set('category', category);
            }
            
            return (
              <Link
                key={index}
                href={index === 0 ? '?' : `?${searchParams.toString()}`}
                scroll={false}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D420FF] to-[#FF6A00] text-white shadow-md hover:shadow-lg hover:shadow-[#FF6A00]/30' 
                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-gray-200 hover:border-gray-300'
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
        
        {/* Featured Article */}
        {featuredPost && (
          <div className="mb-16 group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#D420FF]/5 to-[#FF6A00]/5 rounded-2xl transform group-hover:scale-[1.01] transition-all duration-500"></div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-gray-200 relative z-10">
              <div className="md:flex">
                <div className="md:w-1/2 relative">
                  <div className="relative w-full h-[20rem] md:h-[20rem] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
                    <Image 
                      src={typeof featuredPost.image === 'object' ? featuredPost.image.url || '/images/placeholder.jpg' : featuredPost.image || '/images/placeholder.jpg'} 
                      alt={featuredPost.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                      priority
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                      <div className="flex items-center space-x-3">
                        <span className="px-3 py-1 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] text-white text-xs rounded-full font-medium shadow-lg">
                          Featured
                        </span>
                        <span className="px-3 py-1 bg-white/90 text-gray-800 text-xs rounded-full font-medium border border-white/20">
                          {featuredPost.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-10 flex flex-col">
                  <div className="flex-grow">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] transition-all duration-500">
                      {featuredPost.title}
                    </h3>
                    
                    {/* Author and Date */}
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-1.5 text-gray-400" />
                        {featuredPost.author}
                      </span>
                      <span className="mx-2">•</span>
                      <span>{featuredPost.date}</span>
                    </div>
                    
                    {/* Description */}
                    <div className="mb-6 min-h-[4.5rem] overflow-hidden">
                      <p className="text-gray-600 text-base leading-relaxed line-clamp-3" style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {featuredPost.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1.5 text-gray-400" />
                      {featuredPost.readTime}
                    </div>
                    <Link 
                      href={`/articles/${featuredPost.slug}`}
                      className="inline-flex items-center group text-gray-700 hover:text-[#D420FF] font-medium transition-colors duration-300"
                    >
                      Read more
                      <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-all duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map((post, index) => (
            <article 
              key={post.id || index}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-gray-200"
            >
              <div className="relative overflow-hidden">
                <div className="relative w-full h-48">
                  <Image 
                    src={typeof post.image === 'object' && post.image !== null ? post.image.url || '/images/placeholder.jpg' : post.image || '/images/placeholder.jpg'} 
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs rounded-full font-medium border border-white/20">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#D420FF] group-hover:to-[#FF6A00] transition-all duration-500">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-gray-400" />
                      {post.date}
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="w-3.5 h-3.5 mr-1 text-gray-400" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <Link 
                    href={`/articles/${post.slug}`}
                    className="inline-flex items-center text-sm text-gray-600 hover:text-[#D420FF] font-medium transition-colors duration-300 group-hover:translate-x-0.5"
                  >
                    Read more
                    <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/articles"
            className="inline-flex items-center justify-center group relative overflow-hidden px-8 py-4 rounded-full text-white font-medium transition-all duration-300 bg-gradient-to-r from-[#D420FF] to-[#FF6A00] hover:shadow-xl hover:shadow-[#FF6A00]/30 hover:to-[#D420FF] hover:from-[#FF6A00] transform hover:-translate-y-0.5"
          >
            <span className="relative z-10 flex items-center">
              View All Insights
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#FF6A00] to-[#D420FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
};