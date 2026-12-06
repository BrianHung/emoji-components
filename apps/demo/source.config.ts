import { mdxOptions } from "@brianhung/docs-ui/remark";
import { defineConfig, defineDocs, frontmatterSchema } from "fumadocs-mdx/config";
import { z } from "zod";

// `async`: each page's route imports its own MDX
export const docs = defineDocs({ dir: "content", docs: { schema: frontmatterSchema.extend({ toc: z.boolean().optional() }), async: true } });

export default defineConfig({ mdxOptions });
