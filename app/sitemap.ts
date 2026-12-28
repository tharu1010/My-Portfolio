import { site } from "../data/profile";
import { projects } from "../data/projects";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    { url: site },
    ...projects.map((_, i) => ({ url: site + "projects/" + i + "/" })),
  ];
}
