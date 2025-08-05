import { cn } from "@/utilities/ui";
import React from "react";

import { Card, CardPostData } from "@/components/Card";

export type Props = {
  posts: CardPostData[];
};

export const CollectionArchive: React.FC<Props> = (props) => {
  const { posts } = props;

  return (
    <div className={cn("container")}>
      <div>
        <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
          {posts?.map((result, index) => {
            if (typeof result === "object" && result !== null) {
              return (
                <div className="grid grid-rows-[auto_1fr] gap-5" key={index}>
                  <Card
                    className="h-full"
                    doc={result}
                    relationTo="blogs"
                    showCategories
                  />
                </div>
              );
            }

            return null;
          })}
        </div>
      </div>
    </div>
  );
};
