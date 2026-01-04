# Section-by-Section Implementation Prompt

Copy this prompt to your coding agent when implementing one milestone at a time.

---

## Prompt

I'm implementing a payment management application called **CMC** incrementally, one milestone at a time.

**Current Milestone**: [MILESTONE_NAME]

Please read the attached instruction file for this milestone and implement it completely. 

Before starting, ask any clarifying questions you need about:
- Auth provider (if applicable to this milestone)
- Database setup (if applicable)
- Any decisions from previous milestones

After implementation:
1. Write tests based on the test instructions (if this is a section milestone)
2. Verify the milestone works end-to-end
3. Let me know when ready to proceed to the next milestone

**Context**: Always reference `product-overview.md` for product context. This is milestone [N] of 7.

---

## Milestone Order

1. **Foundation** — `instructions/incremental/01-foundation.md`
   - Design tokens, routing, base data model
   
2. **Shell** — `instructions/incremental/02-shell.md`
   - Application layout, navigation, header/footer
   
3. **Payment Method Advisor** — `instructions/incremental/03-payment-method-advisor.md`
   - Questionnaire, AI recommendations, method details
   
4. **Setup Wizard** — `instructions/incremental/04-setup-wizard.md`
   - Method setup flows, progress tracking, verification
   
5. **Transaction Manager** — `instructions/incremental/05-transaction-manager.md`
   - Transaction list, filtering, details, disputes
   
6. **Analytics & Insights** — `instructions/incremental/06-analytics-and-insights.md`
   - KPIs, charts, AI recommendations
   
7. **Compliance & Settings** — `instructions/incremental/07-compliance-and-settings.md`
   - Security, team management, webhooks, notifications

---

**Attachments for each session:**
1. `product-overview.md` — Always include for context
2. The specific milestone instruction file
3. Previous milestone files (optional, for reference)
