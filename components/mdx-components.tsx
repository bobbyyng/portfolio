import type { MDXComponents } from "mdx/types";
import {
  Children,
  isValidElement,
  type ComponentType,
  type ReactNode,
} from "react";
import Link from "next/link";
import { MermaidDiagram } from "@/components/mermaid-diagram";
import { ProsCons } from "@/components/pros-cons";
import { LinkButton } from "@/components/mdx-link-button";
import { GithubRepoCard } from "@/components/github-repo-card";
import { McpEndpointCard } from "@/components/mcp-endpoint-card";
import {
  BilingualHeading,
  BilingualMarkdownHeading,
  BilingualMarkdownText,
  BilingualParagraph,
  BilingualPullQuote,
  BilingualSolutionList,
  DataTable,
  EnReveal,
  MDXTable,
  MdxImage,
  Table,
} from "@/components/mdx-bilingual";

export type {
  BilingualSolutionItem,
  DataTableColumn,
} from "@/components/mdx-bilingual";

export {
  BilingualHeading,
  BilingualParagraph,
  BilingualPullQuote,
  BilingualSolutionList,
  DataTable,
  EnReveal,
  MDXTable,
  Table,
};

/** Markdown wraps standalone images in <p>; MdxImage renders <figure> — unwrap to avoid invalid HTML. */
function isParagraphOnlyMedia(children: ReactNode): boolean {
  const nodes = Children.toArray(children).filter(
    (node) => !(typeof node === "string" && node.trim() === "")
  );
  if (nodes.length === 0) return false;
  return nodes.every((node) => {
    if (!isValidElement(node)) return false;
    if (node.type === MdxImage || node.type === "figure" || node.type === "img") {
      return true;
    }
    const props = node.props as { src?: unknown };
    return props.src != null;
  });
}

function extractTextFromChildren(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    const element = children as React.ReactElement<{ children?: React.ReactNode }>;
    return extractTextFromChildren(element.props.children);
  }
  return "";
}

// Kept as local string constants (not imported from the "use client" mdx-bilingual.tsx module)
// because plain-value exports from a client module resolve to undefined when consumed by a
// Server Component — only component/function exports survive the client-reference boundary.
const tableShell =
  "min-w-0 max-w-full overflow-x-auto my-6 rounded-lg border border-zinc-200 dark:border-zinc-700 shadow-sm";
const tableBase = "min-w-full border-collapse text-sm";
const thClassName =
  "border border-zinc-200 dark:border-zinc-700 px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 text-left font-semibold text-zinc-800 dark:text-zinc-200";
const tdClassName =
  "border border-zinc-200 dark:border-zinc-700 px-4 py-2.5 align-top text-zinc-700 dark:text-zinc-300";
const theadClassName = "border-b border-zinc-200 dark:border-zinc-700";
const tbodyClassName =
  "[&_tr:nth-child(even)]:bg-zinc-50/70 dark:[&_tr:nth-child(even)]:bg-zinc-900/40";
const captionClassName =
  "caption-top px-4 pt-3 pb-2 text-left text-sm font-medium text-zinc-600 dark:text-zinc-400";

type MdxComponentProps = {
  children?: ReactNode;
  [key: string]: unknown;
};

/** MDX passes loose prop bags; cast custom components that declare stricter props. */
function asMdxComponent(component: unknown): ComponentType<MdxComponentProps> {
  return component as ComponentType<MdxComponentProps>;
}

export function createMDXComponents(components: MDXComponents = {}): MDXComponents {
  return {
    h1: ({ children }) => (
      <BilingualMarkdownHeading level={1}>{children}</BilingualMarkdownHeading>
    ),
    h2: ({ children }) => (
      <BilingualMarkdownHeading level={2}>{children}</BilingualMarkdownHeading>
    ),
    h3: ({ children }) => (
      <BilingualMarkdownHeading level={3}>{children}</BilingualMarkdownHeading>
    ),
    h4: ({ children }) => (
      <BilingualMarkdownHeading level={4}>{children}</BilingualMarkdownHeading>
    ),
    p: ({ children }) => {
      if (isParagraphOnlyMedia(children)) {
        return <>{children}</>;
      }
      return (
        <BilingualMarkdownText as="p" className="mb-5 leading-7 text-body">
          {children}
        </BilingualMarkdownText>
      );
    },
    a: ({ href, children }) => (
      <Link
        href={href || "#"}
        className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink/50"
      >
        {children}
      </Link>
    ),
    ul: function Ul({ children }) {
      return (
        <ul className="mb-6 ml-4 list-disc space-y-1 text-body marker:text-subdued">
          {children}
        </ul>
      );
    },
    ol: function Ol({ children }) {
      return (
        <ol className="mb-6 ml-4 list-decimal space-y-1 text-body marker:text-subdued">
          {children}
        </ol>
      );
    },
    li: ({ children }) => (
      <BilingualMarkdownText
        as="li"
        className="leading-relaxed [&_p]:inline [&_p]:m-0 [&_p]:leading-relaxed"
      >
        {children}
      </BilingualMarkdownText>
    ),
    code: ({ children }) => (
      <code className="rounded-md bg-alpha px-1 py-0.5 font-mono text-[13px] text-ink">
        {children}
      </code>
    ),
    pre: ({ children }) => {
      if (isValidElement(children)) {
        const child = children as React.ReactElement<{ className?: string; children?: ReactNode }>;
        if (child.props.className?.includes("language-mermaid")) {
          const chart = extractTextFromChildren(child.props.children);
          return <MermaidDiagram chart={chart} />;
        }
      }
      return (
        <pre className="mb-4 overflow-x-auto rounded-xl border border-stroke bg-alpha/50 p-4 font-mono text-sm text-ink">
          {children}
        </pre>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="my-4 border-l border-stroke pl-4 text-subdued">
        {children}
      </blockquote>
    ),
    img: MdxImage,
    table: ({ children }) => (
      <div className={tableShell}>
        <table className={tableBase}>{children}</table>
      </div>
    ),
    thead: ({ children }) => <thead className={theadClassName}>{children}</thead>,
    tbody: ({ children }) => <tbody className={tbodyClassName}>{children}</tbody>,
    tfoot: ({ children }) => (
      <tfoot className="border-t border-zinc-200 bg-zinc-50/90 dark:border-zinc-700 dark:bg-zinc-900/50">
        {children}
      </tfoot>
    ),
    tr: ({ children }) => <tr>{children}</tr>,
    th: ({ children }) => (
      <BilingualMarkdownText as="th" className={thClassName}>
        {children}
      </BilingualMarkdownText>
    ),
    td: ({ children }) => (
      <BilingualMarkdownText as="td" className={tdClassName}>
        {children}
      </BilingualMarkdownText>
    ),
    caption: ({ children }) => (
      <BilingualMarkdownText as="caption" className={captionClassName}>
        {children}
      </BilingualMarkdownText>
    ),
    MDXTable,
    Table,
    DataTable,
    BilingualParagraph,
    BilingualPullQuote,
    BilingualSolutionList,
    BilingualHeading,
    EnReveal: asMdxComponent(EnReveal),
    ProsCons: asMdxComponent(ProsCons),
    LinkButton: asMdxComponent(LinkButton),
    GithubRepoCard: asMdxComponent(GithubRepoCard),
    McpEndpointCard: asMdxComponent(McpEndpointCard),
    hr: () => (
      <hr className="my-8 border-stroke" />
    ),
    ...components,
  };
}

export const defaultMDXComponents = createMDXComponents();
