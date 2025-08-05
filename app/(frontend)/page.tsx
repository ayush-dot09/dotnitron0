import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./Index";

type SearchParamValue = string | string[] | undefined;
type SearchParams = Record<string, SearchParamValue>;

interface PageProps {
  searchParams?: Promise<SearchParams>;
}

export default async function App({ searchParams }: PageProps) {
  // Await the searchParams promise
  const resolvedSearchParams = await searchParams || {};

  return (
    // <TooltipProvider>
      <Index searchParams={resolvedSearchParams} />
    // </TooltipProvider>
  );
}