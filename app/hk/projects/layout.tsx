import { BlogLangProvider } from "@/components/blog-lang";

export default function HkProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BlogLangProvider forceLang="zh">{children}</BlogLangProvider>;
}
