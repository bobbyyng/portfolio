import { generateBlogMetadata } from "../../../blog/[slug]/page";

export { default, generateStaticParams } from "../../../blog/[slug]/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return generateBlogMetadata(slug, "hk");
}
