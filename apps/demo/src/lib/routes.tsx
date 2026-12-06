import { type Mdx, MdxPage, pageMetadata } from "@brianhung/docs-ui/server";
import { Fragment } from "react";
import { Highlighted } from "@/components/site/highlight";
import { site } from "./site";
import { examplePage } from "./source";

export function exampleRoute(id: string, mdx: Mdx, Wrapper: React.ComponentType<{ children: React.ReactNode }> = Fragment) {
  const { title, description, toc } = examplePage(id).data;
  return {
    metadata: pageMetadata(site, { path: `/examples/${id}/`, heading: title, description: description ?? "" }),
    Page: () => (
      <Wrapper>
        <Highlighted>
          <MdxPage mdx={mdx} title={title} description={description} md={`/examples/${id}.md`} toc={!!toc} column />
        </Highlighted>
      </Wrapper>
    ),
  };
}
