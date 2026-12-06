import { docs } from "collections/server";
import { loader } from "fumadocs-core/source";

export const source = loader({ baseUrl: "/", source: docs.toFumadocsSource() });

export const homePage = () => source.getPage([])!;
export const examplePage = (id: string) => source.getPage(["examples", id])!;
