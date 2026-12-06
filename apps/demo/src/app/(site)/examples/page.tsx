import { DocsColumn, LinkCards, PageHeader } from "@brianhung/docs-ui";
import { pageMetadata } from "@brianhung/docs-ui/server";
import { EXAMPLES } from "@/lib/examples";
import { REPO, site } from "@/lib/site";

export const metadata = pageMetadata(site, {
  path: "/examples/",
  heading: "Examples",
  description: "React emoji picker recipes and integrations to copy into your app: popovers, search, rendering, custom emoji, custom virtualizers, Tiptap, and Lexical.",
});

export default function Examples() {
  return (
    <DocsColumn>
      <PageHeader title="Examples" description="Recipes and integrations to copy into your app." className="mb-8" />
      <LinkCards cards={[...EXAMPLES, { title: "All examples", href: `${REPO}/tree/main/examples` }]} />
    </DocsColumn>
  );
}
