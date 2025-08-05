import React from "react";

// Remove the import that's causing errors
// import type { CallToActionBlock as CTABlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";
import { ButtonProps } from "@/components/ui/button";

// Define inline interfaces
interface Link {
  label?: string | null;
  appearance?: "inline" | ButtonProps["variant"] | null;
  type?: "custom" | "reference" | null;
  newTab?: boolean | null;
  url?: string | null;
  reference?: {
    relationTo: "pages" | "posts";
    value: any; // Would be Page | Post but those types are missing
  } | null;
  size?: ButtonProps["size"] | null;
  className?: string;
  children?: React.ReactNode;
}

interface CTABlockProps {
  links?: { link: Link }[];
  richText?: any; // Replace with more specific type if available
  id?: string;
}

export const CallToActionBlock: React.FC<CTABlockProps> = ({
  links,
  richText,
}) => {
  return (
    <div className="container">
      <div className="bg-card rounded border-border border p-4 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
        <div className="max-w-[48rem] flex items-center">
          {richText && (
            <RichText className="mb-0" data={richText} enableGutter={false} />
          )}
        </div>
        <div className="flex flex-col gap-8">
          {(links || []).map(({ link }, i: number) => {
            return <CMSLink key={i} size="lg" {...link} />;
          })}
        </div>
      </div>
    </div>
  );
};
