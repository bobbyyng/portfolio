import { generateProjectMetadata } from "../../../projects/[slug]/page";

export { default, generateStaticParams } from "../../../projects/[slug]/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return generateProjectMetadata(slug, "hk");
}
