import { OrganizationStructuredData } from "@/components/StructuredData";
import { HomePageClient } from "@/components/HomePageClient";
import { getAllPostsMeta } from "@/lib/mdx";

export default async function HomePage() {
  const latestInsights = await getAllPostsMeta();
  return (
    <>
      <OrganizationStructuredData />
      <HomePageClient latestInsights={latestInsights} />
    </>
  );
}
