import { memo } from 'react';

// Fixed coordinates keep the stars still when the desktop clock updates.
const stars = Array.from({ length: 112 }, (_, i) => (
  <circle key={i} cx={(i * 719) % 1200} cy={(i * i * 37 + i * 31) % 518}
    r={i % 7 ? .85 : 1.7} opacity={.25 + (i % 5) / 8}/>
));

export default memo(function StorySky() {
  return <>
    <svg className="qs-stars" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMin slice" fill="#ffe5ce">
      {stars}
      <g className="qs-twinkle">
        {[ [115,185],[248,90],[965,215],[1050,110],[350,225],[752,89] ].map(([x,y]) =>
          <path key={x} transform={`translate(${x} ${y})`} d="M0 -7 Q1 -1 5 0 Q1 1 0 7 Q-1 1 -5 0 Q-1 -1 0 -7"/>)}
      </g>
    </svg>
    <svg className="qs-lake" viewBox="0 0 1200 300" preserveAspectRatio="none">
      <defs>
        <linearGradient id="qs-water" x2="0" y2="1">
          <stop stopColor="#995669"/><stop offset="1" stopColor="#211933"/>
        </linearGradient>
      </defs>
      <path fill="#673952" d="M0 45 Q80 36 178 115 T370 160 Q400 144 494 195 H690 Q833 126 884 147 T1020 90 L1200 60 V210 H0Z"/>
      <path fill="#402741" d="M0 88 Q60 69 162 128 T309 165 L442 198 H760 Q849 188 970 137 T1200 56 V203 H0Z"/>
      <path fill="url(#qs-water)" d="M0 194H1200V300H0Z"/>
      <g className="qs-ripples" stroke="#ffc7ae" strokeLinecap="round">
        {Array.from({length:32},(_,i) => {
          const x = 600 + Math.sin(i*24)*(25+i*3);
          return <path key={i} opacity={.7-i/50} d={`M${x-34} ${195+i*2.7}h${12+i*17%70}`}/>;
        })}
      </g>
      <path fill="#281b35" d="M0 120 Q74 165 161 167 T390 209 L0 226ZM1200 100 Q1158 148 1055 160 T855 206 L1200 222Z"/>
      <path fill="#171426" d="M0 169 Q92 174 143 210 T351 256 L196 268 Q360 259 540 300 H0ZM1200 154 Q1154 204 1080 214 T897 252 L1030 260 L742 300 H1200Z"/>
    </svg>
  </>;
});
