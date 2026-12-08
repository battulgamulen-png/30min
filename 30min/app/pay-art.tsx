import type { Dict } from "./i18n";

// Line illustrations for the three payment steps: scan the QR, confirm in QPay, the chair starts.
// Drawn in the same hairline style as the feature icons; `.draw` paths trace themselves in on reveal.
const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const label = { fontFamily: "var(--sans)", fontSize: 7.5, letterSpacing: ".22em", fill: "currentColor", stroke: "none" };

type Labels = Dict["standard"]["pay"]["art"];

const art: Record<string, (l: Labels) => React.ReactNode> = {
  scan: (l) => <svg viewBox="0 0 320 200" {...common} aria-hidden="true">
    {/* QR plate on its stand */}
    <rect x="28" y="40" width="110" height="110" rx="8" />
    <g strokeWidth="1.5"><rect x="42" y="54" width="22" height="22" rx="2" /><rect x="102" y="54" width="22" height="22" rx="2" /><rect x="42" y="114" width="22" height="22" rx="2" /></g>
    <g fill="currentColor" stroke="none"><rect x="49" y="61" width="8" height="8" /><rect x="109" y="61" width="8" height="8" /><rect x="49" y="121" width="8" height="8" /><rect x="74" y="54" width="5" height="5" /><rect x="84" y="60" width="5" height="5" /><rect x="74" y="70" width="5" height="5" /><rect x="92" y="70" width="5" height="5" /><rect x="42" y="86" width="5" height="5" /><rect x="54" y="92" width="5" height="5" /><rect x="66" y="86" width="5" height="5" /><rect x="78" y="92" width="5" height="5" /><rect x="90" y="86" width="5" height="5" /><rect x="102" y="92" width="5" height="5" /><rect x="114" y="86" width="5" height="5" /><rect x="74" y="104" width="5" height="5" /><rect x="86" y="110" width="5" height="5" /><rect x="74" y="120" width="5" height="5" /><rect x="98" y="116" width="5" height="5" /><rect x="110" y="110" width="5" height="5" /><rect x="86" y="128" width="5" height="5" /><rect x="104" y="128" width="5" height="5" /><rect x="116" y="122" width="5" height="5" /></g>
    <path d="M83 150v18M62 170h42" />
    <text x="83" y="190" textAnchor="middle" style={label}>{l.scan}</text>
    {/* phone with the camera viewfinder */}
    <rect x="190" y="26" width="94" height="158" rx="14" />
    <rect x="198" y="40" width="78" height="128" rx="6" opacity=".5" />
    <path d="M226 33h22" opacity=".5" />
    <path d="M212 78v-10h10M252 68h10v10M262 130v10h-10M222 140h-10v-10" strokeWidth="1.5" />
    <g opacity=".45"><rect x="224" y="82" width="10" height="10" /><rect x="240" y="82" width="10" height="10" /><rect x="224" y="114" width="10" height="10" /><rect x="242" y="100" width="4" height="4" fill="currentColor" /><rect x="250" y="112" width="4" height="4" fill="currentColor" /><rect x="236" y="120" width="4" height="4" fill="currentColor" /></g>
    <path className="draw" d="M206 104h62" strokeWidth="1.5" />
    <path d="M142 95h44" strokeDasharray="2 5" opacity=".7" />
  </svg>,

  pay: (l) => <svg viewBox="0 0 320 200" {...common} aria-hidden="true">
    {/* phone with the QPay confirmation */}
    <rect x="112" y="16" width="96" height="168" rx="14" />
    <rect x="120" y="30" width="80" height="140" rx="6" opacity=".5" />
    <text x="160" y="52" textAnchor="middle" style={{ ...label, fontSize: 9, letterSpacing: ".3em" }}>QPAY</text>
    <path d="M132 60h56" opacity=".4" />
    <text x="160" y="76" textAnchor="middle" style={{ ...label, fontSize: 7 }}>{l.amount}</text>
    <circle cx="160" cy="106" r="19" />
    <path className="draw" d="M150 106l7 7 13-14" strokeWidth="1.75" />
    <rect x="131" y="138" width="58" height="18" rx="9" fill="currentColor" />
    <text x="160" y="150" textAnchor="middle" style={{ ...label, fontSize: 7, fill: "var(--espresso)" }}>{l.pay}</text>
    {/* what you don't need: a card, an app, an account, cash */}
    <g opacity=".75">
      <rect x="18" y="56" width="66" height="22" rx="11" /><text x="51" y="70.5" textAnchor="middle" style={label}>{l.pills[0]}</text><path d="M24 78l54-22" strokeWidth="1" />
      <rect x="236" y="56" width="66" height="22" rx="11" /><text x="269" y="70.5" textAnchor="middle" style={label}>{l.pills[1]}</text><path d="M242 78l54-22" strokeWidth="1" />
      <rect x="18" y="122" width="66" height="22" rx="11" /><text x="51" y="136.5" textAnchor="middle" style={label}>{l.pills[2]}</text><path d="M24 144l54-22" strokeWidth="1" />
      <rect x="236" y="122" width="66" height="22" rx="11" /><text x="269" y="136.5" textAnchor="middle" style={label}>{l.pills[3]}</text><path d="M242 144l54-22" strokeWidth="1" />
    </g>
  </svg>,

  start: (l) => <svg viewBox="0 0 320 200" {...common} aria-hidden="true">
    {/* reclined chair under its canopy */}
    <path d="M44 126A74 74 0 0 1 176 62" opacity=".6" />
    <path d="M58 136l24-70q3-8 11-6l20 6" strokeWidth="1.5" />
    <path d="M58 136h82l44 18 8 20" strokeWidth="1.5" />
    <path d="M70 136l-6 12h70l-4-12M100 148v18M78 166h46" />
    <path d="M90 100l-8 24M106 104l-8 22" opacity=".45" />
    {/* 30:00 timer */}
    <circle cx="246" cy="82" r="36" opacity=".3" />
    <path className="draw" d="M246 46a36 36 0 1 1-.01 0" strokeWidth="1.75" />
    <text x="246" y="87" textAnchor="middle" style={{ fontFamily: "var(--display)", fontSize: 22, fill: "currentColor", stroke: "none" }}>30:00</text>
    <text x="246" y="102" textAnchor="middle" style={label}>{l.minutes}</text>
    <path d="M240 134l14 8-14 8z" fill="currentColor" stroke="none" />
    <text x="246" y="170" textAnchor="middle" style={label}>{l.auto}</text>
    <path d="M178 70h30" strokeDasharray="2 5" opacity=".7" />
  </svg>,
};

export default function PayArt({ kind, labels }: { kind: string; labels: Labels }) {
  return <div className="pay-art">{art[kind]?.(labels)}</div>;
}
