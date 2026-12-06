import { DocsColumn, PageHeader } from "@brianhung/docs-ui";
import { JsonLd, pageMetadata, softwareLd, tocOf } from "@brianhung/docs-ui/server";
import { homeComponents } from "@/components/home/components";
import { Hero } from "@/components/home/hero";
import { MovedHash } from "@/components/home/moved";
import { Highlighted } from "@/components/site/highlight";
import { PACKAGE, REPO, site } from "@/lib/site";
import { homePage } from "@/lib/source";
import * as mdx from "../../../content/index.mdx?collection=docs";

const HOME = { path: "/", heading: site.name, title: `${site.name} · Unstyled, composable emoji picker for React`, description: "Unstyled, composable emoji picker for React." };

export const metadata = pageMetadata(site, HOME);

export default function Home() {
  const page = homePage();
  const Content = mdx.default;
  return (
    <Highlighted>
      <DocsColumn toc={tocOf(mdx)}>
        <MovedHash />
        <JsonLd
          data={softwareLd(site, HOME, {
            package: PACKAGE,
            repo: REPO,
            language: "TypeScript",
            platform: "React",
            license: "https://opensource.org/licenses/MIT",
            author: { name: "Brian Hung", url: "https://www.brianhung.me/" },
          })}
        />
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-6">
            <PageHeader title={page.data.title} description={page.data.description} md="/docs.md" />
            <Hero />
          </div>
          <Content components={homeComponents} />
        </div>
      </DocsColumn>
    </Highlighted>
  );
}
