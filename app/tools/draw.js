CC.Draw = (() => {
  const A = {}, D = CC.D;
  const guard = (x, y) => `M${x} ${y}L${x + 6} ${y + 24}Q${x + 9} ${y + 32} ${x + 18} ${y + 32}L${x + 46} ${y + 31}L${x + 46} ${y + 25}L${x + 20} ${y + 26}Q${x + 14} ${y + 26} ${x + 12} ${y + 20}L${x + 8} ${y}Z`;
  const trig = (x, y) => `M${x} ${y}Q${x - 5} ${y + 11} ${x + 2} ${y + 20}L${x + 7} ${y + 20}Q${x + 2} ${y + 10} ${x + 9} ${y}Z`;
  const bars = (x, y, n, gap, w, h, sk = 0) => Array.from({ length: n }, (_, k) => `M${x + k * gap} ${y}h${w}l${sk} ${h}h${-w}Z`).join('');
  const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const W = {
    wren: [
      ['m', guard(182, 92)], ['l', trig(214, 92)],
      ['g', 'M236 88L296 86L302 102L318 160Q320 168 312 169L270 172Q262 172 260 165L242 110Z'],
      ['d', bars(262, 112, 4, 0.01, 34, 3) + 'M258 118l38 -2 1 4 -38 2ZM262 130l38 -2 1 4 -38 2ZM266 142l38 -2 1 4 -38 2Z'],
      ['l', 'M70 58h14v16h-14Z'],
      ['m', 'M92 78L300 78L312 84L308 92L284 97L190 99L184 94L104 94Q92 94 92 84Z'],
      ['s', 'M78 50Q78 42 86 42L288 42Q298 42 300 50L304 80L84 82Q78 82 78 76Z'],
      ['d', 'M160 46H214L211 60H160Z' + bars(258, 48, 5, 8, 3.5, 28, 2)],
      ['m', 'M86 35h14l4 8H84ZM276 33h16v10h-20Z']
    ],
    maul: [
      ['m', guard(194, 96)], ['l', trig(224, 96)],
      ['g', 'M246 92L312 90L320 108L334 164Q336 173 327 174L280 177Q272 177 270 169Z'],
      ['d', 'M264 118l44 -3 2 5 -44 3ZM269 132l43 -3 2 5 -43 3ZM273 146l43 -3 2 5 -43 3Z'],
      ['m', 'M66 80L312 78L322 86L312 98L240 104L198 105L190 98L80 98Q66 98 66 86Z'],
      ['s', 'M44 48L74 38L262 34L306 38L314 50L316 82L44 86Q38 86 38 78L38 58Z'],
      ['m', 'M76 30L250 26L258 35L70 40Z'], ['d', bars(84, 30, 15, 11, 5, 5) + 'M36 60h10v16h-10Z'],
      ['d', 'M176 44L240 42L236 58L176 60Z' + bars(276, 46, 4, 8, 3.5, 28, 2)], ['l', 'M300 30l16 -4 4 8 -10 12 -10 -4Z']
    ],
    duke: [
      ['m', guard(200, 98)], ['l', trig(228, 98)],
      ['m', 'M44 70H192V88H66Q44 88 44 70Z'], ['s', 'M34 46Q34 42 40 42L190 40V70H40Q34 70 34 64Z'], ['m', 'M40 34l18 2 6 7H38Z'], ['d', bars(88, 46, 6, 16, 9, 5) + 'M32 50h5v13h-5Z'],
      ['s', 'M180 34L256 32L284 46L296 66L284 92L262 106L206 108L180 94Z'],
      ['l', 'M192 46Q196 40 204 40L236 40Q246 40 248 48V88Q246 96 236 96H204Q194 96 192 88Z'], ['d', 'M196 52h48v7h-48ZM196 74h48v7h-48Z'],
      ['m', 'M274 44L288 24L304 26L298 40L288 54Z'],
      ['a', 'M258 96L290 78Q312 108 322 148Q326 168 308 171L288 174Q272 174 270 158Q268 126 248 106Z'], ['l', disc(290, 130, 5)]
    ],
    hornet: [
      ['m', 'M276 62L352 60L358 64V74L276 78Z'], ['g', 'M346 58L372 56Q380 56 380 64L376 130Q374 137 366 134L354 128Z'],
      ['m', guard(192, 92)], ['l', trig(220, 92)],
      ['m', 'M152 92L190 92L194 120Q194 146 178 172Q174 178 167 175L148 166Q142 163 145 156Q158 134 156 116Z'], ['d', 'M160 120l30 2v4l-30 -2ZM156 136l30 5-1 4-30-5Z'],
      ['g', 'M226 90L262 88L278 140Q280 149 271 150L250 152Q243 152 241 145Z'],
      ['l', 'M24 69h54v12h-54Z'], ['m', 'M14 65h22v20h-22Z'],
      ['g', 'M66 60L126 58V94L84 94Q66 92 66 78Z'], ['d', bars(82, 66, 4, 11, 5, 20)],
      ['m', 'M70 48L128 48V56H70Z'],
      ['s', 'M120 56L270 52Q282 54 284 64L284 92L210 98L120 96Z'], ['d', 'M168 62h54v13h-54Z' + disc(264, 80, 4)],
      ['m', 'M84 32h12l6 18H80Z'], ['m', 'M240 40h26l6 13H236Z']
    ],
    pulse: [
      ['m', 'M22 72H92V90H22Z'], ['d', bars(30, 70, 4, 9, 4, 22)],
      ['m', 'M110 38L324 40Q336 40 336 50V60H110Z'],
      ['s', 'M68 68Q92 52 132 54L336 56Q354 56 358 70L368 122Q369 134 356 134L304 134Q282 134 270 118L256 116Q248 140 228 140L206 138Q200 118 188 116L172 116Q162 140 142 138L118 134Q114 110 98 102L70 94Z'],
      ['d', 'M180 92Q170 92 168 104L182 106Q196 106 204 122L214 124Q226 122 234 108L248 106Q246 92 236 92Z'],
      ['l', trig(176, 92)],
      ['g', 'M300 72H346L356 124H312Q292 110 300 72Z'], ['d', bars(312, 80, 4, 9, 4, 34, 6)],
      ['m', 'M150 26H214L222 40H142Z'], ['l', disc(160, 34, 5)]
    ],
    bulwark: [
      ['m', guard(216, 90)], ['l', trig(246, 90)],
      ['a', 'M292 62L330 66L380 80Q390 83 390 92L386 138Q384 146 375 142L330 118L308 110L298 138Q292 148 282 144L268 138Q262 134 266 126L280 92Z'],
      ['g', 'M380 80Q390 83 390 92L386 138Q384 146 375 142L370 139L374 78Z'],
      ['m', 'M14 54L224 52V66H14Z'], ['l', 'M40 70H224V84H40Z'], ['d', disc(20, 60, 3)],
      ['s', 'M82 66H172Q180 66 180 74L177 98Q175 104 168 104H92Q82 104 80 96L77 76Z'], ['d', bars(94, 74, 7, 11, 5, 22)],
      ['s', 'M208 46L292 44Q304 46 306 58L304 94L284 100L208 98Z'], ['d', 'M232 54h46v14h-46Z'],
      ['m', 'M18 46h12l3 8H16Z']
    ],
    ravager: [
      ['m', guard(202, 92)], ['l', trig(230, 92)],
      ['m', 'M156 90L198 90Q200 124 180 164Q176 173 167 169L138 157Q132 153 136 146Q156 118 156 90Z'], ['d', 'M160 108l36 3v4l-36-3ZM154 126l36 8-2 4-36-8ZM145 142l34 13-2 4-34-13Z'],
      ['g', 'M238 90L270 88L290 144Q292 153 283 154L264 156Q257 156 255 149Z'],
      ['m', 'M12 66h84v12h-84Z'], ['l', 'M4 62h24v20h-18Z'], ['m', 'M44 44h12l6 22H38Z'], ['m', 'M76 48H150V60H76Z'],
      ['s', 'M82 60L146 57L152 64V94H98Q82 92 82 78Z'], ['d', bars(98, 72, 3, 16, 9, 6)],
      ['s', 'M148 58L266 52Q280 54 282 66L284 94L148 98Z'],
      ['d', 'M182 64h62v10h-62Z' + disc(264, 82, 4)], ['m', 'M136 44h26l4 14H132Z'],
      ['s', 'M280 64L376 74Q388 76 388 86V130Q387 140 377 137L304 106L282 96Z'], ['g', 'M378 74Q388 76 388 86V130Q387 139 379 137Z']
    ],
    sentinel: [
      ['m', guard(206, 92)], ['l', trig(234, 92)],
      ['g', 'M160 86L202 86L200 120L186 162Q184 168 177 167L152 161Q146 159 148 152L160 116Z'], ['d', 'M163 112l34 2v4l-34-2ZM158 130l34 5-1 4-34-5Z'],
      ['g', 'M240 90L272 88L294 142Q296 151 287 152L268 154Q261 154 259 147Z'],
      ['l', 'M4 69h66v11h-66Z'], ['m', 'M2 64h24v21h-24Z'], ['d', bars(7, 64, 3, 6, 2.5, 21)],
      ['l', 'M276 64h50v16h-50Z'],
      ['s', 'M312 54L372 52Q384 52 384 62V124Q382 132 372 129L352 122L336 96L312 92Z'], ['d', 'M332 66h34v8h-34Z'],
      ['m', 'M176 84L276 84L270 98L206 104L176 102Z'],
      ['s', 'M58 58H148V90H58Z'], ['d', bars(68, 66, 5, 16, 9, 5) + bars(68, 78, 5, 16, 9, 5)], ['m', bars(60, 52, 8, 11, 7, 7)],
      ['s', 'M146 54L272 54L280 66L282 90H146Z'], ['d', 'M186 64h48v12h-48Z'],
      ['m', 'M166 24L250 24Q256 24 256 31V42L266 46V55H156V46L166 42Z'], ['e', 'M170 28h12v12h-12Z'], ['d', 'M190 46h40v5h-40Z']
    ],
    kestrel: [
      ['l', 'M12 70h110v13h-110Z'], ['m', 'M6 64h26v25h-26Z'], ['d', bars(12, 64, 3, 6, 2.5, 25)],
      ['m', 'M280 112L326 116L320 164Q318 170 311 169L288 167Q281 166 281 159Z'], ['d', 'M284 134l36 3v4l-36-3ZM284 148l34 3v4l-34-3Z'],
      ['g', 'M128 92L156 94L148 138Q146 144 139 143L128 142Q122 140 123 133Z'],
      ['s', 'M104 64L190 60L300 52L374 58Q386 60 386 72L382 124Q380 132 371 131L288 126L268 110L240 108L228 148Q226 154 218 154L200 153Q192 151 194 143L200 110L150 100L104 94Z'],
      ['d', 'M196 84L238 82L234 102L202 104Z'], ['l', trig(212, 82)], ['d', 'M296 68h52v14h-52Z'],
      ['m', 'M142 24L236 20Q244 22 244 32V44L228 48L222 58H182L172 46L142 42Z'], ['e', 'M144 27h12v12h-12Z']
    ],
    longbow: [
      ['l', 'M2 70h160v11h-160Z'], ['m', 'M0 64h30v23h-30Z'], ['d', bars(6, 64, 3, 8, 3, 23)],
      ['g', 'M204 98L246 100L243 128Q242 132 237 132L208 130Q203 129 203 124Z'],
      ['m', guard(220, 98)],
      ['s', 'M128 78L256 72L302 78L324 70L384 76Q394 78 394 88L391 132Q389 141 380 138L340 128L320 114L308 116L302 144Q298 154 287 151L270 146Q262 142 265 132L272 106L220 104L142 102Q128 100 128 90Z'],
      ['g', 'M384 76Q394 78 394 88L391 132Q389 141 381 139L384 76Z'], ['d', 'M336 94L370 96L368 112L346 110Z'],
      ['m', 'M146 62L268 58L276 74L146 80Z'], ['l', 'M256 66L286 84Q294 92 286 96Q278 98 274 90L252 76Z'],
      ['m', 'M186 44h14v20h-14ZM240 44h14v20h-14Z'],
      ['m', 'M138 20Q138 12 147 13L186 22H250L288 10Q298 8 298 18V48Q298 58 288 56L250 48H186L147 56Q138 57 138 48Z'], ['e', 'M138 18h8v34h-8Z'], ['m', 'M212 12h18v12h-18Z']
    ],
    heron: [
      ['l', 'M4 68h170v9h-170Z'], ['m', 'M0 64h22v17h-22Z'],
      ['m', guard(216, 92)], ['l', trig(242, 92)],
      ['g', 'M196 92L228 94L226 116L198 114Z'],
      ['a', 'M278 78L384 66Q392 66 392 74L388 132Q386 140 378 136L366 126L362 92L300 98L286 144Q282 152 273 149L260 145Q253 141 256 133L268 98Z'],
      ['s', 'M96 74L262 70L294 78L288 100L230 100L108 92Q96 90 96 82Z'],
      ['m', 'M160 60L262 58L268 72L160 76Z'], ['l', 'M256 62L280 80Q286 88 278 90L250 74Z'],
      ['m', 'M186 46h11v16h-11ZM234 46h11v16h-11Z'],
      ['m', 'M148 24Q148 18 155 18L186 26H246L276 20Q283 20 283 27V45Q283 52 276 51L246 47H186L155 53Q148 53 148 47Z'], ['e', 'M148 22h7v27h-7Z'],
      ['m', 'M110 90l8 0 -18 70h-8ZM122 90l8 0 14 70h-8Z']
    ],
    goliath: [
      ['l', 'M4 62h110v13h-110Z'], ['m', 'M0 56h30v25h-30Z'], ['d', bars(5, 56, 3, 8, 3, 25)],
      ['m', 'M70 74l10 0 -14 84h-10ZM84 74l10 0 18 84h-10Z'],
      ['g', 'M250 94L284 92L302 144Q304 152 295 153L277 154Q270 154 268 147Z'], ['m', guard(216, 96)], ['l', trig(244, 96)],
      ['s', 'M300 58L374 64Q386 66 386 76L384 126Q382 134 373 131L316 108L300 98Z'],
      ['m', 'M96 52H176V92H96Z'], ['d', bars(106, 58, 5, 13, 7, 28)],
      ['a', 'M152 92H222Q230 92 230 100V150Q230 158 222 158H152Q144 158 144 150V100Q144 92 152 92Z'], ['d', 'M154 112h66v5h-66ZM154 128h66v5h-66Z'],
      ['s', 'M164 46L292 42Q306 44 308 56V94L220 102L164 98Z'], ['d', 'M194 56h70v12h-70Z'],
      ['m', 'M196 28Q196 22 203 22H256Q264 22 264 30V44H252V34H208V46H196Z']
    ],
    sprite: [
      ['m', guard(176, 88)], ['l', trig(206, 88)],
      ['m', 'M276 50L352 47V58L278 63Z'], ['m', 'M346 45h11v70h-11Z'],
      ['m', 'M248 148L288 146L295 174L254 177Z'], ['g', 'M228 84L286 82L298 152L246 155Z'], ['d', 'M244 108l44-2 1 4-44 2ZM248 122l43-2 1 4-43 2ZM250 136l44-2 1 4-44 2Z'],
      ['g', 'M112 86L142 88L133 136Q131 142 124 141L114 140Q108 138 109 131Z'], ['l', 'M56 58h42v15h-42Z'], ['m', 'M46 53h18v25h-18Z'],
      ['s', 'M88 46Q88 38 97 38L284 38Q294 40 294 49V84L180 93L104 91Q88 89 88 78Z'], ['d', 'M140 48h56v13h-56Z' + bars(248, 47, 4, 9, 4, 28, 2)], ['m', 'M104 30h14l4 9H100ZM262 28h16v11h-20Z']
    ],
    osprey: [
      ['l', 'M2 71h100v11h-100Z'], ['m', 'M0 65h36v23h-36Z'], ['d', bars(8, 65, 3, 9, 3, 23)], ['m', 'M96 90l10 0-20 68h-10ZM110 90l10 0 17 68h-10Z'],
      ['m', guard(216, 94)], ['l', trig(242, 94)], ['g', 'M184 92L226 92L222 138Q221 142 216 142L190 139Q185 138 185 133Z'], ['g', 'M250 92L284 90L304 144Q306 152 297 153L278 154Q271 154 269 147Z'],
      ['a', 'M292 62L384 70Q392 72 392 80V132Q390 140 382 137L336 118L326 98L294 94Z'], ['d', 'M336 82L374 85V112L348 103Z'],
      ['s', 'M82 60H178V94H82Z'], ['d', bars(94, 70, 5, 16, 9, 14)], ['s', 'M172 54L284 52L298 66V94L172 98Z'], ['d', 'M206 64h50v12h-50Z'],
      ['m', 'M202 42h12v14h-12ZM252 42h12v14h-12Z'], ['m', 'M166 20Q166 13 175 14L206 23H262L294 13Q303 13 303 21V46Q303 54 294 53L262 45H206L175 53Q166 54 166 46Z'], ['e', 'M166 18h9v32h-9Z'], ['m', 'M226 12h16v12h-16Z']
    ],
    twins: [
      ['m', guard(234, 96)], ['l', trig(260, 96)], ['l', 'M16 44H234V62H16Z'], ['m', 'M16 64H234V83H16Z'], ['d', 'M14 48h8v10h-8ZM14 68h8v11h-8Z'],
      ['s', 'M96 78H216Q222 82 219 92L206 108H120Q102 106 96 92Z'], ['d', bars(124, 86, 6, 13, 6, 14)],
      ['a', 'M284 50L318 62Q354 98 370 150Q372 164 359 168L334 172Q321 172 317 159Q306 120 274 100Z'],
      ['s', 'M222 40L286 37Q306 42 311 60L304 94L280 104L222 100Z'], ['d', 'M238 52h44v10h-44Z'], ['m', 'M284 38l14-18 13 4-8 22Z']
    ],
    thorn: [
      ['a', 'M66 90Q30 58 56 8L70 4Q58 54 94 80Z'], ['a', 'M66 100Q36 132 60 172L74 176Q66 136 94 108Z'], ['l', 'M58 8L200 78L196 83L56 14Z'], ['l', 'M62 170L194 90L199 94L66 176Z'],
      ['m', guard(228, 98)], ['l', trig(254, 98)],
      ['s', 'M56 82L300 76L384 85Q393 87 393 98L388 134Q386 142 377 138L330 114L294 106L278 144Q273 152 264 149L250 144Q243 139 246 130L256 108L90 108Q56 108 56 82Z'], ['d', 'M330 96L366 100L362 116L340 108ZM110 92h90v6h-90Z'],
      ['l', 'M22 72h190v6h-190Z'], ['m', 'M0 75L28 62V88Z'], ['m', 'M214 54h16v24h-16Z'], ['m', 'M172 36Q172 30 180 31L206 37H248L270 31Q278 30 278 37V56Q278 63 270 61L248 56H206L180 62Q172 63 172 56Z'], ['e', 'M172 34h7v25h-7Z']
    ],
    odachi: [
      ['s', 'M2 124Q124 112 250 58L260 84Q134 140 12 144Q-2 134 2 124Z'], ['d2', 'M34 130Q144 118 252 72L255 79Q144 127 34 136Z'],
      ['m', 'M238 46Q246 38 256 46L276 92Q278 102 268 106Q258 106 254 98L236 58Z'], ['g', 'M260 58L372 10Q384 7 389 20Q392 32 383 37L273 88Z'],
      ['l', 'M284 56l12-11 4 17-9 8ZM308 46l12-11 4 17-9 8ZM332 36l12-11 4 17-9 8ZM354 27l10-10 4 16-8 7Z'], ['l', 'M370 9Q392 4 396 22Q396 36 381 40Z']
    ],
    hatchet: [
      ['a', 'M110 92L376 102Q390 106 390 116Q388 128 374 128L110 120Z'], ['g', 'M292 98L376 102Q390 106 390 116Q388 128 374 128L292 124Z'], ['d', bars(304, 101, 6, 13, 4, 25)],
      ['m', 'M150 82L218 90V122L150 130Z'], ['s', 'M28 24Q84 40 106 80L160 76V138L110 134Q88 164 38 176Q4 100 28 24Z'], ['d2', 'M28 24Q4 100 38 176L54 170Q24 100 44 30Z'], ['l', disc(136, 106, 7)]
    ],
    talon: [
      ['s', 'M24 152Q14 84 74 44Q138 6 206 34L222 82Q168 56 118 80Q60 106 24 152Z'],
      ['d2', 'M44 118Q60 78 106 56Q150 36 200 50L203 57Q154 44 112 63Q68 84 44 118Z'],
      ['m', 'M200 28L222 30L236 84L216 88Z'],
      ['g', 'M218 34Q286 46 336 98L306 132Q268 96 230 84Z'], ['l', disc(246, 62, 5) + disc(276, 80, 5) + disc(304, 104, 5)],
      ['m', 'M304 128A40 40 0 1 1 384 128A40 40 0 1 1 304 128ZM322 128A22 22 0 1 0 366 128A22 22 0 1 0 322 128Z']
    ],
    fang: [
      ['s', 'M6 94Q52 60 120 56L238 56V118H108Q50 116 6 94Z'], ['d2', 'M64 88Q100 76 130 76H228V86H130Q96 88 64 88Z'],
      ['m', 'M234 34Q234 28 240 28H246Q252 28 252 34V140Q252 146 246 146H240Q234 146 234 140Z'],
      ['g', 'M252 66L356 62Q366 64 366 88Q366 112 356 114L252 108Z'], ['d', bars(268, 66, 7, 12, 5, 42)],
      ['l', 'M358 58L382 64Q388 66 388 88Q388 110 382 112L358 118Z']
    ],
    flutter: [
      ['m', 'M184 86L206 100L362 152Q372 156 370 164L364 174Q360 180 352 177L194 122Z'], ['d', disc(246, 124, 6) + disc(276, 134, 6) + disc(306, 144, 6) + disc(334, 153, 6)],
      ['s', 'M4 84Q52 54 110 54L204 58L206 102L96 104Q40 102 4 84Z'], ['d2', 'M60 80Q100 70 140 70L194 72V80L140 80Z'],
      ['a', 'M184 62L206 50L372 10Q382 9 384 18L386 32Q386 38 380 40L206 88Z'], ['d', disc(240, 60, 6) + disc(272, 52, 6) + disc(304, 44, 6) + disc(336, 36, 6)],
      ['l', disc(202, 68, 8) + disc(202, 102, 8)]
    ],
    needle: [
      ['s', 'M2 92L214 68L222 112L120 106Z'], ['d2', 'M50 90L212 82L213 88L50 93Z'],
      ['l', 'M210 60H226Q232 60 232 66V112Q232 118 226 118H210Z'], ['m', 'M222 50q10 0 10 10v8h-14v-12q0-6 4-6Z'],
      ['a', 'M232 66Q306 58 372 82Q392 94 376 110Q306 124 232 112Z'], ['l', disc(258, 89, 5) + disc(300, 91, 5) + disc(344, 96, 5)],
      ['l', 'M364 80Q392 88 390 98Q388 110 366 113Z']
    ],
    crescent: [
      ['s', 'M8 134Q56 128 98 88Q140 48 190 44L248 42L252 92Q212 96 184 124Q126 176 54 158Q22 150 8 134Z'],
      ['d2', 'M60 132Q96 118 124 88Q156 60 196 58L240 56V64L198 67Q162 70 134 96Q100 126 60 132Z'],
      ['m', 'M246 34H262V100H248Z'],
      ['g', 'M262 48L340 54Q372 60 384 84Q390 104 376 108Q366 110 358 98Q348 88 330 88L262 88Z'], ['l', disc(284, 68, 5) + disc(314, 70, 5) + disc(344, 76, 5)]
    ],
    cleaver: [
      ['s', 'M14 40Q14 32 24 32L232 46L240 122L60 142Q22 144 16 108Z'], ['d2', 'M22 118L236 100V108L26 128Z'], ['d', disc(42, 58, 10)],
      ['m', 'M230 44H250V110L236 112Z'],
      ['a', 'M250 52L362 58Q386 60 386 80Q386 100 364 100L250 98Z'], ['l', disc(276, 76, 6) + disc(312, 78, 6) + disc(350, 80, 6)]
    ],
    grips: null
  };
  const GLOVE = {
    s: 'M48 172L46 112Q28 102 13 86Q5 75 13 66Q22 59 32 67L46 79V40Q46 27 57 27Q69 27 69 40V66L70 22Q70 9 82 9Q94 9 94 22V66L97 27Q98 14 110 15Q121 16 120 29L117 74L123 50Q126 39 136 41Q147 44 145 56L136 120L132 172Z',
    cuff: 'M42 146Q90 138 140 146L144 172Q144 178 138 178H46Q40 178 40 172Z',
    plate: 'M50 84Q90 70 130 86L128 108Q90 94 52 108Z',
    lines: 'M47 50l21-2v5l-21 2ZM71 38l22-1v5l-22 1ZM97 46l22 2-1 5-21-2Z'
  };

  const rng = s => { let x = D.hash(s) || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; };
  const hx = c => [1, 3, 5].map(k => parseInt(c.substr(k, 2), 16) / 255);
  const noise = (id, f, oct, type, gain, cols, mode, seed) => {
    const ch = [0, 1, 2].map(k => cols.map(c => hx(c)[k].toFixed(3)).join(' '));
    const off = type === 'turbulence' ? 0 : 0.5 - gain / 2;
    return `<filter id="${id}" x="0" y="0" width="400" height="180" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="${type}" baseFrequency="${f}" numOctaves="${oct}" seed="${seed}"/><feColorMatrix values="${gain} 0 0 0 ${off} ${gain} 0 0 0 ${off} ${gain} 0 0 0 ${off} 0 0 0 0 1"/><feComponentTransfer><feFuncR type="${mode}" tableValues="${ch[0]}"/><feFuncG type="${mode}" tableValues="${ch[1]}"/><feFuncB type="${mode}" tableValues="${ch[2]}"/></feComponentTransfer></filter><rect width="400" height="180" filter="url(#${id})"/>`;
  };
  const R = (c, o = '') => `<rect width="400" height="180" fill="${c}" ${o}/>`;
  const lin = (id, cols, x2 = 1, y2 = 0.35) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${cols.map((c, k) => `<stop offset="${k / (cols.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const T = {
    solid: (c) => lin('t', [c[0], c[1]], 0.6, 1) + R('url(#t)') + `<path d="M0 66h400v7H0Z" fill="${c[2]}" opacity=".85"/>`,
    fade: (c) => lin('t', [c[0], c[1], c[2]]) + R('url(#t)'),
    camo: (c, r) => noise('t', '.017 .026', 3, 'fractalNoise', 2.6, [c[2], c[0], c[0], c[1], c[1]], 'discrete', 1 + (r() * 99 | 0)),
    marble: (c, r) => noise('t', '.014 .02', 4, 'turbulence', 2.4, [c[1], c[0], c[2], c[0], c[1]], 'table', 1 + (r() * 99 | 0)),
    damascus: (c, r) => noise('t', '.006 .075', 3, 'fractalNoise', 3.4, [c[0], c[1], c[2], c[1], c[0], c[1], c[0]], 'table', 1 + (r() * 99 | 0)),
    lava: (c, r) => noise('t', '.022 .03', 2, 'turbulence', 1.9, [c[2], c[1], c[0], c[0], c[0]], 'table', 1 + (r() * 99 | 0)),
    galaxy: (c, r) => noise('t', '.009 .016', 4, 'fractalNoise', 3, [c[0], c[0], c[1], c[0], c[2]], 'table', 1 + (r() * 99 | 0)) + Array.from({ length: 80 }, () => `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 180).toFixed(1)}" r="${(0.6 + r() * r() * 2.2).toFixed(1)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`).join(''),
    plates: (c, r) => { let s = R(c[0]); for (let x = -10; x < 400; x += 30 + r() * 34) { const w = 22 + r() * 30; s += `<rect x="${x}" y="${r() * 70}" width="${w}" height="${30 + r() * 60}" fill="${r() < 0.2 ? c[2] : c[1]}" opacity="${0.5 + r() * 0.5}"/><circle cx="${x + 4}" cy="${62 + r() * 12}" r="1.8" fill="#000" opacity=".5"/>`; } return s; },
    hazard: (c) => R(c[0]) + `<path d="${Array.from({ length: 12 }, (_, k) => `M${k * 46 - 60} 180l70-180h22l-70 180Z`).join('')}" fill="${c[1]}"/><path d="M0 84h400v5H0Z" fill="${c[2]}"/>`,
    stripes: (c) => R(c[0]) + `<path d="${Array.from({ length: 26 }, (_, k) => `M${k * 20 - 70} 180l60-180h9l-60 180Z`).join('')}" fill="${c[1]}"/>`,
    splat: (c, r) => { let s = R(c[0]); for (let k = 0; k < 26; k++) { const x = r() * 400, y = 30 + r() * 110, R0 = 4 + r() * 17, col = c[1 + (k % 2)]; s += `<circle cx="${x}" cy="${y}" r="${R0}" fill="${col}"/>`; for (let j = 0; j < 5; j++) { const a = r() * 6.28, d = R0 * (1.1 + r()); s += `<circle cx="${x + Math.cos(a) * d}" cy="${y + Math.sin(a) * d}" r="${1 + r() * 3.5}" fill="${col}"/>`; } } return s; },
    waves: (c) => R(c[0]) + Array.from({ length: 14 }, (_, k) => `<path d="M-10 ${k * 14 + 4}q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="${k % 3 === 2 ? c[2] : c[1]}" stroke-width="${k % 2 ? 4 : 2}"/>`).join(''),
    seigaiha: (c) => { let s = R(c[0]); for (let y = -1; y < 13; y++) for (let x = -1; x < 12; x++) { const X = x * 36 + (y % 2 ? 18 : 0), Y = y * 14 + 18; s += [18, 12, 6].map((q, k) => `<circle cx="${X}" cy="${Y}" r="${q}" fill="${k === 1 ? c[1] : k ? c[2] : c[0]}" stroke="${c[1]}" stroke-width="1.6"/>`).join(''); } return s; },
    scales: (c) => { let s = lin('t', [c[1], c[0], c[2]], 1, 1) + R(c[2]); for (let y = 12; y > -2; y--) for (let x = -1; x < 22; x++) { const X = x * 20 + (y & 1 ? 10 : 0), Y = y * 13 + 10, f = (x / 22 + y / 24); s += `<path d="M${X - 10} ${Y - 8}q10 -5 20 0v6q-2 12-10 16q-8-4-10-16Z" fill="${f < 0.45 ? c[1] : c[0]}" stroke="${c[2]}" stroke-width="2" opacity=".95"/>`; } return s; },
    spots: (c, r) => { let s = R(c[0]); for (let k = 0; k < 60; k++) { const x = r() * 400, y = 20 + r() * 130, q = 3 + r() * 8; s += `<ellipse cx="${x}" cy="${y}" rx="${q * 1.3}" ry="${q}" fill="${c[1]}" transform="rotate(${r() * 90} ${x} ${y})"/>` + (k % 2 ? `<ellipse cx="${x}" cy="${y}" rx="${q * 0.55}" ry="${q * 0.45}" fill="${c[2]}"/>` : ''); } return s; },
    tiger: (c, r) => { let s = lin('t', [c[2], c[0]], 0, 1) + R('url(#t)'); for (let x = -10; x < 400; x += 15 + r() * 9) { const u = r() < 0.5, h = 50 + r() * 45, b = 5 + r() * 6; s += u ? `<path d="M${x} 20q${b * 2} ${h / 2} ${b * 0.6} ${h + 16}q${b * 2.5} -${h / 2} ${b} -${h + 16}Z" fill="${c[1]}"/>` : `<path d="M${x} 165q-${b * 2} -${h / 2} ${b * 0.4} -${h + 12}q${b * 2.4} ${h / 2} ${b} ${h + 12}Z" fill="${c[1]}"/>`; } return s; },
    topo: (c, r) => { let s = R(c[0]); for (let k = 0; k < 7; k++) { const x = r() * 400, y = 30 + r() * 110, n = 4 + (r() * 3 | 0), a = r() * 180; for (let j = 1; j <= n; j++) s += `<ellipse cx="${x}" cy="${y}" rx="${j * 11}" ry="${j * 7}" fill="none" stroke="${j % 3 === 0 ? c[2] : c[1]}" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`; } return s; },
    crystal: (c, r) => { let s = R(c[0]); const px = []; for (let x = 0; x <= 12; x++) { px[x] = []; for (let y = 0; y <= 6; y++) px[x][y] = [x * 35 - 10 + (r() - 0.5) * 24, y * 30 + (r() - 0.5) * 22]; } for (let x = 0; x < 12; x++) for (let y = 0; y < 6; y++) { const q = [px[x][y], px[x + 1][y], px[x + 1][y + 1], px[x][y + 1]]; [[0, 1, 2], [0, 2, 3]].forEach(t => { const k = r(); s += `<path d="M${t.map(j => q[j].map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="${k < 0.36 ? c[0] : k < 0.66 ? c[1] : c[2]}" fill-opacity="${0.55 + r() * 0.45}" stroke="${c[1]}" stroke-opacity=".5" stroke-width=".8"/>`; }); } return s; },
    circuit: (c, r) => { let s = R(c[0]); for (let k = 0; k < 42; k++) { let x = Math.round(r() * 40) * 10, y = 30 + Math.round(r() * 11) * 10, d = `M${x} ${y}`; for (let j = 0; j < 4; j++) { const l = 10 + Math.round(r() * 4) * 10; if (j % 2) { const g = r() < 0.5 ? 10 : -10; x += 10; y += g; d += `l10 ${g}`; } else { x += l; d += `h${l}`; } } const col = k % 4 ? c[1] : c[2]; s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="3" fill="${col}"/>`; } return s; },
    carbon: (c) => { let s = R(c[0]); for (let y = 0; y < 23; y++) for (let x = 0; x < 50; x++) if ((x + y) % 2) s += `<rect x="${x * 8}" y="${y * 8}" width="8" height="8" fill="${c[1]}" opacity="${0.5 + ((x * 3 + y) % 4) / 8}"/>`; return s + `<path d="M0 98h400v5H0Z" fill="${c[2]}"/>`; },
    checker: (c) => { let s = R(c[0]); for (let y = 0; y < 11; y++) for (let x = -1; x < 26; x++) if ((x + y) % 2) s += `<rect x="${x * 16}" y="${y * 17}" width="16" height="17" fill="${c[1]}"/>`; return s + `<path d="M0 87h400v3H0Z" fill="${c[2]}"/>`; },
    rings: (c) => R(c[0]) + [[90, 80], [235, 74], [360, 96]].map(([x, y]) => [60, 50, 40, 30, 20, 10].map((q, k) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${k % 2 ? c[1 + (k === 3 ? 1 : 0)] : c[0]}" stroke="${c[1]}" stroke-width="2"/>`).join('')).join(''),
    dots: (c) => { let s = R(c[0]); for (let y = 0; y < 18; y++) for (let x = 0; x < 34; x++) { const q = 1 + 3.6 * Math.abs(Math.sin(x * 0.19 + y * 0.16)); s += `<circle cx="${x * 12 + (y % 2 ? 6 : 0)}" cy="${y * 10}" r="${q.toFixed(1)}" fill="${(x + y) % 5 ? c[1] : c[2]}"/>`; } return s; },
    confetti: (c, r) => { let s = R(c[0]); const p = [c[1], c[2], '#ffe04f', '#fff']; for (let k = 0; k < 170; k++) { const x = r() * 400, y = r() * 180; s += `<rect x="${x}" y="${y}" width="${6 + r() * 7}" height="3.4" rx="1.7" fill="${p[k % 4]}" transform="rotate(${r() * 180} ${x} ${y})"/>`; } return s; },
    glitch: (c, r) => { let s = R(c[0]); for (let k = 0; k < 90; k++) s += `<rect x="${r() * 400 - 20}" y="${Math.round(r() * 45) * 4}" width="${8 + r() * r() * 90}" height="${r() < 0.3 ? 8 : 4}" fill="${c[r() < 0.55 ? 1 : 2]}" opacity="${0.4 + r() * 0.6}"/>`; return s; },
    flames: (c, r) => { let s = R(c[0]); [[c[1], 95, 28], [c[2], 52, 24]].forEach(([col, h, st]) => { for (let x = -20; x < 420; x += st) { const H = h * (0.6 + r() * 0.6); s += `<path d="M${x} 180V${130}q${st * 0.1} -${H * 0.5} ${st * 0.9} -${H}q-${st * 0.25} ${H * 0.4} ${st * 0.35} ${H * 0.55}q${st * 0.2} -${H * 0.2} ${st * 0.15} -${H * 0.35}q${st * 0.7} ${H * 0.5} ${st * 0.3} ${H * 0.9}V180Z" fill="${col}"/>`; } }); return s; },
    petals: (c, r) => { let s = lin('t', [c[0], c[0]]) + R(c[0]); s += `<path d="M-10 130Q80 60 170 96T410 50" fill="none" stroke="${c[1]}" stroke-opacity=".45" stroke-width="4"/>`; for (let k = 0; k < 24; k++) { const x = r() * 400, y = 24 + r() * 126, q = 7 + r() * 7, col = c[1 + (r() < 0.4 ? 1 : 0)]; s += `<g transform="translate(${x} ${y}) rotate(${r() * 72})">` + [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="${-q * 0.62}" rx="${q * 0.42}" ry="${q * 0.62}" fill="${col}" transform="rotate(${a})"/>`).join('') + `<circle r="${q * 0.2}" fill="#ffd86f"/></g>`; } return s; },
    carpet: (c) => { let s = R(c[0]); for (let y = 0; y < 5; y++) for (let x = 0; x < 12; x++) { const X = x * 36 + (y % 2 ? 18 : 0), Y = y * 38 + 10; s += `<path d="M${X} ${Y - 17}l16 17-16 17-16-17Z" fill="${c[1]}"/><path d="M${X} ${Y - 10}l9 10-9 10-9-10Z" fill="${c[2]}"/><circle cx="${X}" cy="${Y}" r="3" fill="${c[1]}"/>`; } return s; },
    grid: (c) => R(c[0]) + `<path d="${Array.from({ length: 34 }, (_, k) => 'M' + k * 12 + ' 0V180').join('')}${Array.from({ length: 16 }, (_, k) => 'M0 ' + k * 12 + 'H400').join('')}" stroke="${c[1]}" stroke-opacity=".45" stroke-width="1"/><path d="${Array.from({ length: 9 }, (_, k) => 'M' + k * 48 + ' 0V180').join('')}M0 48H400M0 96H400M0 144H400" stroke="${c[1]}" stroke-width="2.4"/><circle cx="120" cy="80" r="30" fill="none" stroke="${c[2]}" stroke-width="3"/><circle cx="268" cy="78" r="22" fill="none" stroke="${c[2]}" stroke-width="3"/><path d="M80 80H310M268 44V120" stroke="${c[2]}" stroke-width="2" stroke-dasharray="7 4"/>`,
    pixel: (c, r) => { let s = R(c[0]); for (let y = 0; y < 18; y++) for (let x = 0; x < 40; x++) { const k = r(); if (k < 0.42) s += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="${k < 0.14 ? c[2] : k < 0.34 ? c[1] : '#000'}" opacity="${k < 0.34 ? 1 : 0.22}"/>`; } return s; },
    bolts: (c, r) => { let s = R(c[0]); for (let k = 0; k < 15; k++) { let x = r() * 400, y = 8, d = `M${x} ${y}`; while (y < 170) { x += (r() - 0.5) * 44; y += 10 + r() * 22; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } s += `<path d="${d}" fill="none" stroke="${c[1]}" stroke-opacity=".4" stroke-width="7"/><path d="${d}" fill="none" stroke="${k % 3 ? c[1] : c[2]}" stroke-width="2.4"/>`; } return s; },
    leaves: (c, r) => { let s = R(c[0]); for (let k = 0; k < 60; k++) { const q = 9 + r() * 11; s += `<g transform="translate(${(r() * 400).toFixed(0)} ${(18 + r() * 140).toFixed(0)}) rotate(${(r() * 360).toFixed(0)}) scale(${(q / 12).toFixed(2)})"><path d="M-14 0Q0 -11 14 0Q0 11 -14 0Z" fill="${c[1 + (k % 2)]}"/><path d="M-12 0H12" stroke="${c[0]}" stroke-width="1.6"/></g>`; } return s; },
    plaid: (c) => R(c[0]) + Array.from({ length: 10 }, (_, k) => `<path d="M${k * 44} 0h20v180h-20Z" fill="${c[1]}" opacity=".55"/><path d="M${k * 44 + 30} 0h4v180h-4Z" fill="${c[2]}"/>`).join('') + Array.from({ length: 5 }, (_, k) => `<path d="M0 ${k * 40}h400v18H0Z" fill="${c[1]}" opacity=".55"/><path d="M0 ${k * 40 + 27}h400v4H0Z" fill="${c[2]}"/>`).join(''),
    stars: (c, r) => { let s = lin('t', [c[0], c[2], c[0]], 1, 0.5) + R(c[0]) + R('url(#t)', 'opacity=".4"'); for (let k = 0; k < 46; k++) { const q = 3 + r() * r() * 13; s += `<path transform="translate(${(r() * 400).toFixed(0)} ${(20 + r() * 130).toFixed(0)}) scale(${(q / 10).toFixed(2)})" d="M0 -10L2.500 -2.500L10 0L2.500 2.500L0 10L-2.500 2.500L-10 0L-2.500 -2.500Z" fill="${k % 3 ? c[1] : c[2]}"/>`; } return s; },
    sunset: (c) => lin('t', [c[0], c[1], c[2]], 0, 1) + R('url(#t)') + [[130, 84], [300, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="${c[2]}"/>` + [0, 1, 2, 3].map(k => `<path d="M${x - 40} ${y + 2 + k * 9}h80v${2 + k}h-80Z" fill="${c[0]}"/>`).join('')).join(''),
    filigree: (c) => { let s = lin('t', [c[0], c[2], c[0]], 1, 0.6) + R('url(#t)'); for (let y = 0; y < 5; y++) for (let x = 0; x < 10; x++) { const X = x * 44 + (y % 2 ? 22 : 0), Y = y * 36 + 12; s += `<path d="M${X - 18} ${Y}c0-16 18-16 18-4c0 7-9 7-9 1M${X + 18} ${Y}c0 16-18 16-18 4c0-7 9-7 9-1" fill="none" stroke="${c[1]}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${X + 20}" cy="${Y - 8}" r="2.6" fill="${c[1]}"/>`; } return s; }
  };
  const bevel = (id, sd, sc, k) => `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="b"/><feDiffuseLighting in="b" surfaceScale="${sc}" diffuseConstant="1.25" lighting-color="#fff" result="d"><feDistantLight azimuth="262" elevation="52"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.02" k2=".06" result="m"/><feSpecularLighting in="b" surfaceScale="${sc}" specularConstant="${k}" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="255" elevation="46"/></feSpecularLighting><feComposite in="m" in2="s" operator="arithmetic" k2="1" k3="1" result="q"/><feComposite in="q" in2="SourceAlpha" operator="in"/></filter>`;
  const shade = (c, f) => '#' + hx(c).map(v => Math.max(0, Math.min(255, Math.round(v * 255 * f))).toString(16).padStart(2, '0')).join('');
  A.svg = it => {
    const r = rng(it.id + it.name), c = it.cols, acc = shade(c[2], 0.9);
    const mat = { m: 'url(#gm)', g: '#23262c', l: 'url(#gl)', a: acc, e: 'url(#ge)' };
    const defs = lin('gm', ['#565d69', '#2c3038'], 0, 1) + lin('gl', ['#e2e8f0', '#848e9c'], 0, 1) + lin('ge', ['#7fe8ff', '#1f5f9a'], 1, 1) + lin('sh', ['#ffffff', '#000000'], 0, 1) + bevel('bs', 2.6, 4.5, 0.55) + bevel('bm', 1.6, 3, 0.45) +
      '<filter id="ds" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#000" flood-opacity=".45"/></filter>';
    const tex = T[it.style](c, r);
    let body = '';
    if (it.w === 'grips') {
      const g = k => `<clipPath id="gc${k}"><path d="${GLOVE.s}"/></clipPath><g filter="url(#bs)"><g clip-path="url(#gc${k})"><g transform="translate(-40 0)">${k ? '<use href="#tx"/>' : `<g id="tx">${tex}</g>`}</g></g></g><path d="${GLOVE.s}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1.5"/><path filter="url(#bm)" d="${GLOVE.plate}" fill="${acc}"/><path d="${GLOVE.lines}" fill="#000" opacity=".35"/><path filter="url(#bm)" d="${GLOVE.cuff}" fill="#23262c"/><path d="M44 156h96v5h-96Z" fill="${c[1]}"/>`;
      body = `<g transform="translate(60 -2) rotate(-9 90 90)">${g(0)}</g><g transform="translate(352 -2) scale(-1 1) rotate(-9 90 90)">${g(1)}</g>`;
    } else {
      const parts = W[it.w], sk = [];
      let n = 0;
      for (const [k, d] of parts) {
        if (k === 's') { n++; body += `<clipPath id="c${n}"><path d="${d}"/></clipPath><g filter="url(#bs)"><g clip-path="url(#c${n})">${n === 1 ? `<g id="tx">${tex}</g>` : '<use href="#tx"/>'}</g></g><path d="${d}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.4"/>`; }
        else if (k === 'd') body += `<path d="${d}" fill="#0b0c0f" opacity=".62"/>`;
        else if (k === 'd2') body += `<path d="${d}" fill="#000" opacity=".28"/>`;
        else body += `<g filter="url(#bm)"><path fill-rule="evenodd" d="${d}" fill="${mat[k]}"/></g><path d="${d}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`;
      }
    }
    const rot = it.cls === 'blade' ? 'rotate(-8 200 90)' : it.cls === 'gloves' ? '' : it.cls === 'pistol' ? 'translate(14 0) rotate(-6 200 100)' : 'rotate(-9 200 90) translate(2 4)';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -14 412 214" width="824" height="428"><defs>${defs}</defs><g filter="url(#ds)"><g transform="${rot}">${body}</g></g></svg>`;
  };

  const CS = {
    hard: (a, b) => `<path fill="${a}" d="M40 92Q40 80 52 80H268Q280 80 280 92V196Q280 208 268 208H52Q40 208 40 196Z"/><path fill="${shade(a, 0.72)}" d="M40 126H280V196Q280 208 268 208H52Q40 208 40 196Z"/>|<path fill="${b}" d="M130 80V68Q130 56 142 56H178Q190 56 190 68V80H176V70H144V80Z"/><path fill="${b}" d="M62 80h18v128h-18ZM240 80h18v128h-18Z"/><path fill="#e8ecf2" d="M138 114h44q5 0 5 5v22q0 5-5 5h-44q-5 0-5-5v-22q0-5 5-5Z"/>|<path d="M40 122h240v5H40Z" fill="#000" opacity=".4"/><circle cx="160" cy="128" r="5" fill="#222"/><path d="M158 128h4l2 10h-8Z" fill="#222"/>`,
    crate: (a, b) => `<path fill="${a}" d="M44 78H276V208H44Z"/>|<path fill="${shade(a, 1.2)}" d="M36 72Q36 66 42 66H278Q284 66 284 72V92H36Z"/><path fill="${shade(a, 1.2)}" d="M36 186H284V208Q284 214 278 214H42Q36 214 36 208Z"/><path fill="${shade(a, 1.1)}" d="M44 90h26v98h-26ZM250 90h26v98h-26Z"/><path fill="${b}" d="M128 116h64q6 0 6 6v34q0 6-6 6h-64q-6 0-6-6v-34q0-6 6-6Z"/>|<path d="M70 112h180v3H70ZM70 138h180v3H70ZM70 164h180v3H70Z" fill="#000" opacity=".3"/><circle cx="57" cy="79" r="4" fill="#000" opacity=".4"/><circle cx="263" cy="79" r="4" fill="#000" opacity=".4"/><circle cx="57" cy="201" r="4" fill="#000" opacity=".4"/><circle cx="263" cy="201" r="4" fill="#000" opacity=".4"/><path d="M160 124l13 15-13 15-13-15Z" fill="${shade(a, 0.5)}"/>`,
    brief: (a, b) => `<path fill="#2a2e36" d="M30 100Q30 86 44 86H276Q290 86 290 100V194Q290 208 276 208H44Q30 208 30 194Z"/>|<path fill="#3b414c" d="M124 86V70Q124 56 138 56H182Q196 56 196 70V86H182V72Q182 70 180 70H140Q138 70 138 72V86Z"/><path fill="${a}" d="M30 116H290V152H30Z"/><path fill="${b}" d="M72 106h30q4 0 4 4v42q0 4-4 4h-30q-4 0-4-4v-42q0-4 4-4ZM218 106h30q4 0 4 4v42q0 4-4 4h-30q-4 0-4-4v-42q0-4 4-4Z"/>|<path d="M30 148h260v4H30Z" fill="#000" opacity=".45"/><path d="M80 128h14v10h-14ZM226 128h14v10h-14Z" fill="#1a1c20"/>`,
    safe: (a, b) => `<path fill="#343a45" d="M52 58Q52 46 64 46H256Q268 46 268 58V202Q268 214 256 214H64Q52 214 52 202Z"/>|<path fill="${a}" d="M70 72Q70 64 78 64H242Q250 64 250 72V188Q250 196 242 196H78Q70 196 70 188Z"/><path fill="${b}" d="M112 130a48 48 0 1 0 96 0a48 48 0 1 0-96 0Z"/><path fill="#20242b" d="M126 130a34 34 0 1 0 68 0a34 34 0 1 0-68 0Z"/><path fill="${b}" d="M153 92h14v76h-14ZM122 123h76v14h-76Z"/><path fill="#555d6b" d="M66 214h30v10h-30ZM224 214h30v10h-30Z"/>|<circle cx="160" cy="130" r="9" fill="#20242b"/>`,
    capsule: (a, b) => `<path fill="#1d222b" d="M108 70H212V190H108Z"/>|<path fill="${a}" d="M96 58Q96 42 112 42H208Q224 42 224 58V84H96Z"/><path fill="${a}" d="M96 176H224V200Q224 216 208 216H112Q96 216 96 200Z"/><path fill="${b}" d="M98 84h14v92h-14ZM208 84h14v92h-14Z"/><path fill="${b}" d="M160 96l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3Z"/>|<path d="M118 88h12v84h-12Z" fill="#fff" opacity=".16"/><path d="M96 70h128v5H96ZM96 188h128v5H96Z" fill="#000" opacity=".3"/>`
  };
  A.caseSvg = c => { const [p1, p2, p3] = CS[c.shape](c.col[0], c.col[1]).split('|'); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 34 280 200" width="560" height="400"><defs>${bevel('a', 5, 7, 0.35)}${bevel('b', 2.4, 4, 0.5)}<filter id="ds" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#000" flood-opacity=".5"/></filter></defs><g filter="url(#ds)"><g filter="url(#a)">${p1}</g><g filter="url(#b)">${p2}</g>${p3}</g></svg>`; };
  return A;
})();
