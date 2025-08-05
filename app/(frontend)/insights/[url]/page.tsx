import type { Metadata } from "next";

import { RelatedPosts } from "@/blocks/RelatedPosts/Component";
import configPromise from "@payload-config";
import { getPayload } from "payload";
import { draftMode } from "next/headers";
import React, { cache } from "react";
import RichText from "@/components/RichText";

import type { Post } from "@/payload-types";

import { PostHero } from "@/heros/PostHero";
import { generateMeta } from "@/utilities/generateMeta";

import { LivePreviewListener } from "@/components/LivePreviewListener";
import { Header } from "@/components/Header/header";
import Footer from "@/components/Footer/footer";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import { heroSectionThreeData } from "./data";

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise });
  const posts = await payload.find({
    collection: "posts",
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  });

  const params = posts.docs.map(({ slug }) => {
    return { slug };
  });

  return params;
}

type Args = {
  params: Promise<{
    url?: string;
  }>;
};

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode();
  const { url = "" } = await paramsPromise;
  const post = await queryPostByUrl({ url });

  if (!post) {
    return null;
  }

  return (
    <>
      <article className="pt-16 pb-16 bg-white text-black " data-theme="light">
        {/* Allows redirects for valid pages too */}

        {draft && <LivePreviewListener />}

        <PostHero post={post} />

        <div className="flex flex-col items-center gap-4 pt-8">
          <div className="container p-4 md:p-8  ">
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
      <HeroSectionThree
        backgroundImage={heroSectionThreeData.backgroundImage}
        title={heroSectionThreeData.title}
        buttonText={heroSectionThreeData.buttonText}
        buttonLink={heroSectionThreeData.buttonLink}
      />
    </>
  );
}

export async function generateMetadata({
  params: paramsPromise,
}: Args): Promise<Metadata> {
  const { url = "" } = await paramsPromise;
  const post = await queryPostByUrl({ url });

  return generateMeta({ doc: post });
}

const queryPostByUrl = cache(async ({ url }: { url: string }) => {
  const { isEnabled: draft } = await draftMode();

  const payload = await getPayload({ config: configPromise });

  const result = await payload.find({
    collection: "posts",
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: url,
      },
    },
  });

  return result.docs?.[0] || null;
});