// Lobby posters drawn as SVG in the same rubber-hose style as Sipu.
const INK = "#17120f";
const GLOVE = "#fbf0d8";
const TAN = "#efd2a4";
const RED = "#c22a2b";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" };

const Eye = ({ x, y, rx = 9, ry = 17, face, cut = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="blink">
      <ellipse rx={rx} ry={ry} fill={INK} />
      <path d={`M0 ${-ry * 0.05}L${cut * rx * 1.3} ${-ry * 0.62}V${ry * 0.12}Z`} fill={face} />
    </g>
  </g>
);

const Smile = ({ x, y, w = 40, d = 20, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-w / 2} 0Q0 ${d * 0.35} ${w / 2} 0Q${w * 0.42} ${d} 0 ${d}Q${-w * 0.42} ${d} ${-w / 2} 0Z`} fill={GLOVE} {...line} strokeWidth={4} />
    <path d={`M${-w * 0.17} ${d * 0.2}V${d * 0.95}M${w * 0.17} ${d * 0.2}V${d * 0.95}`} fill="none" {...line} strokeWidth={2.5} />
    <path d={`M${-w / 2 - 5} -4Q${-w / 2} -1 ${-w / 2 + 2} 4M${w / 2 + 5} -4Q${w / 2} -1 ${w / 2 - 2} 4`} fill="none" {...line} strokeWidth={3.5} />
  </g>
);

const FINGERS = {
  wave: [[-62, 27], [-24, 32], [14, 30], [62, 24]],
  point: [[0, 36], [68, 20]],
  fist: [[-40, 14], [-8, 16], [24, 15]],
};
const Hand = ({ x, y, r = 0, pose = "fist", flip = 1 }) => {
  const tips = FINGERS[pose].map(([a, l]) => {
    const t = (a * Math.PI) / 180;
    return `M0 0L${(Math.sin(t) * l).toFixed(1)} ${(-Math.cos(t) * l).toFixed(1)}`;
  }).join("");
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip} 1)`}>
      <path d={tips} stroke={INK} strokeWidth="20" strokeLinecap="round" />
      <circle r="18" fill={INK} />
      <path d={tips} stroke={GLOVE} strokeWidth="11" strokeLinecap="round" />
      <circle r="13.5" fill={GLOVE} />
      <path d="M-5 3V-6M2 3V-7" {...line} strokeWidth={2.5} />
      <ellipse cy="17" rx="13" ry="6.5" fill={GLOVE} {...line} strokeWidth={4} />
    </g>
  );
};

const Shoe = ({ x, y, r = 0, flip = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip} 1)`}>
    <path d="M-17 4C-20-14-10-23 3-20C10-29 44-24 45 4Z" fill={TAN} {...line} />
    <path d="M-17 4H45L43 10H-15Z" fill="#8a6647" {...line} strokeWidth={4} />
    <path d="M14-12Q24-16 32-9" fill="none" stroke="#fff4dc" strokeWidth="4" strokeLinecap="round" />
  </g>
);

const Limb = ({ d }) => <path d={d} fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />;

const Rays = ({ x, y, fill, n = 14 }) => (
  <path
    fill={fill}
    d={Array.from({ length: n }, (_, i) => {
      const p = (k) => `${(x + 520 * Math.cos(k)).toFixed(1)} ${(y + 520 * Math.sin(k)).toFixed(1)}`;
      const s = (Math.PI * 2) / n;
      return `M${x} ${y}L${p(i * s)}L${p((i + 0.5) * s)}Z`;
    }).join("")}
  />
);

const Title = ({ lines, y = 358, size = 40, fill = "#ffe9b8", shade = RED }) => (
  <g className="poster-type" textAnchor="middle" fontSize={size}>
    {lines.map((t, i) => (
      <g key={t} transform={`translate(150 ${y + i * size * 0.95})`}>
        <text x="3" y="5" fill={shade} stroke={INK} strokeWidth="12" strokeLinejoin="round" paintOrder="stroke">{t}</text>
        <text fill={fill} stroke={INK} strokeWidth="7" strokeLinejoin="round" paintOrder="stroke">{t}</text>
      </g>
    ))}
  </g>
);

function Shill() {
  const mint = "#cfe9c2";
  return (
    <>
      <rect width="300" height="400" fill="#d8572a" />
      <Rays x={128} y={150} fill="#e57a35" />
      <ellipse cx="150" cy="304" rx="136" ry="15" fill="#8e2f18" />
      {/* the suspicious picture, running off */}
      <g className="bob late">
        <Limb d="M226 262Q216 276 210 288M252 262Q258 270 256 280" />
        <Shoe x={204} y={294} r={8} />
        <Shoe x={248} y={288} r={-10} />
        <g transform="rotate(7 238 218)">
          <rect x="202" y="178" width="74" height="80" rx="4" fill="#efb84c" {...line} />
          <rect x="213" y="189" width="52" height="58" fill="#f7e8c6" {...line} strokeWidth={4} />
          <Eye x={231} y={209} rx={5} ry={10} face="#f7e8c6" cut={-1} />
          <Eye x={247} y={209} rx={5} ry={10} face="#f7e8c6" cut={-1} />
          <path d="M228 232Q239 223 250 232" fill="none" {...line} strokeWidth={4} />
        </g>
        <path d="M284 170L294 160M290 184H299M272 162L276 150" {...line} strokeWidth={4} />
      </g>
      {/* the detective */}
      <g className="bob">
        <Limb d="M106 250Q92 270 82 290M116 250Q130 268 134 290" />
        <Shoe x={74} y={297} />
        <Shoe x={128} y={297} />
        <path d="M102 196L122 194L126 256Q112 266 100 256Z" fill={RED} {...line} />
        <Limb d="M103 212Q60 214 50 238Q48 250 66 250" />
        <Hand x={72} y={246} r={60} pose="fist" />
        <Limb d="M122 212Q150 226 168 208" />
        <Hand x={174} y={204} r={76} pose="point" />
        <circle cx="110" cy="136" r="66" fill="#efb84c" {...line} strokeWidth={6} />
        <circle cx="110" cy="136" r="51" fill={mint} {...line} />
        <path d="M74 118Q82 98 100 94" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <Eye x={106} y={132} rx={10} ry={20} face={mint} />
        <Eye x={136} y={132} rx={10} ry={20} face={mint} />
        <path d="M90 108L112 112M130 112L150 104" {...line} />
        <Smile x={122} y={158} w={38} d={14} tilt={-6} />
        <path d="M34 90Q108 58 190 82Q196 92 184 96Q108 78 42 104Q28 102 34 90Z" fill="#7a4b2a" {...line} />
        <path d="M66 80Q62 34 92 30Q108 40 124 28Q158 28 158 74Q110 62 66 80Z" fill="#7a4b2a" {...line} />
        <path d="M65 78Q110 60 158 73L157 60Q110 48 65 66Z" fill={INK} />
      </g>
      <Title lines={["Shill", "or Chill"]} y={347} size={40} />
    </>
  );
}

function Tanu() {
  const face = "#fdf1d4";
  return (
    <>
      <rect width="300" height="400" fill="#2b6f9e" />
      <Rays x={150} y={160} fill="#3a83b3" />
      <path d="M0 250Q50 226 96 246T196 240T300 250V400H0Z" fill="#1d4f74" />
      {[[42, 216, 0.8], [262, 232, 0.7], [238, 86, 0.55]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 30C-30-6-24-38 0-38S30-6 0 30Z" fill={RED} {...line} />
          <circle cy="-10" r="10" fill={face} {...line} />
        </g>
      ))}
      <ellipse cx="150" cy="306" rx="96" ry="12" fill="#123650" />
      <g className="bob">
        <Limb d="M132 246Q112 268 116 290M168 246Q190 262 196 284" />
        <Shoe x={104} y={298} />
        <Shoe x={190} y={292} r={-14} />
        <Limb d="M108 190Q66 196 60 158" />
        <Hand x={58} y={142} r={-8} pose="wave" />
        <Limb d="M192 190Q234 206 234 176" />
        <path d="M228 186L238 122Q218 112 224 92L236 102L248 98L250 84Q266 100 252 120L244 188Z" fill="#c9d0cf" {...line} />
        <Hand x={235} y={172} r={4} pose="fist" flip={-1} />
        <rect x="102" y="88" width="96" height="166" rx="15" fill={INK} />
        <rect x="110" y="98" width="80" height="138" rx="7" fill={face} />
        <circle cx="150" cy="245" r="4.5" fill={face} />
        <Eye x={135} y={146} rx={10} ry={20} face={face} />
        <Eye x={165} y={146} rx={10} ry={20} face={face} />
        <Smile x={150} y={176} w={48} d={24} />
        <rect x="120" y="212" width="60" height="16" rx="8" fill="#3c8d5a" {...line} strokeWidth={3.5} />
        <path d="M92 98Q88 38 150 36Q212 38 208 98Z" fill="#f2bd3f" {...line} />
        <path d="M136 38Q134 62 136 84M164 38Q166 62 164 84" fill="none" {...line} strokeWidth={4} />
        <path d="M80 94Q150 78 220 94Q224 106 214 108Q150 94 86 108Q76 106 80 94Z" fill="#f2bd3f" {...line} />
      </g>
      <Title lines={["TanuJob"]} y={362} size={47} />
    </>
  );
}

function Laser() {
  const gun = "#4fb0a5";
  return (
    <>
      <rect width="300" height="400" fill="#2a2350" />
      <Rays x={76} y={190} fill="#382f69" n={18} />
      {[[30, 40], [120, 28], [196, 62], [270, 34], [226, 170], [150, 92]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 8}L${x + 2} ${y - 2}L${x + 8} ${y}L${x + 2} ${y + 2}L${x} ${y + 8}L${x - 2} ${y + 2}L${x - 8} ${y}L${x - 2} ${y - 2}Z`} fill="#f7e8c6" />
      ))}
      <ellipse cx="100" cy="306" rx="88" ry="11" fill="#171232" />
      {/* the beam bounces off a mirror into the blocks */}
      <path d="M176 172L276 118L214 254" fill="none" stroke={INK} strokeWidth="21" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M176 172L276 118L214 254" fill="none" stroke="#e8392f" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M176 172L276 118L214 254" fill="none" stroke="#ffd9a0" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M262 92L292 142" stroke={INK} strokeWidth="15" strokeLinecap="round" />
      <path d="M263 94L291 140" stroke="#bfe3e8" strokeWidth="6" strokeLinecap="round" />
      <g>
        <rect x="236" y="262" width="42" height="42" rx="5" fill="#efb84c" {...line} />
        <Eye x={250} y={279} rx={4} ry={8} face="#efb84c" cut={-1} />
        <Eye x={263} y={279} rx={4} ry={8} face="#efb84c" cut={-1} />
        <ellipse cx="256" cy="295" rx="5" ry="4" fill={INK} />
        <path d="M212 236L220 254L240 248L228 264L238 282L216 276L202 292L200 270L180 264L198 254Z" fill="#ffe08a" {...line} />
        <path d="M184 236L170 222M204 228L202 210" {...line} />
      </g>
      <g className="bob">
        <Limb d="M76 250Q62 270 58 290M94 250Q110 266 114 290" />
        <Shoe x={50} y={297} />
        <Shoe x={108} y={297} />
        <path d="M58 200L104 200L98 256Q82 264 66 254Z" fill={RED} {...line} />
        <Limb d="M64 216Q30 222 34 246Q38 256 56 250" />
        <Hand x={60} y={246} r={64} pose="fist" />
        <path d="M30 166Q26 118 84 118Q124 118 134 146L160 152V194L134 198Q120 220 78 218Q34 214 30 166Z" fill={gun} {...line} strokeWidth={6} />
        <rect x="156" y="142" width="14" height="62" rx="6" fill="#efb84c" {...line} />
        <circle cx="178" cy="173" r="11" fill="#e8392f" {...line} />
        <path d="M32 138Q14 128 18 108Q36 108 50 124Z" fill={RED} {...line} />
        <path d="M50 132Q64 124 80 126" fill="none" stroke="#c9efe6" strokeWidth="6" strokeLinecap="round" />
        <Eye x={88} y={158} rx={9} ry={18} face={gun} />
        <Eye x={114} y={158} rx={9} ry={18} face={gun} />
        <path d="M74 132L96 138M108 138L128 130" {...line} />
        <Smile x={100} y={186} w={44} d={17} tilt={-3} />
      </g>
      <Title lines={["Laser", "Blast"]} y={346} size={43} />
    </>
  );
}

function Ilch() {
  const cart = "#f2e3bd";
  return (
    <>
      <rect width="300" height="400" fill="#4d8b57" />
      <Rays x={150} y={170} fill="#5d9d62" />
      <ellipse cx="150" cy="306" rx="104" ry="12" fill="#2c5836" />
      <g className="bob">
        <Limb d="M126 252Q106 268 108 290M176 252Q190 268 196 288" />
        <Shoe x={98} y={298} />
        <Shoe x={190} y={296} r={-8} />
        {/* groceries */}
        <path d="M196 150L236 62Q250 48 258 62Q262 72 252 82L222 156Z" fill="#d99a4e" {...line} />
        <path d="M232 92L246 98M224 110L238 116" {...line} strokeWidth={4} />
        <path d="M94 150V84L108 62H142L156 84V150Z" fill="#fdf6e4" {...line} />
        <path d="M94 84H156M108 62L118 84M94 112H156" fill="none" {...line} strokeWidth={4} />
        <path d="M96 86H154V110H96Z" fill="#3a83b3" />
        <path d="M94 84H156M94 112H156" {...line} />
        <path d="M170 152L160 98Q176 88 190 98L188 152Z" fill="#e8772e" {...line} />
        <path d="M174 94Q160 76 168 62M176 94Q178 74 176 56M180 94Q190 78 192 64" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M174 94Q160 76 168 62M176 94Q178 74 176 56M180 94Q190 78 192 64" fill="none" stroke="#7cc05c" strokeWidth="5" strokeLinecap="round" />
        <Limb d="M84 196Q46 206 44 172" />
        <Hand x={43} y={157} r={-10} pose="wave" />
        <Limb d="M222 192Q256 206 262 224" />
        <Hand x={262} y={234} r={170} pose="fist" />
        <path d="M66 142H240L216 254H92Z" fill={cart} {...line} strokeWidth={6} />
        <path d="M58 132H248V150H58Z" fill={RED} {...line} />
        <path d="M74 176H232M84 232H222M96 150L108 254M210 150L200 254" stroke="#cdb27a" strokeWidth="4" />
        <path d="M66 142H240L216 254H92Z" fill="none" {...line} strokeWidth={6} />
        <Eye x={138} y={184} rx={10} ry={20} face={cart} />
        <Eye x={168} y={184} rx={10} ry={20} face={cart} />
        <Smile x={153} y={214} w={50} d={24} />
        {/* barcode tag */}
        <path d="M232 152L246 170" {...line} strokeWidth={4} />
        <g transform="rotate(12 254 190)">
          <rect x="234" y="170" width="44" height="36" rx="4" fill="#fdf6e4" {...line} strokeWidth={4} />
          <path d="M242 178V198M248 178V198M260 178V198M270 178V198" stroke={INK} strokeWidth="3" />
          <path d="M254 178V198M265 178V198" stroke={INK} strokeWidth="5" />
        </g>
      </g>
      <Title lines={["Илч"]} y={366} size={56} />
    </>
  );
}

const ART = { shill: Shill, tanu: Tanu, laser: Laser, ilch: Ilch };

export default function Poster({ id }) {
  const Drawing = ART[id];
  return (
    <svg className="poster" viewBox="0 0 300 400" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
