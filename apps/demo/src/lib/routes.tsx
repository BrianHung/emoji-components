import { DocsColumn, PageHeader, type TocItem } from "@brianhung/docs-ui";
import { tocItems } from "@brianhung/docs-ui/server";
import type { TOCItemType } from "fumadocs-core/toc";
import type { MDXContent } from "mdx/types";
import { Fragment } from "react";
import { Highlighted } from "@/components/site/highlight";
import { components } from "@/components/site/mdx";
import { metadata } from "./pages";
import { examplePage } from "./source";

/** A page's compiled MDX (`index.mdx?collection=docs`). Its `toc` is a list, or a function of the page's props. */
export type Mdx = { default: MDXContent; toc: TOCItemType[] | ((props: object) => TOCItemType[]) };

/** "On this page", from the page's `##` and `###` headings, titled in plain text as the headings read. */
export function tocOf(mdx: Mdx): TocItem[] {
  return tocItems(typeof mdx.toc === "function" ? mdx.toc({}) : mdx.toc);
}

/**
 * `/examples/<id>/`. Each is its own route (`scripts/routes.ts` writes them), importing its own MDX,
 * so a page's JavaScript holds its own demos and not every page's. `Wrapper` holds the page's content
 * (the custom emoji example's packs).
 */
export function exampleRoute(id: string, mdx: Mdx, Wrapper: React.ComponentType<{ children: React.ReactNode }> = Fragment) {
  const page = examplePage(id);
  const Content = mdx.default;
  return {
    metadata: metadata({ path: `/examples/${id}/`, heading: page.data.title, description: page.data.description ?? "" }),
    Page: () => (
      <Highlighted>
        <DocsColumn toc={page.data.toc ? tocOf(mdx) : undefined}>
          <PageHeader title={page.data.title} description={page.data.description} md={`/examples/${id}.md`} />
          <div className="mt-8 flex flex-col gap-4">
            <Wrapper>
              <Content components={components} />
            </Wrapper>
          </div>
        </DocsColumn>
      </Highlighted>
    ),
  };
}
