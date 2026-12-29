# Claims about tools that were read, not tested

Each line is checked against its own source by a reader who did not find it. Verdicts are added below each line.

1. gremlins.js: the latest release is 2.2.0 from 2020. Source: https://registry.npmjs.org/gremlins.js
   - VERDICT: SUPPORTED: latest tag is 2.2.0, published 2020-07-21. "latest":"2.2.0" ... "2.2.0":"2020-07-21T16:06:24.182Z"
2. BackstopJS says it needs a new maintainer. Source: https://github.com/garris/BackstopJS
   - VERDICT: SUPPORTED: "BackstopJS needs a new maintainer/owner." (https://raw.githubusercontent.com/garris/BackstopJS/master/README.md)
3. Lost Pixel is being shut down. Source: https://github.com/lost-pixel/lost-pixel
   - VERDICT: SUPPORTED: the team is joining Figma. "We are sunsetting the product and building what’s next." (https://raw.githubusercontent.com/lost-pixel/lost-pixel/main/README.md)
4. gstack's author removed its /qa skill after their own test found it tied with no skill at about twice the cost. Source: https://github.com/garrytan/gstack
   - VERDICT: PARTLY: removal, tie and cost are right, but the tie was on planted bugs only, which the author says were too easy; /qa found more unplanted bugs (46 against 38). "the planted bugs were too easy to show a difference" (https://raw.githubusercontent.com/garrytan/gstack/main/docs/cut-skills.md)
5. Playwright's test agents include a healer that can end by skipping a test when it believes the feature is broken. Source: https://playwright.dev/docs/test-agents
   - VERDICT: SUPPORTED: "A passing test, or a skipped test if the healer believes that functionality is broken." (https://raw.githubusercontent.com/microsoft/playwright/main/docs/src/test-agents-js.md)
6. Claude's Code Review for GitHub is for Team and Enterprise plans, is billed by usage and does not run the code. Source: https://code.claude.com/docs/en/code-review
   - VERDICT: SUPPORTED: "Team and Enterprise"; "without building or running your code." (https://code.claude.com/docs/en/code-review.md) "billed on token usage through [usage credits]" (https://code.claude.com/docs/en/code-review-costs.md)
7. CodeRabbit is free on public repositories and paid on private ones. Source: https://www.coderabbit.ai/pricing
   - VERDICT: PARTLY: free public pull request reviews have limits, and private repositories are not only paid: a Free plan gives summaries and IDE and CLI reviews there. "Free includes unlimited public and private repositories, PR summaries, and reviews in the VS Code extension and CLI." (https://docs.coderabbit.ai/management/plans.md)
8. Greptile is paid after a two week trial. Source: https://www.greptile.com/pricing
   - VERDICT: PARTLY: the trial is 100 credits valid 2 weeks, and qualified open source projects are free. "Pro and Core both start with 100 free credits, valid for 2 weeks." "free for qualified non-commercial projects with an OSI-approved license."
9. Claude Code's /code-review reviews the change in a fresh helper that has not seen the conversation. Source: https://code.claude.com/docs/en/best-practices
   - VERDICT: PARTLY: the docs state this for terminal sessions only, not for every surface. "in the terminal, `/code-review` reviews the diff in a fresh subagent that hasn't seen your conversation." (https://code.claude.com/docs/en/best-practices.md)
10. Anthropic's docs warn that a reviewer asked to find problems will always find something. Source: https://code.claude.com/docs/en/best-practices
   - VERDICT: SUPPORTED: "A reviewer that's asked to find problems will always find *something*." (https://code.claude.com/docs/en/best-practices.md)
11. Anthropic wrote that "Out of the box, Claude is a poor QA agent." Source: https://www.anthropic.com/engineering/harness-design-long-running-apps
   - VERDICT: SUPPORTED: said about their own QA evaluator agent before tuning. "Out of the box, Claude is a poor QA agent."
12. Dan Luu wrote that runs using an independent agent scored worse in one of his tests, and that structured random testing found real bugs. Source: https://danluu.com/agentic-testing/
   - VERDICT: PARTLY: the author says the worse score may not be causal (one prompt condition), and the random testing result was 10 of 160 runs, finding bugs half the time. "it's possible this isn't causal" "this found real bugs half the time"
13. /goal's checker calls no tools, so it judges only what the chat already shows. Source: https://code.claude.com/docs/en/goal
   - VERDICT: SUPPORTED: "It does not call tools, so it can only judge what Claude has already surfaced in the conversation." (https://code.claude.com/docs/en/goal.md)
14. Bombadil is free (MIT), its latest release is 0.9.0 from December 2026, and its default rules catch errors in the page, not wrong behaviour. Source: https://antithesishq.github.io/bombadil/browser/bombadil-manual.txt and https://registry.npmjs.org/@antithesishq/bombadil
   - VERDICT: SUPPORTED: MIT and 0.9.0 (2026-12-17) from npm; "not wrong behaviour" is a fair inference from the default list. "uncaught exceptions, unhandled promise rejections, error logs, HTTP 4xx and 5xx responses"
15. fast-check is free (MIT) and cuts a failing run of actions down to a short one. Source: https://fast-check.dev/docs/advanced/model-based-testing/
   - VERDICT: SUPPORTED: "it can efficiently shrink failing scenarios." MIT: "MIT License" (https://raw.githubusercontent.com/dubzzz/fast-check/main/LICENSE)
16. Settings and plugins turned on only on a person's own computer do not load in Claude Code cloud sessions, while hooks and skills in the repository do. Source: https://code.claude.com/docs/en/cloud-environments
   - VERDICT: PARTLY: user plugins and skills do not load, but repository hooks load only with one repository and none added later, and not in project threads. "Yes, if the session started with one repository and none was added since" (https://code.claude.com/docs/en/cloud-environments.md)
17. GitHub Copilot's code review needs a paid Copilot plan. Source: https://docs.github.com/en/copilot/concepts/agents/code-review
   - VERDICT: PARTLY: organization members with no Copilot licence can get reviews on GitHub.com if Business or Enterprise admins enable it, billed to the organization. "organization members without a Copilot license can use Copilot code review on GitHub.com."
18. Trail of Bits publishes a free skill for property based testing. Source: https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing
   - VERDICT: SUPPORTED: "Write, review, and triage property-based tests" (https://raw.githubusercontent.com/trailofbits/skills/main/plugins/property-based-testing/README.md); free licence: "Attribution-ShareAlike 4.0 International" (https://raw.githubusercontent.com/trailofbits/skills/main/LICENSE)
19. agent-browser (Vercel, free) has a "dogfood" skill that explores an app and writes a report with steps. Source: https://github.com/vercel-labs/agent-browser
   - VERDICT: SUPPORTED: "Produces a structured report with full reproduction evidence" (https://raw.githubusercontent.com/vercel-labs/agent-browser/main/skill-data/dogfood/SKILL.md); licence is Apache-2.0.
