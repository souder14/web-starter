import { Section } from "./Section";

/** Example “about” block — replace or delete for each client. */
export function SampleSection() {
  return (
    <Section
      id="about"
      kicker="About"
      title="Build from a solid foundation"
      copy="This starter ships with React, TypeScript, Tailwind, GSAP/Motion, accessibility hooks, Cloudflare deploy config, and a full prompts library so agents can take a project from brief to launch."
    >
      <ul className="feature-list">
        <li>
          <strong>Config-first</strong> — brand and nav live in{" "}
          <code>src/data/site.ts</code>
        </li>
        <li>
          <strong>Motion-ready</strong> — section intros + optional frame-scrub hero
        </li>
        <li>
          <strong>Agent-ready</strong> — read <code>AGENTS.md</code> and{" "}
          <code>prompts/</code> before building
        </li>
      </ul>
    </Section>
  );
}
