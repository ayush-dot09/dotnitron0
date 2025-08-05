import type { Post, Category } from "@/payload-types";

import configPromise from "@payload-config";
import { getPayload } from "payload";
import React from "react";
import RichText from "@/components/RichText";

import { CollectionArchive } from "@/components/CollectionArchive";

// Define props inline temporarily to see expected structure
interface ArchiveBlockProps {
  categories?: (string | Category)[];
  introContent?: any; // Use 'any' temporarily
  limit?: number;
  populateBy?: "collection" | "selectedDocs";
  selectedDocs?: { value: string | Post }[];
}

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: string;
  }
> = async (props) => {
  const {
    id,
    categories,
    introContent,
    limit: limitFromProps,
    populateBy,
    selectedDocs,
  } = props;

  const limit = limitFromProps || 3;

  let posts: Post[] = [];

  if (populateBy === "collection") {
    const payload = await getPayload({ config: configPromise });

    const flattenedCategories = categories?.map(
      (category: string | Category) => {
        if (typeof category === "object" && category !== null)
          return category.id;
        else return category;
      }
    );

    const fetchedPosts = await payload.find({
      collection: "posts",
      depth: 1,
      limit,
      ...(flattenedCategories && flattenedCategories.length > 0
        ? {
            where: {
              categories: {
                in: flattenedCategories,
              },
            },
          }
        : {}),
    });

    posts = fetchedPosts.docs;
  } else {
    if (selectedDocs?.length) {
      const filteredSelectedPosts = selectedDocs
        .map((post: { value: string | Post }) => {
          // Ensure post.value is checked for null/undefined if necessary
          if (typeof post.value === "object" && post.value !== null)
            return post.value;
          // Handle the case where post.value is just an ID (string/number) if needed
        })
        .filter(Boolean) as Post[]; // Added filter(Boolean) to remove undefined entries

      posts = filteredSelectedPosts;
    }
  }

  return (
    <div className="my-16" id={`block-${id}`}>
      {introContent && (
        <div className="container p-4 md:p-8 mb-16">
          <RichText
            className="ms-0 max-w-[48rem]"
            data={introContent}
            enableGutter={false}
          />
        </div>
      )}
      <CollectionArchive posts={posts} />
    </div>
  );
};
