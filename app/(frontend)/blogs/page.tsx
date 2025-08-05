import type { Metadata } from "next/types";

import { CollectionArchive } from "@/components/CollectionArchive";
import { PageRange } from "@/components/PageRange";
import { Pagination } from "@/components/Pagination";
import configPromise from "@payload-config";
import { getPayload } from "payload";
import React from "react";
import PageClient from "./page.client";
import { Header } from "@/components/Header/header";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import Footer from "@/components/Footer/footer";
import { heroSectionThreeData, heroSectionTwoData } from "../insights/pageData";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";

export const dynamic = "force-static";
export const revalidate = 600;

export default async function Page() {
  const payload = await getPayload({ config: configPromise });

  const posts = await payload.find({
    collection: "posts",
    depth: 2, 
    limit: 100,
    overrideAccess: false,
    where: {
      postType: {
        equals: "blog"
      }
    }
  });
  return (
    <div className="bg-white text-black">
      <Header />
      <HeroSectionTwo
        backgroundImage={heroSectionTwoData.backgroundImage}
        heading={"Explore Our Blog"}
        subheading={
          "Stay updated with fresh perspectives, practical tips, and the latest stories from the world of AI, technology, and business innovation. Our blog is your go-to destination for engaging content that breaks down complex topics, shares success stories, and offers real-world advice you can apply."
        }
        description={
          "Browse through articles designed to inspire, inform, and guide your journey through the digital landscape — from emerging trends to actionable strategies that drive impact."
        }
        buttonText={heroSectionTwoData.buttonText}
        buttonLink={heroSectionTwoData.buttonLink}
      />
      <div className="container px-6 pb-6 mx-auto ">
        <div className="flex flex-wrap">
          <div className="w-full flex flex-col md:flex-row pb-8 pt-16">
            <div className="w-full lg:w-1/2 animation-item">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 md:mb-12 md:px-4">
                Blogs
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="container p-4 md:p-8 mx-auto w-full md:px-10">
        {/* <PageClient /> */}

        {/* <div className="container mb-8">
          <PageRange
            collection="posts"
            currentPage={posts.page}
            limit={3}
            totalDocs={posts.totalDocs}
          />
        </div> */}

        <CollectionArchive posts={posts.docs} />

        <div className="container p-4 md:p-8">
          {posts.totalPages > 1 && posts.page && (
            <Pagination page={posts.page} totalPages={posts.totalPages} />
          )}
        </div>
      </div>
      <HeroSectionThree
        backgroundImage={heroSectionThreeData.backgroundImage}
        title={heroSectionThreeData.title}
        buttonText={heroSectionThreeData.buttonText}
        buttonLink={heroSectionThreeData.buttonLink}
      />
      <Footer />
    </div>
  );
}

export function generateMetadata(): Metadata {
  return {
    title: `Latest Blogs on AI, Technology & Business Innovation | Dotnitron`,
    description: `Explore expert-written blogs featuring insights on AI, automation, and digital transformation. Stay informed with trends, strategies, and practical advice to grow your business.`,
  };
}
