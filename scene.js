// 2027 새해 인사: 글자로 그린 해돋이와 양
const FRIEND = document.documentElement.dataset.v === 'friend'
const REC = new URLSearchParams(location.search).has('rec')
const { sin, cos, PI, sqrt, abs, min, max, floor, exp, hypot } = Math
const $ = id => document.getElementById(id)
let seed = 2027
const R = (a = 1, b = 0) => {
  seed = seed + 0x6D2B79F5 | 0
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed)
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
  return b + ((t ^ t >>> 14) >>> 0) / 4294967296 * (a - b)
}
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v
const ease = v => (v = clamp(v), v * v * (3 - 2 * v))
const mix = (a, b, k) => a + (b - a) * k

// ───────── 양 만들기: 점마다 위치·방향·색을 둔다 ─────────
const BODY = 0, HEAD = 1, FRONT = 2, BACK = 3
const pts = []
function add(x, y, z, nx, ny, nz, col, ao = 1, part = BODY, flat = 0) {
  pts.push({ x, y, z, nx, ny, nz, r: col[0], g: col[1], b: col[2], ao, part, flat, d: R(), a: R(2 * PI), q: [0, 0, 0] })
}
function dir() {
  const v = R(1, -1), a = R(2 * PI), q = sqrt(1 - v * v)
  return [cos(a) * q, v, sin(a) * q]
}
function blob(cx, cy, cz, rx, ry, rz, n, col, part, ao = 1, flat = 0) {
  for (let i = 0; i < n; i++) {
    const [a, b, c] = dir(), l = hypot(a / rx, b / ry, c / rz)
    add(cx + a * rx, cy + b * ry, cz + c * rz, a / rx / l, b / ry / l, c / rz / l,
      typeof col === 'function' ? col(a, b, c) : col, ao, part, flat)
  }
}
const WOOL = [255, 246, 232], FACE = [246, 205, 172], COCOA = [104, 66, 56]
const RED = [214, 40, 50], GOLD = [255, 205, 96], INK = [34, 24, 34]
function curl(cx, cy, cz, ux, uy, uz, r, n, part) {
  for (let i = 0; i < n; i++) {
    let [a, b, c] = dir(), k = a * ux + b * uy + c * uz
    if (k < -0.15) { a -= 2 * k * ux; b -= 2 * k * uy; c -= 2 * k * uz; k = -k }
    add(cx + a * r, cy + b * r, cz + c * r, a * .7 + ux * .3, b * .7 + uy * .3, c * .7 + uz * .3, WOOL, .58 + .42 * clamp(k * 1.3), part)
  }
}
blob(0, 0, 0, .8, .58, .54, 5000, WOOL, BODY, .55)
for (let i = 0, N = 84; i < N; i++) {
  const v = 1 - 2 * (i + .5) / N, q = sqrt(1 - v * v), a = i * 2.39996
  const u = [cos(a) * q, v, sin(a) * q]
  curl(u[0] * .84, u[1] * .6, u[2] * .56, ...u, R(.24, .18), 380, BODY)
}
curl(-.98, .12, 0, -1, .2, 0, .17, 500, BODY)
// 머리
const hx = .98, hy = .52
blob(hx, hy, 0, .40, .42, .37, 6500, (a, b, c) => {
  const cheek = hypot(a - .62, b + .22, abs(c) - .68)
  return cheek < .26 ? [250, 146, 138] : FACE
}, HEAD)
blob(hx + .29, hy - .15, 0, .2, .17, .22, 3000, (a, b, c) => {
  if (a > .55 && b > .22 && abs(c) < .42 - (.62 - b) * .5) return [206, 104, 104]
  if (a > .5 && abs(b + .46 - .62 * abs(c)) < .1 && abs(c) < .7) return [134, 72, 70]
  return [255, 224, 198]
}, HEAD)
for (const s of [1, -1]) {
  if (!FRIEND) {
    blob(hx + .305, hy + .11, s * .2, .06, .085, .068, 800, INK, HEAD, 1, 1)
    blob(hx + .36, hy + .145, s * .185, .02, .026, .024, 160, [255, 255, 255], HEAD, 1, 2)
  } else {
    // 선글라스
    blob(hx + .35, hy + .11, s * .185, .05, .125, .165, 1800, (a, b, c) => b > .1 && b < .62 && c * s < -.05 && c * s > -.5 ? [150, 190, 255] : INK, HEAD, 1, 1)
    blob(hx + .12, hy + .15, s * .375, .26, .025, .025, 420, INK, HEAD, 1, 1)
  }
  // 귀와 뿔
  blob(hx - .1, hy + .02, s * .5, .1, .085, .2, 1100, (a, b, c) => a > .45 ? [246, 158, 146] : FACE, HEAD)
  for (let i = 0; i < 3600; i++) {
    const t = R(), a = 1.9 + t * 7.2, rr = mix(.27, .07, t), tube = mix(.088, .03, t)
    const [u, v, w] = dir()
    add(hx - .16 + cos(a) * rr + u * tube, hy + .2 + sin(a) * rr + v * tube, s * (.40 + t * .12) + w * tube,
      u, v, w, sin(a * 9) > .3 ? [170, 104, 52] : [226, 164, 92], 1, HEAD)
  }
}
if (FRIEND) blob(hx + .39, hy + .13, 0, .03, .025, .07, 200, INK, HEAD, 1, 1)
for (let i = 0; i < 15; i++) {
  const a = i * 2.4, q = sqrt((i + .5) / 15) * .95, u = [cos(a) * q * .8 - .28, sqrt(1 - q * q * .8), sin(a) * q]
  const l = hypot(...u)
  curl(hx - .03 + u[0] / l * .34, hy + .02 + u[1] / l * .4, u[2] / l * .3, u[0] / l, u[1] / l, u[2] / l, .135, 260, HEAD)
}
// 다리
for (const [x, part] of [[.46, FRONT], [-.46, BACK]]) for (const s of [1, -1])
  for (let i = 0; i < 1500; i++) {
    const a = R(2 * PI), y = R(-.35, -1.08), hoof = y < -.96
    add(x + cos(a) * .105, y, s * .27 + sin(a) * .105, cos(a), 0, sin(a), hoof ? [62, 38, 36] : COCOA, 1, part)
  }
if (FRIEND) {
  // 빨간 목도리
  for (let i = 0; i < 5200; i++) {
    const a = R(2 * PI), b = R(2 * PI), n = [cos(a) * cos(b), sin(b), sin(a) * cos(b)]
    add(.8 + cos(a) * .37 + n[0] * .1, .13 + cos(a) * -.13 + n[1] * .1, sin(a) * .42 + n[2] * .1, ...n, sin(a * 14) > .55 ? [255, 226, 180] : RED, 1, BODY)
  }
  for (let i = 0; i < 1500; i++) {
    const v = R(), side = R() < .5 ? 1 : -1
    add(1.06 + side * .035 + v * .05, .02 - v * .5, .3 + R(.1, -.1), side, 0, .4, v > .84 ? [255, 226, 180] : RED, 1, BODY)
  }
} else {
  // 복주머니
  const px = 1.1, py = -.2
  blob(px, py, 0, .19, .2, .2, 3000, (a, b, c) => abs(b - .12) < .13 && a > 0 ? GOLD : RED, BODY)
  blob(px - .01, py + .22, 0, .13, .07, .15, 900, RED, BODY)
  blob(px, py + .16, 0, .1, .035, .11, 500, GOLD, BODY)
  for (let i = 0; i < 1500; i++) {
    const a = R(2 * PI), t = R(), s = R() < .5 ? 1 : -1
    add(mix(px, .66, t) + cos(a) * .028, mix(py + .2, .42, t) + sin(a) * .028, s * sin(t * PI / 2) * .5, cos(a), sin(a), 0, GOLD, 1, BODY)
  }
}

// 「복」 글자 모양으로 모일 자리
function shapeWord() {
  const n = 240, c = document.createElement('canvas'); c.width = c.height = n
  const x = c.getContext('2d', { willReadFrequently: true })
  x.font = `700 ${n * .92}px ${FRIEND ? 'Jua' : 'Batang2027'}, serif`
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('복', n / 2, n / 2)
  const d = x.getImageData(0, 0, n, n).data, on = []
  let x0 = n, x1 = 0, y0 = n, y1 = 0
  for (let i = 0; i < n * n; i++) if (d[i * 4 + 3] > 120) {
    const u = i % n, v = floor(i / n); on.push([u, v])
    x0 = min(x0, u); x1 = max(x1, u); y0 = min(y0, v); y1 = max(y1, v)
  }
  const k = 2.1 / max(x1 - x0, y1 - y0)
  for (const p of pts) {
    const [u, v] = on[floor(R(on.length))]
    p.q = [(u + R() - (x0 + x1) / 2) * k, -(v + R() - (y0 + y1) / 2) * k, R(.12, -.12)]
  }
}

// ───────── 화면 칸 ─────────
const CW = 6, CH = 9, RAMP = ' .:-=+*coa#%8@'
const cv = $('cv'), g = cv.getContext('2d')
const layer = document.createElement('canvas'), lg = layer.getContext('2d')
const glyph = [...RAMP].map(ch => {
  const c = document.createElement('canvas'); c.width = CW; c.height = CH
  const x = c.getContext('2d', { willReadFrequently: true })
  x.font = 'bold 10px Menlo, Consolas, monospace'; x.textBaseline = 'middle'; x.textAlign = 'center'
  x.fillStyle = '#fff'; x.fillText(ch, CW / 2, CH / 2 + .5)
  return Float32Array.from(x.getImageData(0, 0, CW, CH).data.filter((_, i) => i % 4 === 3), v => min(1, v / 190))
})
let W, H, tall, img, px, zb, cell, U, cx, feet, hor, sunR, sunY, stars, petals, noise, hill
function refit() {
  const asp = innerWidth / innerHeight
  tall = asp < 1
  H = tall ? 168 : 138
  W = clamp(Math.ceil(asp * H * CH / CW), 60, 440)
  cv.width = layer.width = W * CW; cv.height = layer.height = H * CH
  img = lg.createImageData(cv.width, cv.height); px = new Uint32Array(img.data.buffer)
  zb = new Float32Array(W * H); cell = new Float32Array(W * H * 5)
  const w = cv.width, h = cv.height
  U = min(w * .30, h * (tall ? .165 : .175)); cx = w / 2
  feet = h * (tall ? .765 : .80); hor = floor(H * (tall ? .635 : .66))
  sunR = min(w * .36, h * (tall ? .19 : .24)); sunY = h * (tall ? .525 : .49)
  seed = 77
  stars = Array.from({ length: W * .9 | 0 }, () => [R(W) | 0, R(hor * .75) | 0, R(9)])
  petals = Array.from({ length: tall ? 46 : 90 }, () => [R(W), R(H), R(1, .35), R(6)])
  noise = Float32Array.from({ length: 4096 }, () => R())
  hill = Float32Array.from({ length: W }, (_, c) => {
    const x = (c / W - .5) * (tall ? 1 : W / H * .9)
    return feet / CH - 5 + x * x * 26 + sin(c * .21) * .5 + noise[c] * 1.3
  })
}
function put(c, r, z, R_, G, B, light, solid) {
  if (c < 0 || r < 0 || c >= W || r >= H) return
  const i = r * W + c
  if (z >= zb[i]) return
  zb[i] = z
  const o = i * 5
  const k = solid > 0 ? light : 1
  cell[o] = R_ * k; cell[o + 1] = G * k; cell[o + 2] = B * k; cell[o + 3] = light; cell[o + 4] = solid
}

// ───────── 시간표 ─────────
const END = 22
const WORD = 13.2                                   // 「복」으로 모이는 때
let wordAt = WORD, hopAt = 5.6, yaw = 0, yawV = 0
const wordK = t => { const s = t - wordAt; return s < 0 || s > 5.4 ? 0 : min(ease(s / 1.5), ease((5.4 - s) / 1.5)) }
const bowK = t => FRIEND ? 0 : ease((t - 5.4) / 1.3) * ease((9.6 - t) / 1.4)

function draw(t) {
  const p = ease((t + 1.6) / 7.2), w = cv.width, h = cv.height
  // 하늘
  const s = g.createLinearGradient(0, 0, 0, hor * CH)
  const stop = (o, a, b) => s.addColorStop(o, `rgb(${a.map((v, i) => mix(v, b[i], p) | 0)})`)
  stop(0, [13, 17, 46], [22, 48, 112]); stop(.38, [33, 31, 78], [84, 84, 150])
  stop(.7, [84, 50, 98], [222, 128, 132]); stop(1, [186, 88, 92], [255, 196, 122])
  g.fillStyle = s; g.fillRect(0, 0, w, h)
  const sy = mix(hor * CH + sunR * .62, sunY, p)
  const gl = g.createRadialGradient(cx, sy, sunR * .7, cx, sy, sunR * 2.3)
  gl.addColorStop(0, `rgba(255,190,110,${.35 + .4 * p})`); gl.addColorStop(.4, `rgba(255,150,110,${.12 + .14 * p})`); gl.addColorStop(1, 'rgba(255,130,110,0)')
  g.fillStyle = gl; g.fillRect(0, 0, w, h)

  zb.fill(1e9); cell.fill(0)
  // 별
  for (const [c, r, q] of stars) put(c, r, 9e8, 235, 238, 255, (.5 + .35 * sin(t * 1.6 + q)) * (1 - p * .75), 0)
  // 해
  const c0 = floor((cx - sunR) / CW), c1 = floor((cx + sunR) / CW)
  for (let r = max(0, floor((sy - sunR) / CH)); r < hor; r++) for (let c = c0; c <= c1; c++) {
    const dx = (c + .5) * CW - cx, dy = (r + .5) * CH - sy, d = hypot(dx, dy) / sunR
    if (d > 1) continue
    const v = clamp(dy / sunR * .5 + .5), n = noise[(r * 31 + c * 7 + floor(t * 3 + noise[(r * 13 + c) & 4095] * 9)) & 4095]
    put(c, r, 8e8, 255, mix(232, 124, v), mix(156, 72, v), 1 + n * .16, .86)
  }
  // 구름 띠
  for (let k = 0; k < 6; k++) {
    const side = k % 2 ? 1 : -1, y = hor - 7 - k * 6.2, len = W * (.2 + noise[k + 5] * .16), mx = W / 2 + side * W * (.36 + noise[k] * .16) + sin(t * .12 + k) * 3
    for (let c = floor(mx - len); c < mx + len; c++) for (let r = -2; r <= 2; r++) {
      const e = 1 - ((c - mx) / len) ** 2 - (r / 2.3 + .2 * sin(c * .3 + k)) ** 2
      if (e > 0 && hypot((c + .5) * CW - cx, (floor(y + r) + .5) * CH - sy) > sunR) put(c, floor(y + r), 7e8, 255, mix(130, 206, p), mix(140, 178, p), .28 + e * .42, 0)
    }
  }
  // 먼 산
  for (let c = 0; c < W; c++) {
    const x = abs(c / W - .5) * 2
    for (const [k, amp, col, far] of [[0, 15, [122, 78, 120], 6e8], [1, 9, [78, 58, 104], 5e8]]) {
      const m = amp * clamp((x - .28 + k * .06) * 1.7) * (.72 + .28 * sin(c * .17 + k * 2 + (c > W / 2 ? 2 : 0)) + .12 * sin(c * .47 + k))
      for (let r = max(0, floor(hor - m)); r < hor; r++) put(c, r, far, mix(col[0] * .62, col[0] * 1.35, p), mix(col[1] * .6, col[1] * 1.3, p), mix(col[2] * .75, col[2] * 1.15, p), .85 + noise[(r * 91 + c * 3) & 4095] * .16, .85)
    }
  }
  // 바다와 햇빛 길
  for (let r = hor; r < H; r++) {
    const q = (r - hor) / (H - hor), half = sunR / CW * (.34 + q * 1.1)
    for (let c = 0; c < W; c++) {
      if (r > hill[c] + 1) continue
      const wv = sin(c * .22 + r * 2.1 + t * 1.1) + sin(c * .09 - r * 1.3 - t * .8) + noise[(r * 57 + (c >> 1)) & 4095] * 1.6 - .6
      const path = exp(-((((c + .5) - W / 2) / half) ** 2)) * (.35 + .65 * p)
      const lit = clamp(wv * .55 * (.4 + path * 1.5))
      put(c, r, 4e8, mix(mix(44, 84, p), 255, lit * path + path * .3), mix(mix(40, 92, p), 196, lit * path + path * .22), mix(mix(82, 140, p), 128, lit * path), .72 + lit * .42, .74)
    }
  }
  // 언덕
  for (let c = 0; c < W; c++) for (let r = max(0, floor(hill[c])); r < H; r++) {
    const d = r - hill[c], n = noise[(r * 131 + c * 17) & 4095], k = exp(-d / 5), dk = clamp(d / 34)
    const L = mix(.55, .95, p)
    put(c, r, 3e8, mix(66, 26, dk) * L + k * 150 * p, mix(108, 50, dk) * L + k * 74 * p, mix(74, 50, dk) * L + k * 8, .74 + n * .34, .62)
  }
  // 양 그림자
  const wk = wordK(t)
  for (let c = 0; c < W; c++) for (let r = floor(feet / CH) - 3; r < feet / CH + 5; r++) {
    const e = 1 - (((c + .5) * CW - cx) / (U * 1.12)) ** 2 - (((r + .5) * CH - feet) / (U * .16)) ** 2
    if (e > 0 && r < H && r >= hill[c]) { const o = (r * W + c) * 5, m = 1 - .5 * min(1, e * 2) * (1 - wk); cell[o] *= m; cell[o + 1] *= m; cell[o + 2] *= m }
  }
  sheep(t, p, wk)
  // 점 사이에 뚫린 칸 메우기
  if (wk < 1) for (let k = 0; k < 2; k++) for (let i = W + 1; i < W * (H - 1) - 1; i++) {
    let n = 0, a = 0, b = 0, c = 0, l = 0, zs = 0
    for (const j of [i - 1, i + 1, i - W, i + W]) if (zb[j] < 50 && zb[j] < zb[i] - .16) { const o = j * 5; n++; a += cell[o]; b += cell[o + 1]; c += cell[o + 2]; l += cell[o + 3]; zs += zb[j] }
    if (n > 2) { const o = i * 5; zb[i] = zs / n; cell[o] = a / n; cell[o + 1] = b / n; cell[o + 2] = c / n; cell[o + 3] = l / n; cell[o + 4] = .74 }
  }
  // 매화 꽃잎
  for (const [x, y, v, q] of petals) {
    const r = (y + t * v * 7) % H, c = (x + t * v * 4 + sin(t * v + q) * 5) % W
    put(floor(c + W) % W, floor(r), 2, 255, 176 + 40 * sin(q), 190, (.6 + v * .4) * (.45 + .55 * p), 0)
  }
  paint()
  g.drawImage(layer, 0, 0)
}

function sheep(t, p, wk) {
  const hop = t - hopAt, air = FRIEND ? (hop > 0 && hop < 1.6 ? abs(sin(hop / .8 * PI)) * .42 : 0) : 0
  const spin = FRIEND ? ease((hop - .1) / 1.4) * 2 * PI : 0
  const ang = 1.06 + .3 * sin(t * .55 - .6) + yaw + (hop < 2 ? spin : 0), cs = cos(ang), sn = sin(ang)
  const bow = bowK(t), hb = -.78 * bow + .05 * sin(t * 1.7), ch = cos(hb), sh = sin(hb), bb = -.15 * bow, cb = cos(bb), sb = sin(bb)
  const breathe = 1 + .012 * sin(t * 2.2), D = 7.5, F = U * D, warm = .25 + .75 * p
  const mid = feet - U * 1.06
  for (let i = 0; i < pts.length; i++) {
    const o = pts[i]
    let { x, y, z, nx, ny } = o
    if (o.part === HEAD) {                             // 목을 중심으로 고개 숙이기
      const a = x - .72, b = y - .28
      x = .72 + a * ch - b * sh; y = .28 + a * sh + b * ch
      const k = nx * ch - ny * sh; ny = nx * sh + ny * ch; nx = k
    }
    if (o.part === FRONT) y = -1.08 + (y + 1.08) * (1 - .3 * bow)
    else if (o.part !== BACK) {
      const a = x + .5, b = y + .3
      x = -.5 + a * cb - b * sb; y = -.3 + (a * sb + b * cb) * breathe
    }
    x -= .16
    let X = x * cs - z * sn, Z = x * sn + z * cs, Y = y + air
    const NX = nx * cs - o.nz * sn, NZ = nx * sn + o.nz * cs
    let L, r = o.r, gg = o.g, b = o.b, solid = .74
    if (o.flat) L = o.flat === 2 ? 1.2 : .9
    else {
      const key = max(0, NX * -.42 + ny * .6 + NZ * .68), rim = (1 - abs(NZ)) ** 2 * warm
      L = (.44 + .3 * p + key * .42) * o.ao + rim * .16
      r = r * mix(.82, 1, p) + rim * 60; gg = gg * mix(.78, .97, p) + rim * 8; b = b * mix(1, .93, p)
      if (NZ < 0 && wk === 0) continue
    }
    if (wk > 0) {                                      // 흩어졌다가 「복」으로
      const e = ease(wk * 1.5 - o.d * .5), sw = sin(e * PI) * (.5 + o.d * 1.1)
      X = mix(X, o.q[0], e) + cos(o.a + e * 3) * sw
      Y = mix(Y, o.q[1] + .2, e) + sin(o.a + e * 3) * sw * .8
      Z = mix(Z, o.q[2] + .3, e) + sin(o.a) * sw * .5
      const edge = .9 + o.q[2] * 1.6
      r = mix(r, 206, e); gg = mix(gg, 30, e); b = mix(b, 44, e); L = mix(L, edge, e)
    }
    const dp = D - Z, k = F / dp
    put(floor((cx + X * k) / CW), floor((mid - Y * k) / CH), dp, r, gg, b, L, solid)
  }
}

function paint() {
  px.fill(0)
  const w = W * CW
  for (let i = 0; i < W * H; i++) {
    const o = i * 5, light = cell[o + 3]
    if (light <= 0) continue
    const m = glyph[clamp(floor(light * 11), 1, RAMP.length - 1)], so = cell[o + 4]
    const r = cell[o], gg = cell[o + 1], b = cell[o + 2]
    let q = floor(i / W) * CH * w + i % W * CW
    for (let y = 0, j = 0; y < CH; y++, q += w - CW) for (let x = 0; x < CW; x++, j++, q++) {
      const a = m[j]
      if (so > 0) {
        const k = so + (1.06 - so) * a
        px[q] = 255 << 24 | min(255, b * k) << 16 | min(255, gg * k) << 8 | min(255, r * k)
      } else if (a > .04) px[q] = a * min(1, light * 1.25) * 255 << 24 | min(255, b) << 16 | min(255, gg) << 8 | min(255, r)
    }
  }
  lg.putImageData(img, 0, 0)
}

// ───────── 글 ─────────
function words(t) {
  document.querySelectorAll('[data-at]').forEach(el => {
    const k = ease((t - el.dataset.at) / 1.2)
    el.style.opacity = k; el.style.transform = `translateY(${(1 - k) * .5}em)`
  })
}

// ───────── 음악: 석별의 정(전래 곡)을 가야금 뜯는 소리로 ─────────
const BEAT = FRIEND ? .325 : .615
const A = [['C4', 1], ['F4', 1.5], ['F4', .5], ['F4', 1], ['A4', 1], ['G4', 1.5], ['F4', .5], ['G4', 1], ['A4', 1], ['F4', 1.5], ['F4', .5], ['A4', 1], ['C5', 1], ['D5', 3], ['D5', 1],
  ['C5', 1.5], ['A4', .5], ['A4', 1], ['F4', 1], ['G4', 1.5], ['F4', .5], ['G4', 1], ['A4', 1], ['F4', 1.5], ['D4', .5], ['D4', 1], ['C4', 1], ['F4', 3]]
const B2 = [['D5', 1], ['C5', 1.5], ['A4', .5], ['A4', 1], ['F4', 1], ['G4', 1.5], ['F4', .5], ['G4', 1], ['D5', 1], ['C5', 1.5], ['A4', .5], ['A4', 1], ['C5', 1], ['D5', 3], ['F5', 1], ...A.slice(15)]
const MIDI = { C4: 60, D4: 62, F4: 65, G4: 67, A4: 69, C5: 72, D5: 74, F5: 77 }
const CH1 = [[41, 57, 60, 65], [36, 55, 60, 64], [41, 57, 60, 65], [46, 58, 62, 65], [41, 57, 60, 65], [36, 55, 58, 64], [38, 57, 58, 64], [41, 57, 60, 65]]
const LOOP = 64 * BEAT
function band(ac) {
  const sr = ac.sampleRate, out = ac.createGain(), wet = ac.createGain(), rv = ac.createConvolver(), cp = ac.createDynamicsCompressor()
  const ir = ac.createBuffer(2, sr * 2, sr)
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < d.length; i++) { lp += ((R(1, -1)) - lp) * .35; d[i] = lp * exp(-i / sr * 3.2) } }
  rv.buffer = ir; wet.gain.value = .5; out.gain.value = .85
  out.connect(cp); out.connect(rv).connect(wet).connect(cp); const vol = ac.createGain(); vol.gain.value = .32; cp.connect(vol).connect(ac.destination)   // 기본 소리 크기
  const made = {}
  const string = m => made[m] ||= (() => {
    const f = 440 * 2 ** ((m - 69) / 12), n = Math.round(sr / f), len = floor(sr * 2.6), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0)
    let lp = 0
    for (let i = 0; i < n; i++) { lp += (R(1, -1) - lp) * .5; d[i] = lp }
    const pick = floor(n * .17); for (let i = n - 1; i >= pick; i--) d[i] -= d[i - pick] * .8
    const damp = m < 55 ? .4985 : .4972
    for (let i = n; i < len; i++) d[i] = (d[i - n] + d[i - n + 1 < i ? i - n + 1 : i - n]) * damp
    let pk = 0; for (const v of d) pk = max(pk, abs(v)); for (let i = 0; i < len; i++) d[i] *= min(1, (len - i) / 4000) / pk
    return { b, rate: f / (sr / (n - .5)) }
  })()
  const pluck = (t, m, v, long = 0) => {
    const s = ac.createBufferSource(), a = ac.createGain(), k = string(m)
    s.buffer = k.b; s.playbackRate.setValueAtTime(k.rate, t); a.gain.value = v
    if (long) for (let i = 0; i < 26; i++) s.playbackRate.linearRampToValueAtTime(k.rate * (1 + .007 * sin(i * .95) * min(1, i / 8)), t + .3 + i * .032)
    s.connect(a).connect(out); s.start(t)
  }
  const tick = (t, v) => {
    const b = ac.createBuffer(1, sr * .09, sr), d = b.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = R(1, -1) * exp(-i / sr * 60)
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain()
    f.type = 'bandpass'; f.frequency.value = 1500; s.buffer = b; a.gain.value = v; s.connect(f).connect(a).connect(out); s.start(t)
  }
  const play = t0 => {
    let b = 0
    ;[A, B2].forEach((mel, v) => {
      for (const [n, l] of mel) {
        const m = MIDI[n], t = t0 + b * BEAT
        if (!FRIEND && l >= 1.5) pluck(max(0, t - .085), m - (m === 65 ? 3 : 2), .13)
        pluck(t, m, .5, l >= 1.5); if (v) pluck(t + .012, m + 12, .13)
        b += l
      }
      CH1.forEach((c, i) => {
        const s = t0 + (v * 32 + 1 + i * 4) * BEAT
        if (FRIEND) { pluck(s, c[0] + 12, .42); pluck(s + 2 * BEAT, c[0] + 12, .34); for (const q of [1, 3]) { for (const m of c.slice(1)) pluck(s + q * BEAT, m, .13); tick(s + q * BEAT, .5) } }
        else { pluck(s, c[0], .4); if (i < 7) c.slice(1).forEach((m, q) => pluck(s + (q + 1) * BEAT, m, .19)); else pluck(s + BEAT, 60, .16) }
      })
    })
  }
  return { play, out }
}

// ───────── 돌리기 ─────────
let T = 0, ac = null, going = false
function hit() { if (T > 6.5 && T > wordAt + 5.4 || T > 6.5 && T < wordAt - .5) { wordAt = T; if (FRIEND) hopAt = T + 5.5 } }
async function begin() {
  if (going) return
  going = true; T = 0; $('go').hidden = true; $('snd').hidden = false
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)()
    ac.resume()
    const b = band(ac); let next = ac.currentTime + .5
    const pump = () => { if (ac.currentTime > next - 2) { b.play(next); next += LOOP + BEAT } }
    pump(); setInterval(pump, 700)
  } catch { $('snd').hidden = true }
}
if (!REC) {
  $('go').onclick = begin
  $('snd').onclick = () => { const on = ac.state === 'running'; on ? ac.suspend() : ac.resume(); $('snd').textContent = on ? '소리 켜기' : '소리 끄기'; $('snd').dataset.off = on ? 1 : '' }
  document.addEventListener('visibilitychange', () => { if (ac && !$('snd').dataset.off) document.hidden ? ac.suspend() : ac.resume() })
  let drag = null
  cv.onpointerdown = e => { drag = { x: e.clientX, m: 0 }; cv.setPointerCapture(e.pointerId) }
  cv.onpointermove = e => { if (!drag) return; const d = e.clientX - drag.x; drag.x = e.clientX; drag.m += abs(d); yaw -= d * .009; yawV = -d * .3 }
  cv.onpointerup = () => { if (drag && drag.m < 8) going ? hit() : begin(); drag = null }
  cv.onpointercancel = () => drag = null
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(refit, 150) })
  let last = 0
  const loop = ms => {
    const dt = min(.05, (ms - last) / 1000); last = ms; idle += dt
    if (going) T += dt
    if (!drag) { yaw += yawV * dt; yawV *= exp(-dt * 2); yaw *= exp(-dt * .35) }
    draw(going ? T : -.6 + .0001 * idle); words(going ? T : -1)
    requestAnimationFrame(loop)
  }
  let idle = 0
  Promise.race([document.fonts.load(`700 40px ${FRIEND ? 'Jua' : 'Batang2027'}`, '복'), new Promise(r => setTimeout(r, 2500))]).finally(() => { refit(); shapeWord(); requestAnimationFrame(loop) })
} else {
  // 영상으로 뽑을 때: 시각을 넣으면 그 장면을 그린다
  $('go').hidden = true
  window.ready = document.fonts.load(`700 40px ${FRIEND ? 'Jua' : 'Batang2027'}`, '복').then(() => document.fonts.ready).then(() => { refit(); shapeWord() })
  window.frame = t => { draw(t); words(t) }
  window.sound = async sec => {
    const oc = new OfflineAudioContext(2, sec * 44100, 44100); band(oc).play(.5)
    const b = await oc.startRendering(), n = b.length, o = new Int16Array(n * 2), l = b.getChannelData(0), r = b.getChannelData(1)
    for (let i = 0; i < n; i++) { const f = min(1, (n - i) / 44100 / 1.6); o[i * 2] = clamp(l[i] * f, -1, 1) * 32767; o[i * 2 + 1] = clamp(r[i] * f, -1, 1) * 32767 }
    let s = ''; const u = new Uint8Array(o.buffer); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192))
    return btoa(s)
  }
}
