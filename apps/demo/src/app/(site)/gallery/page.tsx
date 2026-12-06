import { WidePage } from "@brianhung/docs-ui";
import { pageMetadata } from "@brianhung/docs-ui/server";
import { GalleryPage } from "@/components/gallery";
import { Highlighted } from "@/components/site/highlight";
import { site } from "@/lib/site";

export const metadata = pageMetadata(site, {
  path: "/gallery/",
  heading: "Gallery",
  description: "React emoji pickers, reaction rows, and shortcode typeahead styled like Apple, Slack, Discord, Notion, Linear, and Instagram.",
});

export default function Gallery() {
  return (
    <WidePage
      title="Gallery"
      description="Pickers, popovers, reaction rows, and shortcode typeahead in the style of each app. The code imports this site's style modules, so use it as a reference. To copy a component, start from the registry on the home page."
    >
      <Highlighted>
        <GalleryPage />
      </Highlighted>
    </WidePage>
  );
}
