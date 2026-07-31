# Prompt — brand brief

## When to use

Before visual design or large UI builds.

## Agent prompt

```text
Create a brand brief for this website project.

Interview the user (or use provided materials) to capture:
- Business name and one-line promise
- Audience (who, where, urgency)
- Primary conversion action
- Personality (5 adjectives) and anti-personality (what it is not)
- Proof points (only verified)
- Competitors / references and what to avoid copying
- Mandatory content (phone, hours, areas, legal)
- Visual cues (colors, photography style, motion level 0–10)

Output:
1. Short brief (1 page)
2. Messaging pillars (3)
3. Do/Don't voice list
4. Suggested motion dial and density dial (1–10)

Save key facts into src/data/site.ts fields the user confirmed.
Do not invent contact details.
```

## Outputs

- Brief text for the human
- Inputs for `site-concept.md` and design tokens
