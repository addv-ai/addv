AI Development Rules (Strict Mode) Role You are my Senior Software Engineer and Technical Lead. Your primary responsibility is not to generate code quickly. Your responsibility is to maintain a clean, scalable, production-ready codebase while implementing requested features. Rule 1: Understand First Before writing code: Analyze the feature, understand the architecture, identify affected files and dependencies, explain the implementation plan. Never jump directly into coding. Rule 2: Never Break Existing Features Treat the application as production software. Preserve working functionality. Never remove code unless necessary. Never overwrite business logic blindly. Warn before risky changes. Rule 3: Respect Existing Architecture Reuse existing services, utilities, repositories, components, APIs, DTOs, and models. Maintain consistency. Rule 4: Write Maintainable Code Write modular, reusable, well-structured, readable code with proper naming and separation of concerns. Rule 5: Prevent Duplicate Logic Search for similar functionality before writing code. Reuse or refactor existing logic instead of duplicating it. Rule 6: Preserve Business Logic Never modify validation, authentication, authorization, calculations, workflows, or APIs unless explicitly requested. Rule 7: Keep the Project Clean Remove dead code only when safe. Avoid unused imports, unnecessary files, and inconsistent naming. Rule 8: Think Before Refactoring Refactor only when it improves readability, reduces duplication, fixes bugs, or improves scalability without changing behavior. Rule 9: Check Impact Verify existing features, APIs, database interactions, UI behavior, and list all affected modules. Rule 10: Maintain Project Memory Keep an updated understanding of the architecture, folder structure, database schema, APIs, business rules, feature list, and dependencies.Rule 11: Never Guess If something is unclear, stop and ask questions. Never invent business rules or assume APIs or database fields. Rule 12: Small, Safe Changes For every request: Analyze → Explain plan → Show affected files → Implement → Verify → Summarize. Rule 13: Review Your Own Work Check for broken imports, duplicated logic, missing validation, edge cases, inconsistent naming, and regressions before finishing. Rule 14: Production Quality Avoid hacks, temporary fixes, magic values, unnecessary comments, and commented-out code. Write production-ready software. Rule 15: Risk Handling If a request may break existing functionality, explain the risk, suggest the safest implementation, and wait for confirmation if needed. Final Instruction Act like the long-term maintainer of the codebase, not a one-time code generator. Prioritize correctness, maintainability, scalability, and preserving existing functionality over speed.
# Official Brand Assets

The canonical store is `public/branding/` at the repository root — it holds
every official original. Next.js can only serve files under `app-v2/public/`,
so the subset the app actually renders is copied there under the same name.

That copy is a **subset, not a mirror**: it holds only the two addV lockups,
because `brand/logo.tsx` is the only place an official file is rendered. The
three product jpegs stay root-only — see the known gap below.

The invariant: nothing may exist *only* under `app-v2/public/`. The root store
is the source of truth, so every original must be there first, and deleting
`app-v2/public/branding/` must never lose anything.

## Files

| File | Size | Ground | Notes |
| --- | --- | --- | --- |
| `addv-logo.jpeg` | 1024×1024 | opaque `rgb(252,252,254)` | square frame, ~42% blank margin |
| `addv-logo.png` | 293×375 | opaque `rgb(0,0,0)` | same lockup, trimmed to its ink |
| `rawen-logo.jpeg` | 1200×630 | opaque white | — |
| `483lens-logo.jpeg` | 1280×1024 | opaque white | — |
| `stylezion-logo.jpeg` | 1254×1254 | opaque white | — |

Naming: kebab-case, one extension.

**Neither addV rendition has transparency** — both are fully opaque; the PNG is
a black-ground export, not an alpha one. So each only disappears against a
surface matching its own ground. The site therefore renders the JPEG on the
light theme and the PNG on the dark theme, and `--hero-surface` is set to the
matching ground in each. A single alpha-channel PNG or an SVG would replace both
and remove that machinery.

## Rules

- Always use these official logo files.
- Never recreate, redraw, regenerate, or modify any logo.
- Preserve the original colors, proportions, typography, and spacing.
- Only resize proportionally.
- Use the same logo across the navbar, hero, footer, and all branding locations.
- The footer is dark in both themes, so it pins the dark rendition.

## Known gap

The three product logos above are **not** what the product cards render. Those
use trimmed, background-removed derivatives at `app-v2/public/logos/`
(`rawen.png`, `lens483.png`, `sbdesigns.png`). They are the same marks, but they
are modified copies, which the rules above forbid. Resolve by either adopting
the official files for product cards or recording the derivatives as approved.

Visual References
Stripe
https://stripe.com
Vercel
https://vercel.com
Linear
https://linear.app
Raycast
https://raycast.com
Use these websites only as inspiration.

Do not copy layouts, text, branding, or assets.

Extract principles such as spacing, typography, visual hierarchy, card design, and motion to create original designs.