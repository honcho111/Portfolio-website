import type { ProjectArtVariant } from "@/lib/content";

const artMeta: Record<ProjectArtVariant, string> = {
  "rate-limiter": "API rate limiter architecture diagram",
  analytics: "Analytics dashboard interface preview",
  deployment: "Deployment pipeline diagram",
};

type ProjectArtProps = {
  variant: ProjectArtVariant;
  className?: string;
};

export function ProjectArt({ variant, className }: ProjectArtProps) {
  const gridId = `grid-${variant}`;
  const arrowId = `arrow-${variant}`;
  const titleId = `art-title-${variant}`;

  return (
    <svg
      viewBox="0 0 640 400"
      className={className}
      role="img"
      aria-labelledby={titleId}
      preserveAspectRatio="xMidYMid slice"
      fontFamily="Inter Variable, Inter, sans-serif"
    >
      <title id={titleId}>{artMeta[variant]}</title>

      <defs>
        <pattern
          id={gridId}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path d="M32 0H0V32" fill="none" stroke="#D9D3C8" strokeWidth="1" />
        </pattern>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10Z" fill="#111111" />
        </marker>
      </defs>

      <rect width="640" height="400" fill="#E8E4DC" />
      <rect
        width="640"
        height="400"
        fill={`url(#${gridId})`}
        opacity="0.55"
      />

      {variant === "rate-limiter" ? (
        <RateLimiterArt arrowId={arrowId} />
      ) : null}
      {variant === "analytics" ? <AnalyticsArt /> : null}
      {variant === "deployment" ? (
        <DeploymentArt arrowId={arrowId} />
      ) : null}
    </svg>
  );
}

function RateLimiterArt({ arrowId }: { arrowId: string }) {
  return (
    <g>
      <g fill="#F3F2EF" stroke="#111111" strokeWidth="1.25">
        <rect x="48" y="104" width="112" height="46" rx="7" />
        <rect x="48" y="178" width="112" height="46" rx="7" />
        <rect x="48" y="252" width="112" height="46" rx="7" />
      </g>

      <g
        fill="#6B6B6B"
        fontSize="9"
        letterSpacing="1.5"
        textAnchor="middle"
      >
        <text x="104" y="132">
          CLIENT 01
        </text>
        <text x="104" y="206">
          CLIENT 02
        </text>
        <text x="104" y="280">
          CLIENT 03
        </text>
      </g>

      <g
        stroke="#111111"
        strokeWidth="1.25"
        fill="none"
        markerEnd={`url(#${arrowId})`}
      >
        <path d="M160 127H192V180H224" />
        <path d="M160 201H224" />
        <path d="M160 275H192V222H224" />
      </g>

      <rect
        x="224"
        y="158"
        width="136"
        height="86"
        rx="8"
        fill="#111111"
      />
      <text
        x="292"
        y="190"
        fill="#F3F2EF"
        fontSize="13"
        fontWeight="600"
        letterSpacing="0.6"
        textAnchor="middle"
      >
        API GATEWAY
      </text>
      <text
        x="292"
        y="209"
        fill="#B9B4AA"
        fontSize="7.5"
        letterSpacing="1.8"
        textAnchor="middle"
      >
        SLIDING WINDOW
      </text>
      <text
        x="292"
        y="225"
        fill="#8A857C"
        fontSize="7.5"
        letterSpacing="1.8"
        textAnchor="middle"
      >
        MIDDLEWARE
      </text>

      <g
        stroke="#111111"
        strokeWidth="1.25"
        fill="none"
        markerEnd={`url(#${arrowId})`}
      >
        <path d="M360 186H404V156H416" />
        <path d="M360 216H404V292H416" />
      </g>

      <rect
        x="416"
        y="104"
        width="176"
        height="104"
        rx="8"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1.25"
      />
      <g stroke="#111111" strokeWidth="1.25" fill="none">
        <ellipse cx="448" cy="132" rx="22" ry="8" />
        <path d="M426 132V172C426 176.4 435.8 180 448 180C460.2 180 470 176.4 470 172V132" />
        <path d="M426 152C426 156.4 435.8 160 448 160C460.2 160 470 156.4 470 152" />
      </g>
      <text
        x="488"
        y="142"
        fill="#111111"
        fontSize="10"
        fontWeight="600"
        letterSpacing="1.2"
      >
        REDIS
      </text>
      <text
        x="488"
        y="160"
        fill="#6B6B6B"
        fontSize="7.5"
        letterSpacing="1.5"
      >
        DISTRIBUTED
      </text>
      <text
        x="488"
        y="176"
        fill="#6B6B6B"
        fontSize="7.5"
        letterSpacing="1.5"
      >
        COUNTERS
      </text>

      <rect
        x="416"
        y="232"
        width="176"
        height="120"
        rx="8"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1.25"
      />
      <text
        x="432"
        y="254"
        fill="#6B6B6B"
        fontSize="7.5"
        letterSpacing="1.5"
      >
        SLIDING WINDOW / 60S
      </text>

      <g fill="#111111" opacity="0.85">
        <rect x="432" y="300" width="12" height="30" rx="2" />
        <rect x="452" y="282" width="12" height="48" rx="2" />
        <rect x="472" y="292" width="12" height="38" rx="2" />
        <rect x="492" y="266" width="12" height="64" rx="2" />
        <rect x="512" y="278" width="12" height="52" rx="2" />
        <rect x="532" y="260" width="12" height="70" rx="2" />
        <rect x="552" y="290" width="12" height="40" rx="2" />
      </g>
      <path
        d="M432 276H572"
        stroke="#111111"
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.4"
      />
      <text
        x="572"
        y="272"
        fill="#6B6B6B"
        fontSize="7"
        letterSpacing="1.2"
        textAnchor="end"
      >
        LIMIT
      </text>
      <text
        x="432"
        y="340"
        fill="#6B6B6B"
        fontSize="7.5"
        letterSpacing="1.2"
      >
        1,000 REQ / MIN
      </text>

      <text
        x="48"
        y="350"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
      >
        RATE LIMIT / MIDDLEWARE
      </text>
      <text
        x="592"
        y="350"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
        textAnchor="end"
      >
        TYPESCRIPT / NODE
      </text>
    </g>
  );
}

function AnalyticsArt() {
  return (
    <g>
      <rect
        x="48"
        y="52"
        width="544"
        height="296"
        rx="8"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1.25"
      />
      <path d="M48 86H592" stroke="#111111" strokeWidth="1.25" />

      <g fill="#111111" opacity="0.75">
        <circle cx="66" cy="69" r="3.5" />
        <circle cx="78" cy="69" r="3.5" />
        <circle cx="90" cy="69" r="3.5" />
      </g>
      <rect x="108" y="62" width="152" height="14" rx="7" fill="#E8E4DC" />
      <text x="118" y="72" fill="#6B6B6B" fontSize="7">
        app.analytics / overview
      </text>

      <path d="M140 86V348" stroke="#111111" strokeWidth="1.25" />
      <rect x="48" y="86" width="92" height="262" fill="#E8E4DC" />

      <g fill="#B9B4AA">
        <rect x="62" y="106" width="46" height="5" rx="2.5" />
        <rect x="62" y="154" width="56" height="5" rx="2.5" />
        <rect x="62" y="178" width="40" height="5" rx="2.5" />
        <rect x="62" y="202" width="52" height="5" rx="2.5" />
        <rect x="62" y="226" width="36" height="5" rx="2.5" />
      </g>
      <g fill="#111111">
        <rect x="62" y="128" width="64" height="5" rx="2.5" />
        <rect x="62" y="128" width="3" height="5" rx="1.5" />
      </g>

      <g
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1"
        strokeOpacity="0.85"
      >
        <rect x="160" y="104" width="120" height="58" rx="6" />
        <rect x="296" y="104" width="120" height="58" rx="6" />
        <rect x="432" y="104" width="120" height="58" rx="6" />
      </g>
      <g fill="#6B6B6B" fontSize="7.5" letterSpacing="1.3">
        <text x="174" y="124">
          REVENUE
        </text>
        <text x="310" y="124">
          SESSIONS
        </text>
        <text x="446" y="124">
          CONVERSION
        </text>
      </g>
      <g fill="#111111" fontSize="15" fontWeight="600" letterSpacing="-0.4">
        <text x="174" y="147">
          $48.2K
        </text>
        <text x="310" y="147">
          12,480
        </text>
        <text x="446" y="147">
          3.84%
        </text>
      </g>

      <rect
        x="160"
        y="178"
        width="272"
        height="152"
        rx="6"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <text
        x="176"
        y="198"
        fill="#6B6B6B"
        fontSize="7.5"
        letterSpacing="1.5"
      >
        TRAFFIC / 30 DAYS
      </text>
      <g stroke="#E0DFDC" strokeWidth="1">
        <path d="M176 220H416M176 248H416M176 276H416M176 304H416" />
      </g>
      <path
        d="M176 300L200 286L224 292L248 268L272 276L296 248L320 258L344 236L368 242L392 220L416 228V314H176Z"
        fill="#E8E4DC"
        opacity="0.8"
      />
      <path
        d="M176 300L200 286L224 292L248 268L272 276L296 248L320 258L344 236L368 242L392 220L416 228"
        fill="none"
        stroke="#111111"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="416" cy="228" r="3" fill="#111111" />

      <rect
        x="448"
        y="178"
        width="144"
        height="152"
        rx="6"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <text
        x="464"
        y="198"
        fill="#6B6B6B"
        fontSize="7.5"
        letterSpacing="1.5"
      >
        CHANNELS
      </text>
      <circle
        cx="520"
        cy="246"
        r="32"
        fill="none"
        stroke="#E8E4DC"
        strokeWidth="12"
      />
      <circle
        cx="520"
        cy="246"
        r="32"
        fill="none"
        stroke="#111111"
        strokeWidth="12"
        strokeDasharray="125 76"
        strokeLinecap="butt"
        transform="rotate(-90 520 246)"
      />
      <text
        x="520"
        y="251"
        fill="#111111"
        fontSize="14"
        fontWeight="600"
        textAnchor="middle"
      >
        62%
      </text>
      <g fontSize="7" fill="#6B6B6B" letterSpacing="0.8">
        <circle cx="470" cy="300" r="2.5" fill="#111111" />
        <text x="478" y="303">
          PAID
        </text>
        <circle cx="516" cy="300" r="2.5" fill="#B9B4AA" />
        <text x="524" y="303">
          ORGANIC
        </text>
        <circle cx="470" cy="316" r="2.5" fill="#8A857C" />
        <text x="478" y="319">
          DIRECT
        </text>
      </g>

      <text
        x="48"
        y="374"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
      >
        ANALYTICS / REAL-TIME
      </text>
      <text
        x="592"
        y="374"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
        textAnchor="end"
      >
        REACT / POSTGRESQL
      </text>
    </g>
  );
}

function DeploymentArt({ arrowId }: { arrowId: string }) {
  return (
    <g>
      <text
        x="48"
        y="64"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
      >
        PIPELINE / MAIN
      </text>
      <g>
        <rect
          x="524"
          y="46"
          width="68"
          height="24"
          rx="12"
          fill="#F3F2EF"
          stroke="#111111"
          strokeWidth="1"
        />
        <circle cx="540" cy="58" r="3" fill="#111111" />
        <text
          x="550"
          y="61"
          fill="#111111"
          fontSize="7.5"
          letterSpacing="1.2"
        >
          PASSING
        </text>
      </g>

      <circle
        cx="92"
        cy="160"
        r="28"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1.25"
      />
      <g stroke="#111111" strokeWidth="1.5" fill="none">
        <circle cx="92" cy="150" r="3.5" fill="#111111" />
        <circle cx="86" cy="171" r="3.5" />
        <circle cx="99" cy="171" r="3.5" />
        <path d="M92 153.5V167.5M90 166L99 171" />
      </g>

      <rect
        x="164"
        y="126"
        width="112"
        height="68"
        rx="8"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1.25"
      />
      <text
        x="220"
        y="157"
        fill="#111111"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1.2"
        textAnchor="middle"
      >
        BUILD
      </text>
      <text
        x="220"
        y="174"
        fill="#6B6B6B"
        fontSize="7"
        letterSpacing="0.8"
        textAnchor="middle"
      >
        npm run build
      </text>

      <rect x="312" y="126" width="112" height="68" rx="8" fill="#111111" />
      <g stroke="#F3F2EF" strokeWidth="1.2" fill="none">
        <rect x="334" y="142" width="24" height="8" rx="2" />
        <rect x="334" y="154" width="24" height="8" rx="2" opacity="0.7" />
        <rect x="334" y="166" width="24" height="8" rx="2" opacity="0.4" />
      </g>
      <text
        x="372"
        y="157"
        fill="#F3F2EF"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1.2"
      >
        IMAGE
      </text>
      <text
        x="372"
        y="174"
        fill="#B9B4AA"
        fontSize="7"
        letterSpacing="0.8"
      >
        docker
      </text>

      <rect
        x="460"
        y="126"
        width="132"
        height="68"
        rx="8"
        fill="#F3F2EF"
        stroke="#111111"
        strokeWidth="1.25"
      />
      <path
        d="M492 166C486 166 482 162 482 157C482 152 486 148 491 148C492 141 498 136 505 136C512 136 518 141 519 148C525 148 529 152 529 158C529 163 525 166 519 166Z"
        fill="none"
        stroke="#111111"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <text
        x="542"
        y="157"
        fill="#111111"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1.2"
      >
        DEPLOY
      </text>
      <text
        x="542"
        y="174"
        fill="#6B6B6B"
        fontSize="7"
        letterSpacing="0.8"
      >
        edge
      </text>

      <g
        stroke="#111111"
        strokeWidth="1.25"
        fill="none"
        strokeDasharray="4 4"
        markerEnd={`url(#${arrowId})`}
      >
        <path d="M120 160H164" />
        <path d="M276 160H312" />
        <path d="M424 160H460" />
      </g>

      <g fill="#6B6B6B" fontSize="7" letterSpacing="1.3">
        <text x="92" y="212" textAnchor="middle">
          01 COMMIT
        </text>
        <text x="220" y="212" textAnchor="middle">
          02 BUILD
        </text>
        <text x="368" y="212" textAnchor="middle">
          03 PACKAGE
        </text>
        <text x="526" y="212" textAnchor="middle">
          04 RELEASE
        </text>
      </g>

      <rect x="48" y="248" width="544" height="100" rx="8" fill="#111111" />
      <g fill="#8A857C">
        <circle cx="66" cy="266" r="3" />
        <circle cx="78" cy="266" r="3" />
        <circle cx="90" cy="266" r="3" />
      </g>
      <g fontSize="8" letterSpacing="0.4">
        <text x="66" y="294" fill="#F3F2EF">
          $ docker build -t portfolio:latest .
        </text>
        <text x="66" y="312" fill="#8A857C">
          ✓ 42 layers pushed to registry
        </text>
        <text x="66" y="330" fill="#F3F2EF">
          $ deploy --prod
        </text>
      </g>
      <text
        x="576"
        y="294"
        fill="#8A857C"
        fontSize="7.5"
        letterSpacing="1.2"
        textAnchor="end"
      >
        80%
      </text>
      <rect x="446" y="304" width="130" height="5" rx="2.5" fill="#333333" />
      <rect x="446" y="304" width="104" height="5" rx="2.5" fill="#F3F2EF" />

      <text
        x="48"
        y="378"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
      >
        CI / CD · ZERO DOWNTIME
      </text>
      <text
        x="592"
        y="378"
        fill="#6B6B6B"
        fontSize="8"
        letterSpacing="1.8"
        textAnchor="end"
      >
        DOCKER / CLOUD
      </text>
    </g>
  );
}
