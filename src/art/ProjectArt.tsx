import { memo, useId, type ReactNode } from 'react'

// Small instrument and field sketches for the project shelf. Coordinates use a 400 × 210 grid.
const ink = '#174a40',
  mist = '#bde1cd',
  teal = '#439d82',
  jade = '#8ccdac',
  orange = '#ed7840',
  amber = '#ffbf6f',
  blue = '#839ddd',
  lilac = '#ced8f9',
  white = '#fffef5'
const repeat = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>)
const dot = (cx: number, cy: number, r = 4, fill = orange) => <circle {...{ cx, cy, r, fill }} />
const rect = (x: number, y: number, width: number, height: number, fill = white, rx = 4) => (
  <rect {...{ x, y, width, height, fill, rx }} />
)
const path = (d: string, fill = 'none', stroke = ink, strokeWidth = 2) => (
  <path {...{ d, fill, stroke, strokeWidth }} />
)
const plot = (fn: (x: number) => [number, number], n = 60, color = teal, weight = 3) => (
  <polyline
    points={Array.from({ length: n + 1 }, (_, i) => fn(i / n).join(',')).join(' ')}
    stroke={color}
    strokeWidth={weight}
  />
)
const shadow = (cx = 200, cy = 177, rx = 104) => (
  <ellipse {...{ cx, cy, rx }} ry="9" stroke="none" fill="#649f84" opacity=".17" />
)
const grid = (x: number, y: number, n: number, m: number, dx: number, dy = dx) => (
  <g transform={'translate(' + x + ' ' + y + ')'} strokeWidth=".85" stroke="#9dc6b8">
    {repeat(n + 1, (i) => (
      <path d={'M' + i * dx + ' 0v' + m * dy} />
    ))}
    {repeat(m + 1, (i) => (
      <path d={'M0 ' + i * dy + 'h' + n * dx} />
    ))}
  </g>
)
const spokes = (x: number, y: number, r: number, n = 12) => (
  <g transform={'translate(' + x + ' ' + y + ')'} strokeWidth="1" stroke="#84ac9e">
    {repeat(n, (i) => (
      <path transform={'rotate(' + (360 * i) / n + ')'} d={'M0 0v-' + r} />
    ))}
  </g>
)
const bicycle = (
  <g>
    {[120, 279].map((x) => (
      <g key={x}>
        {dot(x, 128, 46, white)}
        {spokes(x, 128, 45, 16)}
        <circle cx={x} cy="128" r="46" strokeWidth="5" />
        {dot(x, 128, 5, amber)}
      </g>
    ))}
    {path('M120 128L167 69L245 66L191 129Z M167 69L191 129M239 49L279 128', 'none', ink, 8)}
    {path('M120 128L167 69L245 66L191 129Z M167 69L191 129M239 49L279 128', 'none', orange, 4.5)}
    {path('M171 79L153 39M149 40H177 M246 63L236 34H260Q277 34 272 48Q269 54 260 53', 'none', ink, 5)}
    {path('M136 36Q130 31 146 31L174 34Q183 38 174 42L143 43Z', teal)}
    {dot(190, 128, 12, mist)}
    {path('M203 109L178 147M172 147H187M197 109H211', 'none', ink, 3)}
    {path('M200 87L190 97L177 79L187 75Z', blue)}
    {path('M87 68L123 68L142 98M99 69L120 128', 'none', ink, 3)}
  </g>
)
const dial = (x: number, y: number, r: number, rotation: number) => (
  <g transform={'translate(' + x + ' ' + y + ')'}>
    {dot(0, 0, r, white)}
    <circle r={r - 6} stroke="#d8e5d9" strokeWidth="2" />
    {repeat(11, (i) => (
      <path
        transform={'rotate(' + (i * 24 - 120) + ')'}
        d={'M0 ' + (-r + 6) + 'v' + (i % 5 ? 4 : 9)}
        strokeWidth={i % 5 ? 1.4 : 2.4}
      />
    ))}
    <g transform={'rotate(' + rotation + ')'}>
      {path('M-3 5L0 ' + (-r + 11) + 'L3 5Z', orange, orange)}
      {dot(0, 0, 4, ink)}
    </g>
  </g>
)
const frame = (x: number, y: number, w: number, h: number, face = white) => (
  <>
    {rect(x + 5, y + 5, w, h, jade, 12)}
    {rect(x, y, w, h, face, 12)}
  </>
)
function scene(id: string): ReactNode {
  switch (id) {
    case 'numbers':
      return (
        <>
          {shadow()}
          {path('M24 138L82 71L124 120L164 70L193 103L261 42L370 143', 'none', '#8fc2ac', 1.6)}
          {path('M229 71L261 42L293 73L273 64L262 71L250 63Z', white, '#8fc2ac', 1.3)}
          {path('M160 40V34Q160 14 183 14Q206 14 206 34V40', 'none', ink, 6)}
          {rect(112, 37, 141, 134, teal, 26)}
          {rect(120, 36, 119, 137, jade, 23)}
          {rect(103, 98, 32, 62, teal, 8)}
          {path('M120 64Q120 30 159 30H201Q241 30 241 64V78Q213 92 180 92Q144 92 120 78Z', mist)}
          {path('M154 53L178 43L202 53L178 64Z', white)}
          {path('M165 54L177 49L191 54', 'none', teal, 2)}
          {rect(136, 104, 89, 55, white, 11)}
          {path('M139 120H222M201 120V129')}
          {[138, 210].map((x) => (
            <g key={x}>
              {rect(x, 72, 13, 36, amber, 3)}
              {rect(x - 2, 85, 17, 11, ink, 2)}
              {path('M' + (x + 3) + ' 90h7', 'none', white)}
            </g>
          ))}
          {rect(270, 77, 27, 20, blue, 3)}
          {path(
            'M271 97H296Q306 102 306 113V162Q306 172 296 172H271Q261 172 261 162V113Q261 102 271 97Z',
            white,
          )}
          {path('M262 126Q273 121 284 125T305 124V162Q305 171 295 171H272Q262 171 262 162Z', lilac)}
          {repeat(5, (i) => path('M264 ' + (112 + i * 11) + 'h' + (i % 2 ? 5 : 10)))}
          {path('M270 81H252V92L262 97', 'none', ink, 3)}
          {rect(72, 140, 47, 29, orange, 8)}
          {path('M87 145V163M78 154H96', 'none', white, 4)}
        </>
      )
    case 'algebra':
      return (
        <>
          {shadow(200, 179, 141)}
          <path d="M38 149Q23 53 105 33T245 23Q346 3 363 102" strokeDasharray="3 7" stroke="#6da68f" />
          {bicycle}
          <g transform="rotate(-14 322 58)">
            {path('M305 42L317 27H345V67H317Z', amber)}
            {dot(315, 44, 2, white)}
            {path('M326 38H337M326 45H337M326 52H332')}
          </g>
        </>
      )
    case 'geometry':
      return (
        <>
          {shadow(207, 178, 150)}
          {dot(218, 53, 24, amber)}
          {path(
            'M42 175H355M245 175L293 40L339 175M269 108H314M259 136H324M250 162H334M292 39V16',
            'none',
            ink,
            3,
          )}
          {path(
            'M262 129L310 111L281 83L303 72L289 53M324 137L256 161L331 174M267 107L320 134M270 104L303 73',
            'none',
            teal,
            2.6,
          )}
          {rect(268, 68, 50, 12, white, 2)}
          {rect(274, 51, 38, 17, jade, 2)}
          {path('M266 51L293 31L320 51Z', orange)}
          {path('M293 15L321 22L293 29Z', orange)}
          <path
            d="M92 124L292 124V31Z"
            fill="#9db0ea"
            fillOpacity=".16"
            stroke={blue}
            strokeDasharray="5 5"
          />
          {path('M143 124A51 51 0 0 0 138 102', 'none', orange, 4)}
          {path('M277 124V110H292')}
          {path('M65 175L91 130L116 175M91 131V175', 'none', ink, 4)}
          {rect(76, 124, 30, 10, jade)}
          <g transform="rotate(-25 90 121)">
            {rect(61, 113, 54, 15, amber, 2)}
            {rect(107, 109, 12, 23, orange, 2)}
            {rect(56, 115, 9, 11, ink, 2)}
          </g>
          {dot(92, 124, 5, white)}
        </>
      )
    case 'functions':
      return (
        <>
          {shadow(199, 181, 116)}
          {path('M174 147L167 176H233L225 149Z', jade)}
          {rect(143, 173, 112, 9, teal, 4)}
          {frame(80, 27, 234, 123)}
          {grid(103, 42, 10, 5, 18)}
          {path('M103 42V132H283')}
          {plot((t) => [103 + 180 * t, 126 - 71 * t], 24, blue, 3)}
          {plot((t) => [103 + 180 * t, 126 - 19 * (Math.pow(5.6, t) - 1)], 56, teal, 3)}
          {repeat(6, (i) => dot(103 + 36 * i, 126 - 19 * (Math.pow(5.6, i / 5) - 1), 3.7, orange))}
          {rect(248, 98, 94, 41, ink, 8)}
          {repeat(3, (i) => (
            <g transform={'translate(' + (257 + i * 25) + ' 105)'}>
              {rect(0, 0, 24, 27, white, 3)}
              {path('M0 14H24', 'none', mist)}
              <text
                x="12"
                y="20"
                textAnchor="middle"
                stroke="none"
                fill={ink}
                fontSize="17"
                fontWeight="700"
              >
                {[2, 0, 0][i]}
              </text>
            </g>
          ))}
        </>
      )
    case 'derivatives':
      return (
        <>
          {shadow(200, 177, 127)}
          {path('M46 114L195 55L352 115L201 179Z', mist)}
          {path('M46 114L195 55V26L46 85Z', lilac)}
          {path('M46 85L195 26L208 31L57 90Z', white)}
          {path('M57 90L208 31V60L57 119Z', blue)}
          {repeat(5, (i) =>
            path('M' + (70 + i * 29) + ' ' + (86 - i * 11.4) + 'v28', 'none', lilac, 1.4),
          )}
          {path('M58 104L208 45', 'none', lilac, 1.6)}
          <path d="M90 112L210 68L313 109L194 155Z" stroke={teal} strokeDasharray="4 5" />
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              transform={
                ['matrix(1 .4 0 1 201 57)', 'matrix(1 .42 0 1 53 116)', 'matrix(-1 .42 0 1 351 116)'][i]
              }
            >
              {rect(0, -15, 150, 6, amber, 1)}
              {rect(0, -24, 150, 6, white, 1)}
              {repeat(6, (j) => path('M' + (j * 30 - 3) + ' 0v-28l3 -4l3 4v28Z', orange))}
            </g>
          ))}
          {path('M67 140L180 186M66 135L63 144M182 181L178 190', 'none', ink, 1.5)}
        </>
      )
    case 'integrals':
      return (
        <>
          {shadow(205, 180, 120)}
          {path('M133 51H271V158C271 189 133 189 133 158Z', white)}
          {path('M133 105H271V158C271 189 133 189 133 158Z', lilac)}
          <ellipse cx="202" cy="105" rx="69" ry="19" fill={blue} />
          <ellipse cx="202" cy="51" rx="69" ry="18" fill={mist} />
          <path d="M153 82V152M161 86V156" stroke={white} strokeWidth="4" />
          {repeat(6, (i) => path('M270 ' + (73 + i * 14) + 'h-' + (i % 2 ? 14 : 25)))}
          {path('M58 81V32H194V64', 'none', ink, 17)}
          {path('M58 81V32H194V64', 'none', jade, 12)}
          {rect(48, 73, 20, 9, teal, 1)}
          {path('M194 72Q179 91 194 94Q209 91 194 72Z', blue)}
          {path('M270 143H326V162', 'none', ink, 16)}
          {path('M270 143H326V162', 'none', jade, 11)}
          {path('M296 141V122', 'none', ink, 4)}
          {rect(279, 116, 34, 8, orange, 3)}
          {dot(296, 143, 8, amber)}
        </>
      )
    case 'linear':
      return (
        <>
          {shadow(190, 175, 128)}
          <g transform="matrix(1 -.22 .35 .93 217 52)">
            {path('M0 0H108V108H0Z', white)}
            {grid(0, 0, 6, 6, 18)}
            {path('M0 108L36 36L90 54Z', lilac, blue, 2.3)}
            {dot(36, 36)}
            {dot(90, 54)}
          </g>
          {rect(77, 61, 39, 18, orange)}
          {path('M152 72L164 48H215L227 72Z', teal)}
          {frame(60, 73, 188, 93, mist)}
          {rect(65, 97, 41, 64, teal, 7)}
          {rect(210, 81, 26, 11, white, 2)}
          {dot(159, 121, 47, white)}
          {dot(159, 121, 40, ink)}
          {dot(159, 121, 31, blue)}
          {dot(159, 121, 18, teal)}
          {dot(145, 109, 10, white)}
          {dot(174, 135, 4, white)}
          {path('M76 108V149M84 108V149M92 108V149', 'none', mist)}
          {dot(123, 89, 4, orange)}
        </>
      )
    case 'probability':
      return (
        <>
          {shadow(200, 176, 132)}
          {rect(141, 58, 112, 93, jade, 11)}
          {rect(153, 80, 88, 71, white, 5)}
          {rect(55, 137, 290, 33, teal, 17)}
          {repeat(11, (i) => dot(71 + 25.6 * i, 153, 8, white))}
          {[74, 175, 273].map((x, i) => (
            <g key={x}>
              {rect(x, 90, 53, 47, i === 1 ? amber : mist, 2)}
              {rect(x + 19, 90, 14, 18, white, 1)}
              {path('M' + (x + 7) + ' 126h13M' + (x + 7) + ' 121h7')}
            </g>
          ))}
          {rect(122, 47, 149, 32, teal, 6)}
          {rect(134, 52, 94, 21, white, 3)}
          {repeat(9, (i) => path('M' + (142 + i * 10) + ' 57v11', 'none', ink, (i % 2) + 1))}
          {dot(250, 62, 8, orange)}
          {path('M178 47V36Q178 17 196 17Q214 17 214 36V47Z', orange)}
          {path('M167 22L160 16 M155 36H164 M226 22L233 16 M230 36H239', 'none', orange, 3)}
          <path d="M140 112H261" stroke={orange} strokeWidth="3" strokeDasharray="6 6" />
        </>
      )
    case 'logic':
      return (
        <>
          {shadow(210, 176, 127)}
          {frame(193, 31, 127, 131, teal)}
          {rect(208, 47, 96, 35, ink, 5)}
          {path('M244 62L253 71L269 55', 'none', mist, 5)}
          {repeat(9, (i) =>
            rect(221 + (i % 3) * 26, 96 + Math.floor(i / 3) * 18, 18, 11, i === 8 ? amber : white, 3),
          )}
          {path('M173 62Q194 72 174 86M163 67Q174 72 164 81', 'none', teal, 3)}
          <g transform="rotate(-12 139 122)">
            {rect(66, 81, 139, 88, lilac, 8)}
            {rect(63, 78, 139, 88, white, 8)}
            {path('M64 96H201V111H64Z', blue)}
            {dot(92, 127, 9, amber)}
            {path('M75 151Q90 121 109 151Z', jade)}
            {path('M123 126H184M123 136H167M123 146H174', 'none', ink, 3)}
            {rect(122, 83, 20, 6, mist, 3)}
          </g>
        </>
      )
    case 'graphs':
      return (
        <>
          {shadow(200, 172, 129)}
          {path('M46 57L144 33L246 61L344 29L356 150L254 181L148 153L46 179Z', white)}
          {path('M144 33L246 61L254 181L148 153Z', mist)}
          {path(
            'M69 122L130 65L181 120L230 95L288 138L336 85M62 81L87 106M211 52L195 90L155 126M261 167L298 111L342 97',
            'none',
            '#a4c6b2',
            5,
          )}
          <path
            d="M84 144L113 72L212 127L303 59M84 144L212 127M113 72L303 59"
            stroke={ink}
            strokeDasharray="3 6"
          />
          {path('M84 144L113 72L212 127L303 59', 'none', orange, 5)}
          {dot(84, 144, 8, teal)}
          {dot(113, 72, 8, white)}
          {dot(212, 127, 8, white)}
          {path('M303 60Q265 17 303 13Q341 17 303 60Z', orange)}
          {dot(303, 31, 7, white)}
          {rect(123, 109, 57, 34, blue, 3)}
          {path('M180 116H198L211 130V143H180Z', white)}
          {path('M185 122H195L201 130H185Z', jade)}
          {dot(137, 145, 8, ink)}
          {dot(137, 145, 3, white)}
          {dot(193, 145, 8, ink)}
          {dot(193, 145, 3, white)}
        </>
      )
    case 'algorithms':
      return (
        <>
          {shadow(200, 173, 133)}
          {repeat(10, (i) =>
            rect(49 + 30 * i, 101 - i * 6, 25, 46 + i * 6, i === 5 ? amber : i < 5 ? mist : lilac, 3),
          )}
          {path('M48 158H344')}
          <path d="M77 40V55H302V40M190 55V70" strokeDasharray="5 5" />
          {path('M255 137L305 177', 'none', ink, 21)}
          {path('M255 137L305 177', 'none', teal, 15)}
          {dot(213, 96, 59, white)}
          <circle cx="213" cy="96" r="52" strokeWidth="3" stroke={teal} fill={white} />
          {rect(190, 69, 46, 72, amber, 3)}
          {path('M202 101L211 111L227 91', 'none', ink, 4)}
          {path('M174 88L181 95L174 102M252 88L245 95L252 102', 'none', blue, 3)}
          {path('M267 151L278 138', 'none', ink, 2)}
        </>
      )
    case 'numerical':
      return (
        <>
          {grid(66, 35, 12, 6, 22)}
          {path('M58 123H350M88 181V22M81 31L88 21L95 31M340 116L350 123L340 130')}
          {plot((t) => [83 + t * 236, 161 - 131 * t * t], 64, teal, 4)}
          {path('M174 156L319 30', 'none', orange, 3)}
          <path d="M319 30V123M212 123V165M245 94V123M184 135V123" stroke={ink} strokeDasharray="3 5" />
          {dot(319, 30, 6, amber)}
          {dot(210, 123, 7, white)}
          {path('M186 107H175V139H186M244 107H255V139H244', 'none', blue, 4)}
          {path(
            'M150 177H208M196 170L208 177L196 184M274 177H216M228 170L216 177L228 184',
            'none',
            orange,
            2.5,
          )}
        </>
      )
    case 'data':
      return (
        <>
          {shadow(202, 180, 115)}
          {frame(93, 29, 190, 145, jade)}
          {rect(103, 39, 170, 125, white)}
          {rect(149, 21, 77, 26, amber, 9)}
          {rect(173, 18, 29, 11, teal, 6)}
          {grid(121, 60, 7, 4, 19)}
          {path('M121 55V136H259')}
          {path('M126 124L253 62', 'none', blue, 3)}
          {repeat(9, (i) =>
            dot(
              131 + i * 14,
              122 - i * 7 + [2, -6, 13, -3, 8, -11, 2, 15, -2][i],
              4.4,
              i < 7 ? teal : orange,
            ),
          )}
          <g transform="rotate(21 303 112)">
            {rect(297, 58, 17, 98, amber, 1)}
            {rect(297, 47, 17, 15, orange, 3)}
            {path('M297 156H314L305 178Z', white)}
            {path('M301 168L305 178L309 168Z', ink)}
            {path('M304 62V154')}
          </g>
        </>
      )
    case 'complex':
      return (
        <>
          {shadow(196, 171, 112)}
          {[141, 260].map((cx, i) => (
            <g key={cx} transform={'translate(' + cx + ' ' + (i ? 89 : 119) + ')'}>
              {repeat(12, (j) => (
                <g transform={'rotate(' + (30 * j + (i ? 0 : 15)) + ')'}>
                  {path('M-10 -46L-7 -62H7L10 -46Z', i ? amber : jade)}
                </g>
              ))}
              {dot(0, 0, 50, i ? amber : jade)}
              {dot(0, 0, 39, white)}
              {spokes(0, 0, 39, 8)}
              {path('M-32 0H32M0 32V-32', 'none', ink, 1.2)}
              <g transform={'rotate(' + (i ? -18 : 52) + ')'}>
                {path('M0 0V-32M-6 -25L0 -32L6 -25', 'none', i ? teal : orange, 4)}
              </g>
              {dot(0, 0, 6, ink)}
            </g>
          ))}
          {path(
            'M76 88Q89 51 125 46M115 40L125 46L117 54M282 157Q312 148 325 114M316 119L325 114L328 124',
            'none',
            blue,
            3,
          )}
        </>
      )
    case 'fields': {
      const project = (i: number, j: number) => [200 + 17 * (i - j), 43 + 8 * (i + j)] as [number, number]
      return (
        <>
          {shadow(200, 171, 92)}
          {path('M64 107L200 171L336 107V119L200 183L64 119Z', jade)}
          {repeat(8, (i) =>
            repeat(8, (j) => {
              const u = Math.abs(i - 3.5) - Math.abs(j - 3.5)
              const colors = [blue, lilac, '#addfe1', mist, '#f6d59e', amber, orange]
              return (
                <polygon
                  points={[
                    [i, j],
                    [i + 1, j],
                    [i + 1, j + 1],
                    [i, j + 1],
                  ]
                    .map(([a, b]) => project(a, b).join(','))
                    .join(' ')}
                  fill={colors[u + 3]}
                  strokeWidth="1"
                />
              )
            }),
          )}
          <g transform="translate(215 106) rotate(33)">
            {path('M0 0V-26', 'none', ink, 4)}
            {rect(-7, -85, 14, 62, white, 6)}
            {rect(-13, -91, 26, 31, teal, 6)}
            {path('M-7 -82H7M-7 -76H7M-7 -70H7', 'none', mist, 2)}
          </g>
          {dot(215, 106, 4, white)}
          {repeat(7, (i) =>
            rect(68 + i * 11, 163, 11, 8, [blue, lilac, '#addfe1', mist, '#f6d59e', amber, orange][i], 0),
          )}
        </>
      )
    }
    case 'dynamics':
      return (
        <>
          {shadow(193, 178, 109)}
          {path('M79 68H189L183 161Q183 173 171 173H107Q95 173 95 161V82Z', white)}
          {path(
            'M95 108Q111 103 133 108Q156 112 187 105L183 161Q183 173 171 173H107Q95 173 95 161Z',
            lilac,
          )}
          {repeat(6, (i) => path('M97 ' + (90 + i * 12) + 'h' + (i % 2 ? 12 : 19)))}
          {repeat(3, (i) => (
            <g transform={'translate(' + (112 + 22 * i) + ' ' + (i === 1 ? 0 : 5) + ')'}>
              {path('M0 52C-18 39 16 33 0 19', 'none', orange, 3)}
            </g>
          ))}
          <g transform="rotate(11 146 153)">
            {rect(138, 29, 16, 124, white, 8)}
            {dot(146, 153, 14, orange)}
            {path('M146 154V78', 'none', orange, 7)}
            {repeat(6, (i) => path('M149 ' + (44 + i * 14) + 'h4'))}
          </g>
          {grid(219, 57, 5, 5, 20)}
          {path('M219 44V157H333')}
          {plot((t) => [219 + 108 * t, 141 - 90 * Math.exp(-3.8 * t)], 42, teal, 4)}
          <path d="M219 141H334" strokeDasharray="6 6" />
          {dot(219, 51, 5, amber)}
          {dot(327, 139, 5, orange)}
        </>
      )
    case 'signals':
      return (
        <>
          {shadow(200, 179, 132)}
          {path('M125 52V35Q125 22 140 22H244Q259 22 259 35V52', 'none', ink, 8)}
          {frame(65, 41, 263, 126, mist)}
          {rect(80, 54, 175, 97, ink, 9)}
          <g opacity=".25">{grid(87, 62, 10, 5, 16)}</g>
          {plot(
            (t) => [88 + 158 * t, 102 - 19 * Math.cos(4 * Math.PI * t) - 12 * Math.cos(18 * Math.PI * t)],
            150,
            amber,
            2.8,
          )}
          {plot((t) => [88 + 158 * t, 102 - 19 * Math.cos(4 * Math.PI * t)], 62, mist, 1.7)}
          {dial(291, 82, 25, 38)}
          {dot(280, 121, 8, orange)}
          {dot(303, 121, 8, white)}
          {repeat(5, (i) => path('M' + (272 + i * 10) + ' 139v9', 'none', ink, 3))}
          {path('M84 169V178H109V169M285 169V178H310V169', ink)}
        </>
      )
    case 'control':
      return (
        <>
          {shadow(200, 174, 126)}
          {frame(80, 49, 233, 108, lilac)}
          {dial(141, 101, 42, -60)}
          {dial(253, 101, 42, 42)}
          {repeat(3, (i) => dot(197, 83 + i * 19, 4.5, [orange, amber, teal][i]))}
          {path(
            'M90 71H64Q48 71 48 87V158Q48 181 71 181H331Q349 181 349 162V86Q349 71 333 71H314',
            'none',
            ink,
            3,
          )}
          {path('M205 174L194 181L205 188Z', ink)}
          {path('M142 49V26H254V49', 'none', teal, 4)}
          {path('M193 19L205 26L193 33Z', orange)}
          {rect(73, 64, 11, 15, amber, 2)}
          {rect(312, 64, 11, 15, amber, 2)}
        </>
      )
    case 'optimization':
      return (
        <>
          {grid(72, 35, 12, 7, 21)}
          <g transform="rotate(-18 191 104)">
            {[106, 82, 59, 37, 17].map((r, i) => (
              <ellipse
                key={r}
                cx="191"
                cy="104"
                rx={r}
                ry={r * 0.62}
                fill={['#ecf5e9', mist, jade, teal, white][i]}
                stroke={ink}
                strokeWidth="1.4"
              />
            ))}
          </g>
          <path d="M150 177L264 32H315V177Z" fill={blue} fillOpacity=".24" stroke="none" />
          {path('M150 177L264 32', 'none', orange, 3.8)}
          <path d="M191 104L209 99" strokeDasharray="3 4" />
          {dot(191, 104, 4, ink)}
          {dot(209, 102, 7, amber)}
          {path('M304 121L268 107L227 105M237 99L227 105L236 112', 'none', ink, 3)}
          {dot(304, 121, 5, white)}
          {dot(268, 107, 5, white)}
        </>
      )
    case 'stochastic':
      return (
        <>
          {shadow(200, 171, 147)}
          {[0, 1].map((i) => (
            <g key={i} transform={'translate(' + (i * 181 - 8) + ' 47) scale(.56)'}>
              {rect(68, 160, 222, 12, ink)}
              {bicycle}
              {rect(45, 97, 29, 103, i ? blue : teal, 4)}
              {rect(36, 81, 47, 42, white, 5)}
              {dot(60, 102, 11, i ? blue : teal)}
              {rect(33, 195, 54, 10, ink, 2)}
            </g>
          ))}
          {path('M115 59C155 15 244 15 285 59M283 44L285 59L269 58', 'none', teal, 4)}
          {path('M285 150Q211 215 115 150M130 149L115 150L117 165', 'none', blue, 4)}
          {dot(201, 26, 5, amber)}
          {dot(202, 182, 5, amber)}
        </>
      )
  }
}

const ProjectArt = memo(function ProjectArt({ id }: { id: string }) {
  const pattern = 'graph-' + useId()
  return (
    <svg
      className="project-art"
      data-scene={id}
      viewBox="0 0 400 210"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <pattern id={pattern} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1.05" fill={ink} opacity=".14" />
        </pattern>
      </defs>
      <rect x="18" y="12" width="364" height="186" rx="68" fill={'url(#' + pattern + ')'} />
      <g stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {scene(id)}
      </g>
    </svg>
  )
})
export default ProjectArt
