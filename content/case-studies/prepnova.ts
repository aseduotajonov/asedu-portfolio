import type { CaseStudy } from "./types";

/**
 * PrepNova case study. Numbers were measured on 23 December 2026 from Vercel deployment
 * records, Vercel Web Analytics, read-only database counts and the source repository.
 * Refresh them, with the new date, before changing any figure here.
 */
export const prepnova: CaseStudy = {
  slug: "prepnova",
  title: "PrepNova: engineering case study",
  summary:
    "PrepNova is a working IELTS practice platform that I designed, shipped and run in production on my own.",
  status: "Live at prepnova.uz since December 2026 · early public use · private source code · Speaking paused",
  measured: "23 December 2026",
  sections: [
    {
      id: "overview",
      heading: "1. Overview",
      paragraphs: [
        "PrepNova is a web app where IELTS learners take timed Listening, Reading and Writing practice in a computer-delivered exam layout, get AI feedback on Writing, and track their band over time.",
        "What a learner can do today: practice tests and full mock tests, a diagnostic test, a free Reading test without an account, Writing Task 1 and Task 2 with band feedback per criterion, an Ask AI chat that knows their own results, a mistakes list, vocabulary practice with Uzbek translations, and articles. An admin panel handles tests, articles, users and plans.",
      ],
    },
    {
      id: "problem",
      heading: "2. Problem",
      paragraphs: [
        "Learners in Uzbekistan who prepare for IELTS can find practice passages, but timed practice in the real computer-delivered layout and quick feedback on Writing are harder to get. Writing feedback usually means waiting for a teacher to mark each essay.",
        "PrepNova's answer is a practice site with Uzbek translations in the vocabulary tools, where a Writing answer gets criterion-by-criterion feedback right after it is submitted. The site states that its bands are practice estimates, not official IELTS scores.",
      ],
    },
    {
      id: "role",
      heading: "3. Role and ownership",
      paragraphs: [
        "I am the sole developer and operator. I own the product decisions, the production setup and the day-to-day running of the site:",
      ],
      bullets: [
        {
          lead: "Product",
          text: "what ships and what is held back, such as pausing Speaking, making every practice test free, and moving the learning-centre exam mode to a separate site.",
        },
        {
          lead: "Production",
          text: "the Vercel project, the prepnova.uz domain, the Neon database, Cloudflare R2 storage, Resend email, Groq AI, Google sign-in, Turnstile and two Telegram bots are all set up and configured from my own accounts.",
        },
        {
          lead: "Operation",
          text: "66 production releases between 12 and 23 December 2026, content administration, and granting plans by hand through the Telegram bot.",
        },
      ],
      after: [
        "Built with AI coding assistants. I decided what to build and in what order, set up and ran every production service, and chose which changes to release. AI coding assistants wrote much of the code from my instructions: on the main branch, 83 of 128 commits (13 to 23 December 2026) carry an AI assistant as author, and the other 45 carry my own accounts.",
      ],
    },
    {
      id: "architecture",
      heading: "4. Architecture",
      diagram: true,
      paragraphs: [
        "One Next.js 16 app on Vercel serves both the pages and the API. A route guard checks sign-in, the admin role and that write requests come from the site itself. Prisma talks to Neon Postgres, which also stores the rate-limit counters, so limits hold across serverless instances.",
      ],
      bullets: [
        {
          lead: "Sign-in",
          text: "NextAuth with email and password or Google; JWT sessions carry a version number, so a password reset signs the user out on every device.",
        },
        {
          lead: "AI",
          text: "one module picks the provider. Production uses Groq for Writing feedback and the Ask AI chat, with a smaller second Groq model as a backup when the main one reaches its limit; the OpenAI path exists but has no key in production.",
        },
        {
          lead: "Files",
          text: "listening audio and images live in Cloudflare R2. The R2 client is written by hand against the S3 signing scheme, and admin uploads go straight from the browser with signed links.",
        },
        {
          lead: "Operations",
          text: "Resend sends verification and reset email, Turnstile screens sign-up and password reset, and a Telegram bot sends server errors to me.",
        },
      ],
    },
    {
      id: "decisions",
      heading: "5. Key decisions",
      paragraphs: ["The reasons below come from the code's own comments and commit messages, and from my own reasoning."],
      table: {
        head: ["Decision", "Alternative considered", "Why"],
        rows: [
          [
            "Groq for AI feedback, behind one provider module",
            "OpenAI, which the code also supports",
            "Groq's free tier keeps AI costs at zero while usage is small; switching back is one setting.",
          ],
          [
            "Plans given for free, by hand, through a Telegram bot",
            "Card checkout (Stripe, Payme and Click code exists)",
            "For now the goal is to test the product and gather early users, so plans are granted free instead of sold.",
          ],
          [
            "Rate-limit counters in Postgres",
            "In-memory counters",
            "Serverless instances do not share memory, so in-memory limits reset on every cold start.",
          ],
          [
            "Own R2 client using the S3 signing scheme",
            "The AWS SDK",
            "No extra dependency, and the same client runs from maintenance scripts.",
          ],
          [
            "Speaking switched off",
            "Ship Speaking with paid speech-to-text",
            "Paused while AI scoring costs are reviewed; it returns when there is budget for it.",
          ],
          [
            "Learning-centre exam mode moved to its own site",
            "Keep it inside PrepNova",
            "Built on 15 to 17 December, then moved out on 18 December so ordinary learners don't open the exam mode by accident or confuse it with the main site.",
          ],
        ],
      },
    },
    {
      id: "challenge",
      heading: "6. Challenge: reliable Writing grading on a free AI tier",
      paragraphs: [
        "Writing feedback is the feature learners can least get elsewhere, and it had to run on Groq's free tier. That tier allows about 8,000 tokens a minute and counts the requested answer length too, so a long grading prompt was often refused before the model even started.",
        "What went wrong, and what changed between 13 and 20 December:",
      ],
      steps: [
        {
          lead: "Refused requests (HTTP 413 and 429).",
          text: "The output budget was cut to 4,600 tokens to fit the limit. A request that is still too large is retried once with a smaller budget, and a busy provider is waited for up to twice, 20 seconds each, instead of failing at once.",
        },
        {
          lead: "Answers that broke the JSON format.",
          text: "The model sometimes ran out of room mid-answer. A failed answer is now retried with less reasoning, up to three tries in total.",
        },
        {
          lead: "Bands that moved between runs.",
          text: "The prompt now carries condensed public IELTS band descriptors, with temperature 0.2 and a fixed seed, so the same essay gets steadier bands.",
        },
        {
          lead: "Feedback that quoted words the learner never wrote.",
          text: "Quotes not found in the essay are dropped, after hyphens and spaces are normalised.",
        },
        {
          lead: "Inflated bands for padded essays.",
          text: "Text copied from the prompt or repeated word for word is no longer counted toward the word minimum.",
        },
      ],
      after: [
        "Between 20 and 22 December, 35 Writing answers were graded in production: 30 by Groq and 5 by a local fallback, all from my own and the admin test accounts. One fallback gave a pasted Task 1 question Band 5 when Groq was at its limit, so on 23 December two things changed: the app now tries a second, smaller Groq model before giving up, and it no longer stores a fallback band. The learner sees that the AI is busy and can check again.",
        "To check the grader itself, I built a test set of 20 essays with known or estimated bands and a report of how far each AI band lands from its target. The first run on 20 December showed essays of known Band 8 to 9 coming back 0.5 to 1.5 bands low, so three over-strict instructions were relaxed. The second run on 21 December got the strong essays right but pushed some middle Task 2 essays 0.5 to 1 band high, and gave an off-topic essay Band 6. One rule was restored, and an answer that misses the question is now capped in every criterion. The run results were not saved as files, so this page gives no accuracy figure.",
      ],
    },
    {
      id: "verification",
      heading: "7. Verification",
      bullets: [
        {
          lead: "Deployment",
          text: "live at prepnova.uz on Vercel. 66 production releases from 12 to 23 December 2026, and every one built successfully (Vercel deployment records).",
        },
        {
          lead: "Automated tests",
          text: "249 unit tests in 45 files, run with Node's built-in test runner. They cover answer matching and its lenient spellings, Writing evaluation and rubric rules, copied-text detection, rate-limit logic, R2 request signing, safe redirects and dashboard figures. Coverage has not been measured, and the tests were counted from the source, not run, for this page.",
        },
        {
          lead: "Release checks",
          text: "typecheck, lint, format and build scripts, plus local scripts that walk the main flows and take screenshots at several screen sizes. None of them runs automatically yet, because the repository has no CI pipeline.",
        },
        { lead: "Demo", text: "the public pages and sign-up are open at prepnova.uz." },
      ],
      after: [
        "Known limitations: Speaking is switched off; there is no two-factor sign-in; there is no committed browser test suite and no CI; and the README still describes an older setup than the one in production.",
      ],
    },
    {
      id: "results",
      heading: "8. Results",
      paragraphs: [
        "PrepNova is in early public use: people have found it and signed up, and a few have come back. These figures are small, and they are stated exactly as measured.",
      ],
      table: {
        head: ["Measure", "Value", "Period and method"],
        rows: [
          [
            "Website visitors",
            "197 visitors, 2,152 page views",
            "12 to 22 Dec 2026, Vercel Web Analytics, production only; includes my own visits",
          ],
          [
            "Accounts",
            "17, of which 15 are learners",
            "Read-only database count on 23 Dec; the other 2 are 1 teacher and 1 admin. First learner sign-up 13 Dec; 2 learners joined from 16 to 23 Dec",
          ],
          ["Learners who finished a test", "4", "Same count; at least one test submitted or scored"],
          ["Finished tests", "39, including 2 full mocks", "Same count, all time to 23 Dec"],
          ["Learners active in the last 7 days", "2", "Finished at least one test from 16 to 23 Dec"],
          ["Writing feedback by learners", "0", "No learner has submitted a Writing answer yet"],
        ],
      },
      after: [
        "Most visitors came from Uzbekistan (132 of 197). Home page speed on mobile, from PageSpeed Insights on 23 Dec 2026 (emulated Moto G Power, Lighthouse 12): Performance 100, Accessibility 100, Best Practices 96, SEO 100, with Largest Contentful Paint 1.3 s and layout shift 0. PageSpeed has no real-user speed data for the site yet.",
      ],
    },
    {
      id: "reflection",
      heading: "9. Reflection",
      paragraphs: ["What comes next for PrepNova:"],
      bullets: [
        { lead: "Fix what users run into first.", text: "Solve the problems learners report before anything else." },
        { lead: "Add new features", text: "as the early users show what they need." },
        { lead: "Bring Speaking back", text: "once there is money to pay for speech scoring." },
        {
          lead: "Run the checks on every push.",
          text: "249 tests exist, but nothing runs them automatically yet; a small CI job would check each release before it goes live.",
        },
        {
          lead: "Measure before claiming.",
          text: "Save each grader test run as a dated report and add a desktop speed run next to the mobile one.",
        },
      ],
    },
    {
      id: "evidence",
      heading: "Evidence panel",
      table: {
        head: ["Evidence", "What exists now"],
        rows: [
          [
            "Source code",
            "Private repository, 128 commits on the main branch since 23 Aug 2026; database history back to 9 Jul 2026",
          ],
          ["Architecture", "The drawing above, checked against the code and production settings on 23 Dec 2026"],
          ["Testing", "249 unit tests in 45 files; typecheck, lint and build scripts; no CI yet"],
          [
            "Performance",
            "Home page, mobile, 23 Dec 2026: Performance 100, LCP 1.3 s, CLS 0 (PageSpeed Insights, emulated Moto G Power)",
          ],
          ["Usage", "Vercel Web Analytics and read-only database counts, 12 to 23 Dec 2026"],
          [
            "Security",
            "Rate limits on sign-in, sign-up, password reset, AI and uploads; bot check on sign-up; same-origin checks on write requests; role checks on admin pages",
          ],
        ],
      },
    },
  ],
};
