/**
 * Two original drafting-line characters that keep the desk alive:
 * a climber who drops in on a thread, and a little jet-booted robot that loops
 * around the book. Purely decorative.
 */
export default function Mascots() {
  return (
    <div className="mascots" aria-hidden="true">
      <div className="mascot climber" data-mascot="climber">
        <span className="climber-thread" />
        <svg viewBox="0 0 60 80" className="climber-body">
          {/* hands on the thread */}
          <path d="M30 2 L30 14" />
          <path d="M30 14 C 24 18 22 24 24 30 M30 14 C 36 18 38 24 36 30" />
          {/* head with drafting goggles */}
          <circle cx="30" cy="38" r="11" />
          <circle cx="25.5" cy="37" r="3.6" />
          <circle cx="34.5" cy="37" r="3.6" />
          <path d="M29 37 h2" />
          <path d="M26 44 q4 3 8 0" />
          {/* body and legs, upside-down friendly pose */}
          <path d="M30 49 V 64" />
          <path d="M30 54 L 20 50 M30 54 L 40 50" />
          <path d="M30 64 L 22 76 M30 64 L 38 76" />
          {/* pencil tucked behind the back */}
          <path d="M38 56 l 10 -10 l 3 3 l -10 10 z" />
        </svg>
      </div>
      <div className="mascot jetbot" data-mascot="jetbot">
        <svg viewBox="0 0 70 90" className="jetbot-body">
          {/* helmet with visor */}
          <rect x="22" y="6" width="26" height="22" rx="9" />
          <path d="M27 15 h16 v6 h-16 z" />
          {/* armoured chest with a glowing core */}
          <path d="M18 30 h34 l-4 26 h-26 z" />
          <circle cx="35" cy="40" r="4.5" className="jetbot-core" />
          {/* arms reaching forward */}
          <path d="M18 33 l -10 12 l 4 3 M52 33 l 10 12 l -4 3" />
          {/* legs and jet boots */}
          <path d="M26 56 v 14 h -4 v 6 h 10 v -20 M44 56 v 14 h 4 v 6 h -10 v -20" />
          <path className="jetbot-flame" d="M23 77 q 4 10 4 0 M43 77 q 4 10 4 0" />
        </svg>
      </div>
    </div>
  );
}
