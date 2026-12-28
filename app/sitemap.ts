import { site } from "../data/profile";
import { projectIds } from "../data/projects";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    { url: site },
    ...projectIds.map((i) => ({ url: site + "projects/" + i + "/" })),
  ];
}
