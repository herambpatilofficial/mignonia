export function SignalFigure() {
  return (
    <figure className="signal-figure">
      <figcaption className="signal-caption">
        <span>Fig. 01 — Signal extraction</span>
        <span className="hidden sm:inline" aria-hidden="true">
          Low-cost input → high-value output
        </span>
      </figcaption>

      <div className="signal-canvas">
        <svg
          viewBox="0 0 944 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <g
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            fill="none"
          >
            <path d="M0 60h944" strokeDasharray="1 6" opacity="0.18" />

            <path
              d="M0 60v120M236 0v120M472 0v120M708 0v120M944 0v120"
              opacity="0.07"
            />

            <path
              d="M0 60 14 54 25 66 37 44 49 71 61 50 73 63 84 39 95 69 108 55 119 74 132 47 144 62 156 37 168 65 180 52 192 71 205 43 217 68 229 57 241 73 254 49 266 64 278 40 290 70 302 54 314 66 326 45 338 69 350 58 362 72 374 51 386 63 398 47 410 64 422 56 434 59 446 57 458 60"
              opacity="0.58"
            />

            <path
              d="M0 60 12 63 24 53 36 68 48 46 60 64 72 51 84 69 96 48 108 63 120 42 132 67 144 55 156 71 168 48 180 66 192 54 204 70 216 46 228 63 240 52 252 69 264 49 276 65 288 47 300 68 312 56 324 72 336 51 348 66 360 45 372 65 384 54 396 69 408 49 420 63 432 55 444 61 458 59"
              opacity="0.2"
            />

            <path
              d="M472 60v-38M472 60v38"
              strokeDasharray="2 4"
              opacity="0.45"
            />

            <path
              d="M472 60C506 60 518 42 556 42C594 42 612 72 660 72C703 72 718 36 764 38C807 40 826 64 866 63C898 62 920 42 944 42"
              opacity="0.9"
            />

            <g opacity="0.35">
              <path
                d="M556 42v18M660 72v-12M764 38v22M866 63v-3"
                strokeDasharray="1 3"
              />
            </g>

            <g opacity="0.95">
              <path d="M556 38v8M660 68v8M764 34v8M866 59v8M930 38v8" />
            </g>

            <g opacity="0.35">
              <path d="M540 104h19M540 101v6M559 101v6" />
              <path d="M846 104h19M846 101v6M865 101v6" />
            </g>
          </g>
        </svg>
      </div>

      <div className="signal-legend">
        <span>01 · Raw sensor</span>
        <span className="hidden sm:inline">02 · Induced prior</span>
        <span>03 · Latent state</span>
      </div>
    </figure>
  );
}
