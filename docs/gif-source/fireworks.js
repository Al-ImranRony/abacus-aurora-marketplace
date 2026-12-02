const fireworks = (seed, w, h, bursts, loop) => {
  let s = seed || 1
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const colors = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0', '#f72585', '#b5179e', '#ffbe0b', '#80ffdb']
  let out = ''
  for (let i = 0; i < 3; i++) {
    const c = colors[(i * 3 + seed) % colors.length]
    out += `<rect x="-${w}" y="0" width="${w * 0.35}" height="${h}" fill="url(#beam)" opacity="0.5" transform="skewX(-20)" style="mix-blend-mode:screen"><animate attributeName="x" from="-${w * 0.6}" to="${w * 1.4}" dur="2.6s" begin="${(i * 0.9).toFixed(2)}s" repeatCount="${loop}"/><animate attributeName="fill-opacity" values="0;1;0" dur="2.6s" begin="${(i * 0.9).toFixed(2)}s" repeatCount="${loop}"/></rect>`
    out += `<circle cx="${w / 2}" cy="${h}" r="${h * 0.9}" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;0.08;0" dur="2.4s" begin="${(i * 0.8 + 0.4).toFixed(2)}s" repeatCount="${loop}"/></circle>`
  }
  for (let b = 0; b < bursts; b++) {
    const x = Math.round(w * (0.1 + rnd() * 0.8))
    const y = Math.round(h * (0.12 + rnd() * 0.45))
    const c = colors[Math.floor(rnd() * colors.length)]
    const c2 = colors[Math.floor(rnd() * colors.length)]
    const begin = (rnd() * 2.2).toFixed(2)
    const rise = 0.55
    const d = 1.9
    const radius = Math.round(Math.min(w, h) * (0.12 + rnd() * 0.1))
    out += `<line x1="${x}" y1="${h}" x2="${x}" y2="${h}" stroke="${c}" stroke-width="2" stroke-linecap="round" opacity="0"><animate attributeName="y2" values="${h};${y}" dur="${rise}s" begin="${begin}s" repeatCount="${loop}"/><animate attributeName="y1" values="${h};${y + 40}" dur="${rise}s" begin="${begin}s" repeatCount="${loop}"/><animate attributeName="opacity" values="0;1;0" dur="${rise}s" begin="${begin}s" repeatCount="${loop}"/></line>`
    const start = (Number(begin) + rise).toFixed(2)
    out += `<circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity="0"><animate attributeName="r" values="2;${radius * 0.5};2" dur="0.5s" begin="${start}s" repeatCount="${loop}"/><animate attributeName="opacity" values="0;0.9;0" dur="0.5s" begin="${start}s" repeatCount="${loop}"/></circle>`
    const n = 18
    for (let k = 0; k < n; k++) {
      const a = (Math.PI * 2 * k) / n + rnd() * 0.2
      const dx = Math.round(Math.cos(a) * radius)
      const dy = Math.round(Math.sin(a) * radius)
      const col = k % 2 ? c : c2
      out += `<circle cx="${x}" cy="${y}" r="3" fill="${col}" opacity="0"><animate attributeName="cx" values="${x};${x + dx};${x + dx * 1.1}" keyTimes="0;0.6;1" dur="${d}s" begin="${start}s" repeatCount="${loop}"/><animate attributeName="cy" values="${y};${y + dy};${y + dy * 1.1 + 40}" keyTimes="0;0.6;1" dur="${d}s" begin="${start}s" repeatCount="${loop}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.6;1" dur="${d}s" begin="${start}s" repeatCount="${loop}"/></circle>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff6c2" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${out}</svg>`
}
