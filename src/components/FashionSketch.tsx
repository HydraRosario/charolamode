import type { DressPiece } from "@/data/collections";

export function FashionSketch({ piece }: { piece: DressPiece }) {
  const skirt = {
    column: "M145 227 Q135 272 137 321 L126 494 Q177 506 233 493 L215 320 Q216 270 202 227 Z",
    volume: "M145 227 Q126 261 105 309 Q75 384 65 478 Q131 515 187 500 Q253 516 295 478 Q265 368 238 306 Q216 252 202 227 Z",
    drape: "M145 227 Q127 266 130 312 L102 488 Q152 505 187 496 Q236 508 260 480 Q224 383 213 304 Q211 256 202 227 Z",
    tailored: "M145 227 Q132 269 132 319 L113 490 Q170 501 235 492 L217 317 Q216 259 202 227 Z",
  }[piece.sketch];
  const bodice = piece.sketch === "tailored"
    ? "M145 145 L123 151 L134 192 L145 227 Q172 236 202 227 L214 187 L225 151 L202 145 L178 166 Z"
    : piece.sketch === "drape"
      ? "M145 147 Q161 158 202 145 L210 177 Q200 202 202 227 Q174 237 145 227 L136 188 Z"
      : "M145 148 Q160 159 174 170 Q187 155 202 148 L211 181 Q202 204 202 227 Q176 236 145 227 L137 183 Z";
  return (
    <svg viewBox="0 0 360 560" role="img" aria-label={`Figurín conceptual de ${piece.name}`} className="fashion-sketch">
      <g fill="none" stroke="#b8a897" strokeWidth=".8" strokeDasharray="3 5">
        <path d="M180 22 V530 M46 147 H310 M46 227 H310 M46 494 H310" />
      </g>
      <g stroke="#51443c" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path fill="#eadac9" d="M158 55 Q153 30 174 24 Q197 22 199 48 L195 76 Q187 93 176 92 Q160 81 158 55 Z" />
        <path fill="#51443c" d="M157 53 Q150 24 174 20 Q200 17 201 49 Q189 36 178 34 Q170 49 157 53 Z" />
        <path fill="#eadac9" d="M165 85 L162 115 Q149 130 136 139 L126 155 L112 210 L95 266 L100 275 L119 237 L141 188 L145 227 L202 227 L207 187 L225 227 L246 269 L252 267 L236 205 L222 151 Q213 136 191 115 L188 85 Q178 98 165 85 Z" />
        <path fill="#eadac9" d="M150 469 L151 516 L140 534 Q151 539 160 530 L171 486 M194 484 L199 518 L211 535 Q220 537 218 530 L210 509 L210 470" />
        <path d={skirt} fill={piece.color} />
        <path d={bodice} fill={piece.color} />
        <g fill="none" stroke="#544238" strokeOpacity=".65" strokeWidth="1.1">
          {piece.sketch === "volume"
            ? <path d="M151 236 Q108 340 92 479 M163 237 Q137 373 133 495 M183 237 Q199 382 204 500 M195 236 Q244 354 270 485" />
            : piece.sketch === "drape"
              ? <path d="M142 172 Q172 186 201 151 M140 190 Q173 202 204 168 M148 214 Q169 199 202 188 M153 237 Q130 350 115 483 M192 235 Q205 361 242 482" />
              : <path d="M151 232 Q146 360 139 493 M173 235 V500 M194 233 Q205 355 222 491 M147 185 Q174 199 202 184" />}
          <path d="M146 226 Q174 234 202 226 M159 54 Q162 61 166 62" />
        </g>
      </g>
      <g fill="#79685a" fontSize="8" fontFamily="sans-serif" letterSpacing="1">
        <text x="16" y="143">HOMBRO</text><text x="16" y="223">CINTURA</text><text x="16" y="508">BAJO</text>
      </g>
    </svg>
  );
}
