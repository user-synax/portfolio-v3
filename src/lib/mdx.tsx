import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";

/**
 * Shared MDX pipeline for blog posts and project case studies.
 *
 * Bodies are compiled at build time in Node, so remark/rehype plugins can be
 * passed as real functions here — that's what sidesteps Turbopack's
 * restriction on function-valued plugins in next.config.
 */

/**
 * Element overrides handed to `compileMDX`.
 *
 * Only `a` is mapped: external links open in a new tab, internal ones
 * client-navigate. Everything else (headings, lists, code) is styled by the
 * `.mdx-prose` rules in globals.css — CSS can tell inline <code> from a
 * fenced block via `:not(pre) > code`, which a component override can't.
 */
const mdxComponents: MDXComponents = {
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href);
    const internal = href.startsWith("/") && !external;

    const className = "underline-slide";

    if (internal) {
      return (
        <Link href={href} className={className}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
};

/** Compile an MDX source string to React nodes. */
export async function renderMdx(source: string) {
  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          [rehypePrettyCode, { theme: "vitesse-dark", keepBackground: false }],
        ],
      },
    },
    components: mdxComponents,
  });

  return content;
}
