import { Header } from "@/components/Header/header";
import HeroSectionTwo from "@/components/HeroSection/heroSectionTwo";
import InsightsSection from "@/components/FeatureCards/insightsSection";
import InsightsGrid from "@/components/FeatureCards/insightsGrid";
import HeroSectionThree from "@/components/HeroSection/heroSectionThree";
import Footer from "@/components/Footer/footer";
import configPromise from "@payload-config";
import { getPayload } from "payload";
import { unstable_cache } from "next/cache";
import { Suspense } from "react";

import {
  heroSectionTwoData,
  heroSectionThreeData,
} from "@/app/(frontend)/insights/pageData";

export const dynamic = "force-static";
export const revalidate = 600;

// Cache the posts query at the page level
const getInsightPosts = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise });
    return payload.find({
      collection: "posts",
      where: {
        and: [
          {
            postType: {
              equals: "insight"
            }
          },
          {
            _status: {
              equals: 'published'
            }
          }
        ]
      },
      depth: 2,
      sort: '-publishedAt',
      limit: 100,
      overrideAccess: false
    });
  },
  ["insights-page"],
  {
    revalidate: 600,
    tags: ["insights"]
  }
);

export default async function InnovationHub() {
  const posts = await getInsightPosts();

  // Transform posts data to match the expected format for InsightsGrid
  const insightsGridData = posts.docs
    .filter(post => post.title && post.slug) // Ensure we have valid posts
    .map(post => ({
      href: `/insights/${post.slug}`,
      imgSrc: post.heroImage?.url || "/images/insights/blog-bg-1.webp",
      category: post.categories?.[0]?.name || "",
      title: post.title
    }));

  return (
    <div className="bg-white text-black page-wrapper">
      <Header />
      <HeroSectionTwo
        backgroundImage={heroSectionTwoData.backgroundImage}
        heading={heroSectionTwoData.heading}
        subheading={heroSectionTwoData.subheading}
        description={heroSectionTwoData.description}
        buttonText={heroSectionTwoData.buttonText}
        buttonLink={heroSectionTwoData.buttonLink}
      />
      <div className="container px-6  mx-auto">
        <div className="w-full flex flex-col pb-8 pt-16">
          <div className="w-full pb-6">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 md:mb-12">
              Insights
            </h2>
          </div>
          <InsightsGrid data={insightsGridData} />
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