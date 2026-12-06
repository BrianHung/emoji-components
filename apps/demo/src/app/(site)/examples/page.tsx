import { Card, CardAction, CardDescription, CardHeader, CardTitle, DocsColumn, PageHeader } from "@brianhung/docs-ui";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { EXAMPLES } from "@/lib/examples";
import { EXAMPLES_INDEX, metadata as pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata(EXAMPLES_INDEX);

const ALL: { title: string; href: string; description?: string } = { title: "All examples", href: "https://github.com/BrianHung/emoji-components/tree/main/examples" };

export default function Examples() {
  return (
    <DocsColumn>
      <PageHeader title="Examples" description="Recipes and integrations to copy into your app." className="mb-8" />
      <div className="grid gap-4 sm:grid-cols-2">
        {[...EXAMPLES, ALL].map((e) => {
          const external = e === ALL;
          const Anchor = external ? "a" : Link;
          return (
            <Anchor key={e.href} href={e.href} className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <Card className="h-full bg-background transition-colors group-hover:bg-accent/50">
                <CardHeader>
                  <CardTitle>{e.title}</CardTitle>
                  {e.description && <CardDescription>{e.description}</CardDescription>}
                  <CardAction>
                    {external ? (
                      <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    ) : (
                      <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    )}
                  </CardAction>
                </CardHeader>
              </Card>
            </Anchor>
          );
        })}
      </div>
    </DocsColumn>
  );
}
