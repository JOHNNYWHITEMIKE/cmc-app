# One-Shot Implementation Prompt

Copy this prompt to your coding agent along with `product-overview.md` and `instructions/one-shot-instructions.md`.

---

## Prompt

I want you to implement a complete payment management application called **CMC** based on the attached design specifications.

Before you begin, please ask me clarifying questions about:

1. **Authentication**: What auth provider should I use? (Clerk, Auth0, NextAuth, Supabase Auth, custom, etc.)

2. **Database**: What database should I use? (PostgreSQL, MySQL, MongoDB, Supabase, PlanetScale, etc.)

3. **Tech Stack**: What React framework? (Next.js, Remix, Vite + React Router, etc.)

4. **Hosting**: Where will this be deployed? (Vercel, Railway, Fly.io, self-hosted, etc.)

5. **Payment Integrations**: Which payment providers should I actually integrate? (Wise, Coinbase Commerce, ACH via Plaid, etc.) Or should I mock these initially?

6. **User Model**: Should I implement multi-tenancy (teams/orgs) or single-user accounts?

After I answer these questions, implement the application following the attached instructions document. The instructions contain:

- Foundation setup (design tokens, routing, data model)
- Application shell (navigation, layout)
- Five feature sections with components, types, and sample data
- Test specifications for each section

Use the provided React components as a starting point. They are props-based and ready to be wired up to your backend. Follow the implementation order in the instructions (Foundation → Shell → Sections 1-5).

Write tests as you implement each section using the test instructions provided.

---

**Attachments to include:**
1. `product-overview.md` — Product context
2. `instructions/one-shot-instructions.md` — Full implementation guide
