/** PrepNova architecture, simplified. Checked against the code and production settings on 23 Dec 2026. */
const boxes = {
  services: [
    { y: 160, name: "Groq AI", line: "Writing band feedback and Ask AI chat", main: true },
    { y: 232, name: "Cloudflare R2", line: "Audio and images; signed browser uploads" },
    { y: 304, name: "Resend", line: "Sign-up verification and password reset" },
    { y: 376, name: "Cloudflare Turnstile", line: "Bot check on sign-up and password reset" },
    { y: 448, name: "Google sign-in", line: "OAuth login through NextAuth" },
    { y: 520, name: "Telegram bots", line: "Plan requests; error alerts to the owner" },
  ],
  app: [
    { y: 200, name: "Route guard", line: "Login, admin role and request-origin checks" },
    { y: 272, name: "Pages and API routes", line: "Tests, Writing, Ask AI, vocabulary, admin" },
    { y: 344, name: "Prisma 7", line: "Typed database access; 40 models, 23 migrations" },
  ],
};

function Box({ x, y, w, h, main }: { x: number; y: number; w: number; h: number; main?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={6}
      fill={main ? "var(--accent)" : "var(--paper)"}
      fillOpacity={main ? 0.14 : 1}
      stroke={main ? "var(--accent)" : "var(--ink)"}
      strokeWidth={main ? 2 : 1.25}
    />
  );
}

export default function PrepNovaDiagram() {
  return (
    <figure className="case-diagram my-6">
      <svg
        viewBox="0 0 760 628"
        role="img"
        aria-label="PrepNova architecture: every request goes through one Next.js app on Vercel"
        className="h-auto w-full"
        fontSize={13}
        fill="currentColor"
      >
        <defs>
          <marker id="pn-arrow" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
          </marker>
        </defs>
        <text x={24} y={34} fontSize={16} fontWeight={600}>
          Every request goes through one Next.js app on Vercel
        </text>
        <text x={24} y={56} fontSize={11.5} opacity={0.75}>
          Simplified overview, checked against the code and production settings on 23 Dec 2026
        </text>

        <g fill="none" stroke="var(--ink)" strokeWidth={1.25} opacity={0.7}>
          <path d="M212 132V158" markerEnd="url(#pn-arrow)" />
          <path d="M212 256V270" markerEnd="url(#pn-arrow)" />
          <path d="M212 328V342" markerEnd="url(#pn-arrow)" />
          <path d="M212 400V446" markerEnd="url(#pn-arrow)" />
          <path d="M384 300H424" />
          <path d="M424 188V548" />
          {boxes.services.map((s) => (
            <path key={s.name} d={`M424 ${s.y + 28}H446`} markerEnd="url(#pn-arrow)" />
          ))}
        </g>

        <Box x={24} y={76} w={376} h={56} />
        <text x={212} y={100} textAnchor="middle" fontWeight={600}>Browser</text>
        <text x={212} y={116} textAnchor="middle" fontSize={11.5} opacity={0.8}>Learner or admin on prepnova.uz</text>

        <rect x={24} y={160} width={376} height={256} rx={6} fill="none" stroke="var(--ink)" strokeWidth={1.25} strokeDasharray="4 3" />
        <text x={40} y={184} fontWeight={600}>Vercel · Next.js 16 app</text>
        {boxes.app.map((b) => (
          <g key={b.name}>
            <Box x={40} y={b.y} w={344} h={56} />
            <text x={212} y={b.y + 24} textAnchor="middle" fontWeight={600}>{b.name}</text>
            <text x={212} y={b.y + 40} textAnchor="middle" fontSize={11.5} opacity={0.8}>{b.line}</text>
          </g>
        ))}

        <Box x={24} y={448} w={376} h={72} />
        <text x={212} y={472} textAnchor="middle" fontWeight={600}>Neon Postgres</text>
        <text x={212} y={488} textAnchor="middle" fontSize={11.5} opacity={0.8}>Users, tests, attempts, AI feedback</text>
        <text x={212} y={504} textAnchor="middle" fontSize={11.5} opacity={0.8}>and rate-limit counters</text>

        {boxes.services.map((s) => (
          <g key={s.name}>
            <Box x={448} y={s.y} w={288} h={56} main={s.main} />
            <text x={592} y={s.y + 24} textAnchor="middle" fontWeight={600}>{s.name}</text>
            <text x={592} y={s.y + 40} textAnchor="middle" fontSize={11.5} opacity={s.main ? 1 : 0.8}>{s.line}</text>
          </g>
        ))}

        <text x={24} y={608} fontSize={11.5} opacity={0.75}>
          In the code but switched off in production: Stripe, Payme, Click, OpenAI and Speaking.
        </text>
      </svg>
      <figcaption className="mt-2 text-sm opacity-75">
        Simplified architecture of PrepNova. The highlighted service is the AI grading path described below.
      </figcaption>
    </figure>
  );
}
