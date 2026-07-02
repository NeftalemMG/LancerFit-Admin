// Custom season crests. Each season gets a hand-drawn monoline mark and its
// own accent, used to head the grouped challenge lists. Derived purely from the
// season label so any year renders correctly.

const SEASON_STYLE = {
  Fall: { accent: "#C46A2B", soft: "#f6e6d6" },
  Winter: { accent: "#3E7CB1", soft: "#e0ecf5" },
  Spring: { accent: "#5BA85B", soft: "#e3f2e3" },
  Summer: { accent: "#D8A94A", soft: "#f9efd4" },
};

function Mark({ season, accent }) {
  switch (season) {
    case "Fall": // falling leaf
      return (
        <>
          <path d="M20 8 C13 11 10 18 12 26 C20 25 26 20 26 12 C24 12 22 10 20 8 Z" fill="none" stroke={accent} strokeWidth={2} strokeLinejoin="round" />
          <path d="M13 25 L24 13 M17 22 L20 19 M16 18 L19 15" stroke={accent} strokeWidth={1.6} strokeLinecap="round" />
        </>
      );
    case "Winter": // snowflake
      return (
        <>
          <path d="M18 5 V31 M7 11 L29 25 M29 11 L7 25" stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <path d="M18 9 L15 12 M18 9 L21 12 M18 27 L15 24 M18 27 L21 24 M10.5 13 L10 16.5 M10.5 13 L13.8 13.2 M25.5 23 L26 19.5 M25.5 23 L22.2 22.8 M25.5 13 L22.2 13.2 M25.5 13 L26 16.5 M10.5 23 L13.8 22.8 M10.5 23 L10 19.5" stroke={accent} strokeWidth={1.5} strokeLinecap="round" />
        </>
      );
    case "Spring": // sprouting bud
      return (
        <>
          <path d="M18 31 V16" stroke={accent} strokeWidth={2} strokeLinecap="round" />
          <path d="M18 20 C12 20 9 16 9 11 C15 11 18 15 18 20 Z" fill="none" stroke={accent} strokeWidth={2} strokeLinejoin="round" />
          <path d="M18 17 C24 17 27 13 27 8 C21 8 18 12 18 17 Z" fill="none" stroke={accent} strokeWidth={2} strokeLinejoin="round" />
        </>
      );
    case "Summer": // sun
      return (
        <>
          <circle cx={18} cy={18} r={6} fill="none" stroke={accent} strokeWidth={2} />
          <path d="M18 4 V8 M18 28 V32 M4 18 H8 M28 18 H32 M8 8 L11 11 M28 28 L25 25 M28 8 L25 11 M8 28 L11 25" stroke={accent} strokeWidth={2} strokeLinecap="round" />
        </>
      );
    default:
      return <circle cx={18} cy={18} r={6} fill="none" stroke={accent} strokeWidth={2} />;
  }
}

export default function SeasonBadge({ label, size = 36 }) {
  const season = label.split(" ")[0];
  const style = SEASON_STYLE[season] || SEASON_STYLE.Summer;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 10,
        background: style.soft,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 36 36" aria-hidden="true">
        <Mark season={season} accent={style.accent} />
      </svg>
    </div>
  );
}

export function seasonAccent(label) {
  const season = label.split(" ")[0];
  return (SEASON_STYLE[season] || SEASON_STYLE.Summer).accent;
}
