import { docs } from "collections/server";
import { loader } from "fumadocs-core/source";

/** Every page, at its path: `/` and `/examples/<id>/`. */
export const source = loader({ baseUrl: "/", source: docs.toFumadocsSource() });

export const homePage = () => source.getPage([])!;
export const examplePage = (id: string) => source.getPage(["examples", id])!;
