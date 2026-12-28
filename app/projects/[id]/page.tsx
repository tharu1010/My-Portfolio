import { Preview, Repo } from "../../Work";
import { projects, solutions } from "../../../data/projects";
import { base } from "../../../data/profile";
import { notFound } from "next/navigation";
export const generateStaticParams = () =>
  projects.map((_, i) => ({ id: String(i) }));
const problems = [
  "Restaurants need to coordinate incoming orders and track deliveries across teams.",
  "Photographers need a place to get feedback and turn it into a learning plan.",
  "Shoppers need to move from clothing selection to a submitted order without losing their cart.",
  "Passengers need to check availability and manage a booking in one place.",
  "People need a quick way to compare weather conditions before heading out.",
  "Manual scoring slows down feedback for learners.",
  "A single star rating can hide poor punctuality or unreliable reviews.",
  "Separate services need a consistent way to process requests.",
  "Restaurant staff need to keep track of each table’s order at the point of sale.",
  "People with different backgrounds need a way to showcase their work without designing a new site each time.",
];
export default async function Case({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const i = Number((await params).id);
  if (!projects[i]) notFound();
  const [title, , stack, overview, features] = projects[i];
  return (
    <main className="case">
      <a href={base + "/#Projects"}>← All projects</a>
      <section>
        <small>Project overview</small>
        <h2>{title}</h2>
        <p>{overview}</p>
        <div className="columns">
          <Preview i={i} />
          <div>
            <h3>Problem</h3>
            <p>{problems[i]}</p>
            <h3>{i >= 8 ? "My contribution" : "Solution"}</h3>
            <p>{solutions[i]}</p>
            <h3>Features</h3>
            <p>{features.replaceAll("|", " · ")}</p>
            <div className="row">
              {stack.split(" · ").map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
            {i === 6 && (
              <p>
                I developed the review intelligence module, combining
                aspect-based sentiment analysis with credibility checks for
                provider ranking.
              </p>
            )}
            <Repo i={i} />
          </div>
        </div>
      </section>
    </main>
  );
}
