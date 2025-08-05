import type { Metadata } from "next";
import { RelatedPosts } from "@/blocks/RelatedPosts/Component";
import configPromise from "@payload-config";
import { getPayload } from "payload";
import { draftMode } from "next/headers";
import React from "react";
import RichText from "@/components/RichText";
import { PostHero } from "@/heros/PostHero";
import { generateMeta } from "@/utilities/generateMeta";
import { LivePreviewListener } from "@/components/LivePreviewListener";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import { heroSectionThreeData } from "@/app/(frontend)/insights/[url]/data";

const queryPostBySlug = async ({ slug }: { slug: string }) => {
  const payload = await getPayload({ config: configPromise });
  
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: {
      slug: { equals: slug },
      postType: { equals: 'insight' },
      _status: { equals: 'published' },
    },
    depth: 2, // To get author and category data
  });

  return posts[0] || null;
};

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise });
  const posts = await payload.find({
    collection: "posts",
    draft: false,
    where: {
      postType: { equals: 'insight' },
      _status: { equals: 'published' },
    },
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  });

  return posts.docs.map(({ slug }) => ({
    slug,
  }));
}

type Args = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ArticlePage({ params }: Args) {
  const draftModeState = await draftMode();
  const isDraft = draftModeState.isEnabled || false;
  
  // Await params before accessing its properties
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  
  const post = await queryPostBySlug({ slug });

  if (!post) {
    return null;
  }

  return (
    <>
      <article className="pt-16 pb-16 bg-white text-black" data-theme="light">
        {isDraft && <LivePreviewListener />}

        <PostHero post={post} />

        <div className="flex flex-col items-center gap-4 pt-8">
          <div className="container p-4 md:p-8">
            <RichText
              className="max-w-[48rem] mx-auto"
              data={post.content}
              enableGutter={false}
            />
            {post.relatedPosts && post.relatedPosts.length > 0 && (
              <RelatedPosts
                className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
                docs={post.relatedPosts.filter(
                  (post) => typeof post === "object"
                )}
              />
            )}
          </div>
        </div>
      </article>
    </>
  );
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  // Await params before accessing its properties
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  
  const post = await queryPostBySlug({ slug });
  
  if (!post) {
    return {
      title: 'Article not found',
    };
  }

  return generateMeta({ doc: post });
}