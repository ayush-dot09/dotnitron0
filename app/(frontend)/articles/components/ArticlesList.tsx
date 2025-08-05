'use client';

import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { formatAuthors } from '@/utilities/formatAuthors';
import { Clock, User, Calendar } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  content?: any;
  meta?: {
    description?: string | null;
    image?: any;
  } | null;
  readTime?: number | string;
  populatedAuthors?: Array<{
    id?: string | null;
    name?: string | null;
  }> | null;
  categories?: Array<{
    id?: string | null;
    title?: string | null;
  } | string> | null;
  heroImage?: any;
}

interface ArticlesListProps {
  posts: Post[];
}

export function ArticlesList({ posts }: ArticlesListProps) {
  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-16 max-w-3xl mx-auto px-4">
        <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-r from-[#D420FF]/10 to-[#FF6A00]/10 flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-[#FF6A00]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No articles found</h3>
        <p className="text-gray-600 dark:text-gray-300">Check back later for new content or explore our other pages.</p>
      </div>
    );
  }

  // Extract text from content structure (same logic as FeaturedInsights)
  const extractTextFromContent = (content: any): string => {
    if (!content?.root?.children) return '';
    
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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
      {posts.map((post) => {
        // Skip posts with missing essential data
        if (!post.id || !post.title || !post.slug) {
          console.warn('Skipping post with missing essential data:', post);
          return null;
        }

        // Handle image URL with comprehensive fallback
        const getImageUrl = () => {
          if (typeof post.heroImage === 'object' && post.heroImage?.url) {
            return post.heroImage.url;
          }
          if (typeof post.heroImage === 'string' && post.heroImage) {
            return post.heroImage;
          }
          if (post.meta?.image?.url) {
            return post.meta.image.url;
          }
          return '/images/placeholder.jpg';
        };

        const imageUrl = getImageUrl();

        // Handle author name with comprehensive null checks
        const getAuthorName = () => {
          if (!post.populatedAuthors || !Array.isArray(post.populatedAuthors) || post.populatedAuthors.length === 0) {
            return 'dotnitron';
          }
          
          const validAuthors = post.populatedAuthors.filter((author): author is NonNullable<typeof author> => 
            Boolean(author && author.name)
          );
          
          if (validAuthors.length === 0) {
            return 'dotnitron';
          }

          try {
            return formatAuthors(validAuthors);
          } catch (error) {
            console.warn('Error formatting authors:', error);
            return 'dotnitron';
          }
        };

        const authorName = getAuthorName();

        // Safe date formatting
        const getFormattedDate = () => {
          try {
            const publishedDate = post.publishedAt ? new Date(post.publishedAt) : new Date();
            return format(publishedDate, 'MMMM d, yyyy');
          } catch (error) {
            console.warn('Error formatting date:', error);
            return format(new Date(), 'MMMM d, yyyy');
          }
        };

        const formattedDate = getFormattedDate();

        // Get description with comprehensive fallback
        const getDescription = () => {
          // Try meta description first
          if (post.meta?.description && typeof post.meta.description === 'string' && post.meta.description.trim()) {
            return post.meta.description.trim();
          }
          
          // Try extracting from content
          const contentText = extractTextFromContent(post.content);
          if (contentText && contentText.trim()) {
            return contentText.trim();
          }
          
          return 'Click to read more about this article.';
        };

        const descriptionText = getDescription();
          
        // Clean up and limit the description
        const sanitizedDescription = descriptionText 
          ? descriptionText
              .replace(/\s+/g, ' ') // Replace multiple spaces with single space
              .replace(/^\s+|\s+$/g, '') // Trim whitespace
              .substring(0, 150) // Limit length
              .replace(/\s+\S*$/, '') + '...' // Don't cut off mid-word
          : 'Click to read more about this article.';

        // Handle readTime formatting with better type checking
        const getReadTimeDisplay = () => {
          if (typeof post.readTime === 'number' && post.readTime > 0) {
            return `${post.readTime} min read`;
          }
          if (typeof post.readTime === 'string' && post.readTime.trim()) {
            return post.readTime.includes('min') ? post.readTime : `${post.readTime} min read`;
          }
          return '5 min read';
        };

        const readTimeDisplay = getReadTimeDisplay();

        // Safely handle categories with comprehensive validation
        const getValidCategories = () => {
          if (!Array.isArray(post.categories)) {
            return [];
          }
          
          return post.categories
            .filter(cat => {
              if (!cat) return false;
              if (typeof cat === 'string') return cat.trim() !== '';
              return typeof cat === 'object' && cat.title && typeof cat.title === 'string' && cat.title.trim() !== '';
            })
            .map(cat => {
              if (typeof cat === 'string') {
                return { title: cat.trim() };
              }
              return {
                ...cat,
                title: cat.title!.trim()
              };
            });
        };

        const postCategories = getValidCategories();

        return (
          <article 
            key={post.id} 
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden flex flex-col h-full border border-gray-100 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-transparent"
          >
            <Link href={`/articles/${post.slug}`} className="h-full flex flex-col">
              <div className="relative overflow-hidden">
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={post.title}
                    width={600}
                    height={338}
                    className="w-full h-48 md:h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/images/placeholder.jpg';
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6 pt-16 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-[#D420FF] to-[#FF6A00] text-white">
                      Read Article
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                {/* Categories - Only show if we have valid categories */}
                {postCategories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {postCategories.slice(0, 2).map((category, i) => (
                      <span 
                        key={category.id || `cat-${i}`}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-[#D420FF]/10 to-[#FF6A00]/10 text-[#FF6A00] dark:text-[#FF8A3D] border border-[#FF6A00]/20 dark:border-[#FF6A00]/30 hover:from-[#D420FF]/20 hover:to-[#FF6A00]/20 transition-colors"
                      >
                        {category.title}
                      </span>
                    ))}
                    {postCategories.length > 2 && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                        +{postCategories.length - 2} more
                      </span>
                    )}
                  </div>
                )}
                
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent group-hover:from-[#D420FF] group-hover:to-[#FF6A00] transition-all duration-500">
                  {post.title}
                </h2>
                
                {/* Author and Date info */}
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3 space-x-3">
                  <div className="flex items-center">
                    <User className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                    <span className="font-medium text-gray-700 dark:text-gray-300">{authorName}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                    <time dateTime={post.publishedAt}>
                      {formattedDate}
                    </time>
                  </div>
                </div>
                
                {/* Description */}
                <div className="text-gray-600 dark:text-gray-300 mb-4 flex-1">
                  <p className="line-clamp-3">
                    {sanitizedDescription}
                  </p>
                </div>
                
                {/* Read time */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center space-x-1.5 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{readTimeDisplay}</span>
                  </div>
                </div>
              </div>
            </Link>
          </article>
        );
      }).filter(Boolean)} {/* Filter out null entries */}
    </div>
  );
}