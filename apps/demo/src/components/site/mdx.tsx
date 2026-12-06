import { H2, H3 } from "@brianhung/docs-ui";
import { components as base, type HeadingProps, slug } from "@brianhung/docs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { C, P } from "./prose";

/** The examples' MDX components: the docs' own, in the site's prose. */
export const components: MDXComponents = {
  ...base,
  h2: ({ id, children }: HeadingProps) => (
    <H2 id={id ?? slug(children)} className="mt-8 text-xl">
      {children}
    </H2>
  ),
  h3: ({ id, children }: HeadingProps) => (
    <H3 id={id ?? slug(children)} className="mt-4">
      {children}
    </H3>
  ),
  p: ({ children }) => <P>{children}</P>,
  code: ({ children }) => <C>{children}</C>,
  ul: ({ children }) => <ul className="ml-5 list-disc space-y-1.5 text-[15px] leading-7 text-muted-foreground">{children}</ul>,
};
