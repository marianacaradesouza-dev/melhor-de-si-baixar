/* ---------- a caveira fazendo cada exercício: peças do desenho dela + braços, pernas e aparelhos no mesmo traço ---------- */
const CV = (() => {
const COR = { creme: '#f0cea9', longe: '#d4ad89', linha: '#1e0b0e', sombra: '#4c0c18', metal: '#c3bcb6', disco: '#4a4046', ferro: '#978d93', pad: '#d09049', corda: '#f3ead9', faixa: '#f2b33d', agua: '#3f86ad', mato: '#4f7a47' };
const F = 415, TORSO = 92, BR = 56, AB = 50, COXA = 70, CANELA = 64;
const rad = g => g * Math.PI / 180;
const vai = (p, g, l) => [p[0] + Math.sin(rad(g)) * l, p[1] + Math.cos(rad(g)) * l];
const mais = (p, x, y) => [p[0] + x, p[1] + y];
const meio = (a, b, k = .5) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const n1 = v => Math.round(v * 10) / 10;
const pt = p => n1(p[0]) + ' ' + n1(p[1]);
const forma = (d, cor, w = 5) => `<path d="${d}" fill="${cor}" stroke="${COR.linha}" stroke-width="${w}" stroke-linejoin="round"/>`;
const traco = (d, w, cor) => `<path d="${d}" fill="none" stroke="${COR.linha}" stroke-width="${w + 9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bola = (p, r, cor, w = 5) => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" fill="${cor}" stroke="${COR.linha}" stroke-width="${w}"/>`;
const linha = (a, b, w, cor) => traco(`M${pt(a)}L${pt(b)}`, w, cor);
const caixa = (x, y, w, h, cor, r = 6) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" fill="${cor}" stroke="${COR.linha}" stroke-width="5"/>`;
function osso(a, b, w, cor) {
  const g = Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI;
  const nos = [a, b].flatMap(p => [vai(p, g + 90, w * .3), vai(p, g - 90, w * .3)]);
  const camada = (extra, c) => `<path d="M${pt(a)}L${pt(b)}" stroke="${c}" stroke-width="${w + extra}" stroke-linecap="round"/>` + nos.map(p => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(w * .52 + extra / 2)}" fill="${c}"/>`).join('');
  return camada(9, COR.linha) + camada(0, cor);
}
// cotovelo ou joelho: acha o ponto do meio pra ponta chegar no alvo
function dobra(a, alvo, l1, l2, s) {
  const dx = alvo[0] - a[0], dy = alvo[1] - a[1];
  const d = Math.max(Math.abs(l1 - l2) + .5, Math.min(Math.hypot(dx, dy), l1 + l2 - .5)), base = Math.atan2(dx, dy) * 180 / Math.PI;
  const m = vai(a, base + s * Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * 180 / Math.PI, l1);
  return [m, vai(a, base, d)];
}
function membro(raiz, spec, l1, l2, dx = 0, dy = 0) {
  if (Array.isArray(spec)) { const m = vai(raiz, spec[0], l1); return [m, vai(m, spec[1], l2)]; }
  return dobra(raiz, mais(spec.p, dx, dy), l1, l2, spec.s);
}
const punho = (p, cor) => bola(p, 10, cor) + `<path d="M${n1(p[0] + 2)} ${n1(p[1] - 3)}h7M${n1(p[0] + 2)} ${n1(p[1] + 4)}h7" stroke="${COR.linha}" stroke-width="2.5" stroke-linecap="round"/>`;
const pe = (a, g, cor) => `<g transform="translate(${pt(a)}) rotate(${n1(g)})">${forma('M-12 -2Q-11 -13 4 -10L30 -2Q40 4 36 12Q33 17 24 16L-6 16Q-17 14 -12 -2Z', cor)}<path d="M25 9l1 6M17 9l1 6" stroke="${COR.linha}" stroke-width="2.5" stroke-linecap="round"/></g>`;
const sombra = (x, rx, y = F + 4) => `<ellipse cx="${n1(x)}" cy="${y}" rx="${rx}" ry="15" fill="${COR.sombra}"/>`;
const imgCranio = () => '<image href="caveira/cranio.png" width="121" height="120"/>';
const imgTronco = () => '<image href="caveira/tronco.png" width="124" height="65"/>';

/* ----- de lado ----- */
function lado(p) {
  const t = p.t, h = p.n ? vai(p.n, t + 180, TORSO) : p.h, neck = vai(h, t, TORSO), ombro = vai(h, t, 78);
  const e = p.e || 1, [cn, mn] = membro(ombro, p.na, BR * e, AB * e), [cf, mf] = membro(mais(ombro, 9, -3), p.fa || p.na, BR * e, AB * e, p.fa ? 0 : 9, p.fa ? 0 : -3);
  const [jn, an] = membro(h, p.nl, COXA, CANELA), [jf, af] = membro(mais(h, 11, -3), p.fl || p.nl, COXA, CANELA, p.fl ? 0 : 13, p.fl ? 0 : -4);
  const giro = 180 - t + (p.hd || 0), cab = vai(vai(neck, t, 4), 180 - giro, 44);
  const sobe = 22 * Math.pow(Math.abs(Math.sin(rad(t))), 4);
  cab[1] -= sobe;
  const J = { h, neck, ombro, mn, mf, cn, cf, jn, jf, an, af, cab, giro, t };
  const gt = (Math.atan2(neck[1] - h[1], neck[0] - h[0]) - Math.atan2(-7, -92)) * 180 / Math.PI;
  const pn = p.pn || 0, pf = p.pf ?? pn;
  const pernaN = osso(h, jn, 17, COR.creme) + osso(jn, an, 14, COR.creme) + (p.sempe ? '' : pe(an, pn, COR.creme));
  return {
    J,
    longe: osso(mais(h, 11, -3), jf, 16, COR.longe) + osso(jf, af, 13, COR.longe) + pe(af, pf, COR.longe) + osso(mais(ombro, 9, -3), cf, 13, COR.longe) + osso(cf, mf, 11, COR.longe) + punho(mf, COR.longe),
    corpo: (p.lf ? '' : pernaN)
      + `<g transform="translate(${pt(h)}) rotate(${n1(gt)}) translate(-100 -42)">${imgTronco()}</g>`
      + `<g transform="translate(${pt(mais(vai(neck, t, 3), 0, -sobe))}) rotate(${n1(giro)}) translate(-64 -98)">${imgCranio()}</g>`
      + (p.lf ? pernaN : ''),
    perto: osso(ombro, cn, 14, COR.creme) + osso(cn, mn, 12, COR.creme) + punho(mn, COR.creme),
    sx: (h[0] + an[0] + neck[0]) / 3
  };
}

/* ----- de frente (e de costas) ----- */
function caveiraFrente(c, costas) {
  if (costas) return `<g transform="translate(${pt(c)})">${forma('M-50 -8C-50 -66 50 -66 50 -8C50 16 38 30 22 33Q14 46 0 46Q-14 46 -22 33C-38 30 -50 16 -50 -8Z', COR.creme, 6)}<path d="M0 -50l6 12l-9 10l7 11l-4 10M-36 14q10 8 20 6M36 14q-10 8 -20 6" fill="none" stroke="${COR.linha}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/></g>`;
  return `<g transform="translate(${pt(c)})">${forma('M-50 -6C-50 -64 50 -64 50 -6C50 12 43 21 33 25L31 43Q30 52 20 52L-20 52Q-30 52 -31 43L-33 25C-43 21 -50 12 -50 -6Z', COR.creme, 6)}${
    `<ellipse cx="-20" cy="-4" rx="13.5" ry="15.5" fill="${COR.linha}"/><ellipse cx="20" cy="-4" rx="13.5" ry="15.5" fill="${COR.linha}"/><path d="M0 11l8 15q-8 5-16 0Z" fill="${COR.linha}"/><path d="M-21 37h42M-12 37v11M0 37v12M12 37v11" stroke="${COR.linha}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`}</g>`;
}
function frente(p) {
  const [x, y] = p.h, neck = [x, y - TORSO], J = { h: p.h, neck, t: 180 };
  const esp = s => typeof s === 'undefined' ? s : Array.isArray(s) ? [-s[0], -s[1]] : { p: [2 * x - s.p[0], s.p[1]], s: -s.s };
  const od = [x + 34, y - 76], oe = [x - 34, y - 76], qd = [x + 17, y + 4], qe = [x - 17, y + 4];
  const e = p.e || 1, [c1, m1] = membro(od, p.na, BR * e, AB * e), [c2, m2] = membro(oe, p.fa || esp(p.na), BR * e, AB * e);
  const [j1, a1] = membro(qd, p.nl, COXA, CANELA), [j2, a2] = membro(qe, p.fl || esp(p.nl), COXA, CANELA);
  const peF = (a, s) => `<g transform="translate(${pt(a)}) scale(${s} 1)">${forma('M-9 -6Q2 -12 12 -2Q22 6 18 13Q14 17 -2 16Q-13 14 -9 -6Z', COR.creme)}<path d="M9 9l1 6M2 10l1 6" stroke="${COR.linha}" stroke-width="2.5" stroke-linecap="round"/></g>`;
  let tronco = linha(mais(neck, 0, -6), [x, y], 14, COR.creme) + [[14, 27], [30, 34], [46, 32], [61, 24]].map(([d, w]) => traco(`M${x - 3} ${neck[1] + d}Q${x - w - 4} ${neck[1] + d - 4} ${x - w} ${neck[1] + d + 11}`, 8, COR.creme) + traco(`M${x + 3} ${neck[1] + d}Q${x + w + 4} ${neck[1] + d - 4} ${x + w} ${neck[1] + d + 11}`, 8, COR.creme)).join('')
    + linha(oe, od, 11, COR.creme) + forma(`M${x - 27} ${y - 14}Q${x} ${y - 4} ${x + 27} ${y - 14}Q${x + 32} ${y + 8} ${x + 14} ${y + 14}L${x} ${y + 6}L${x - 14} ${y + 14}Q${x - 32} ${y + 8} ${x - 27} ${y - 14}Z`, COR.creme);
  Object.assign(J, { od, oe, mn: m1, mf: m2, cn: c1, cf: c2, jn: j1, jf: j2, an: a1, af: a2, cab: [x, neck[1] - 46], ombro: [x, y - 76] });
  const perna = (q, j, a, s) => osso(q, j, 16, COR.creme) + osso(j, a, 13, COR.creme) + peF(a, s);
  const braco = (o, c, m) => osso(o, c, 13, COR.creme) + osso(c, m, 11, COR.creme) + punho(m, COR.creme);
  const cabeca = caveiraFrente(J.cab, p.costas);
  return { J, longe: '', corpo: perna(qd, j1, a1, 1) + perna(qe, j2, a2, -1) + tronco + cabeca, perto: braco(od, c1, m1) + braco(oe, c2, m2), sx: x };
}

/* ----- aparelhos. Camadas: a = atrás de tudo, m = na frente do corpo e atrás do braço, f = por cima; g = mãos que seguram (desenhadas por cima) ----- */
const anilha = (p, rx, ry) => `<ellipse cx="${n1(p[0])}" cy="${n1(p[1])}" rx="${rx}" ry="${ry}" fill="${COR.disco}" stroke="${COR.linha}" stroke-width="5"/><ellipse cx="${n1(p[0])}" cy="${n1(p[1])}" rx="${n1(rx * .45)}" ry="${n1(ry * .45)}" fill="${COR.ferro}" stroke="${COR.linha}" stroke-width="3"/>`;
// barra em 3/4: a anilha de lá fica atrás do corpo, a de cá na frente
const barra = (q, r = 30, ez) => ({ a: J => { const c = q(J), f = mais(c, 40, -17); return linha(c, f, 6, COR.metal) + anilha(f, r * .42, r); },
  m: J => { const c = q(J), f = mais(c, -40, 17); return ez ? traco(`M${pt(f)}L${pt(meio(f, c, .6))}l5 6l8 -12L${pt(c)}`, 6, COR.metal) : linha(f, c, 6, COR.metal); },
  f: J => anilha(mais(q(J), -40, 17), r * .42, r) });
const barraF = (q, meia = 92, r = 28) => ({ f: J => { const c = q(J); return linha(mais(c, -meia, 0), mais(c, meia, 0), 6, COR.metal) + anilha(mais(c, -meia, 0), r * .42, r) + anilha(mais(c, meia, 0), r * .42, r); }, g: ['mn', 'mf'] });
const halter1 = (p, g = -21) => `<g transform="translate(${pt(p)}) rotate(${n1(g)})">${linha([-14, 0], [14, 0], 6, COR.metal)}${[-18, 18].map(x => caixa(x - 6, -14, 12, 28, COR.disco, 4)).join('')}</g>`;
// pegada neutra: o cabo fica atravessado em relação ao antebraço
const atravessado = (c, m) => Math.atan2(m[1] - c[1], m[0] - c[0]) * 180 / Math.PI + 90;
const halteres = { a: J => halter1(J.mf), f: J => halter1(J.mn), g: ['mn'] };
const martelos = { a: J => halter1(J.mf, atravessado(J.cf, J.mf)), f: J => halter1(J.mn, atravessado(J.cn, J.mn)), g: ['mn'] };
const halter = q => ({ f: J => halter1(q(J)), g: ['mn', 'mf'] });
const kettle = (q = J => J.mn) => ({ f: J => { const p = q(J); return traco(`M${n1(p[0] - 14)} ${n1(p[1] + 18)}q-4 -26 14 -24q18 -2 14 24`, 6, COR.ferro) + bola(mais(p, 0, 33), 21, COR.disco); }, g: ['mn'] });
const disco = (q, r = 25) => ({ f: J => { const p = q(J); return bola(p, r, COR.disco) + bola(p, 8, COR.ferro, 3); } });
const cabo = (roda, q = J => J.mn, corda, atras) => {
  const fio = J => { const p = q(J), d = Math.hypot(p[0] - roda[0], p[1] - roda[1]) || 1, u = [(p[0] - roda[0]) / d, (p[1] - roda[1]) / d];
    const no = corda ? mais(p, -u[0] * 30, -u[1] * 30) : p, linhaFio = `M${pt(roda)}L${pt(no)}`;
    return `<path d="${linhaFio}" stroke="${COR.linha}" stroke-width="7"/><path d="${linhaFio}" stroke="${COR.corda}" stroke-width="3"/>`
      + (corda ? [-1, 1].map(l => { const fim = mais(p, u[0] * 14 - u[1] * 13 * l, u[1] * 14 + u[0] * 13 * l); return linha(no, fim, 6, COR.faixa) + bola(fim, 7, COR.disco, 4); }).join('') + bola(no, 7, COR.metal, 4) : ''); };
  const alca = J => corda ? '' : linha(mais(q(J), -13, 4), mais(q(J), 13, -4), 7, COR.metal);
  return { a: J => { const lx = roda[0] > 250 ? roda[0] + 16 : roda[0] - 16; return caixa(lx - 9, 40, 18, F - 40, COR.ferro) + caixa(lx - 20, F - 80, 40, 80, COR.disco) + linha([lx, roda[1]], roda, 6, COR.ferro) + bola(roda, 11, COR.metal) + (atras ? fio(J) : ''); },
    f: J => (atras ? '' : fio(J)) + alca(J), g: ['mn'] };
};
const faixa = (de, q = J => J.mn) => ({ f: J => traco(`M${pt(typeof de === 'function' ? de(J) : de)}L${pt(q(J))}`, 6, COR.faixa) });
const poste = (x, y1, y2 = F) => ({ a: () => caixa(x - 8, y1, 16, y2 - y1, COR.ferro) });
const banco = (x1, x2, y) => ({ a: () => caixa(x1 + 18, y + 14, 14, F - y - 14, COR.ferro, 3) + caixa(x2 - 32, y + 14, 14, F - y - 14, COR.ferro, 3) + caixa(x1, y, x2 - x1, 18, COR.pad, 9) });
const tabua = (a, b, w = 17) => ({ a: () => linha(a, b, w, COR.pad) });
const pernaBanco = (x, y) => ({ a: () => caixa(x - 7, y, 14, F - y, COR.ferro, 3) });
const assento = (x, y, costas = true) => ({ a: () => caixa(x - 8, y + 14, 16, F - y - 14, COR.ferro, 3) + caixa(x - 34, y, 68, 17, COR.pad, 8) + (costas ? caixa(x - 46, y - 100, 17, 104, COR.pad, 8) : '') + caixa(x - 40, F - 12, 80, 12, COR.ferro, 4) });
const barraFixa = (x, y) => ({ a: () => caixa(x + 66, y - 24, 14, F - y + 24, COR.ferro, 3) + linha([x + 36, y - 16], [x + 72, y - 16], 9, COR.metal), m: () => linha([x - 36, y + 16], [x + 36, y - 16], 10, COR.metal) + bola([x - 36, y + 16], 7, COR.disco, 4), g: ['mn'] });
const barraAlta = (y, x1 = 130, x2 = 370) => ({ a: () => caixa(x1 - 10, y - 6, 14, F - y + 6, COR.ferro, 3) + caixa(x2 - 4, y - 6, 14, F - y + 6, COR.ferro, 3) + linha([x1, y], [x2, y], 9, COR.metal) });
const paralelas = (y, x = 252) => ({ a: () => caixa(x + 62, y - 14, 12, F - y + 14, COR.ferro, 3) + linha([x - 16, y - 18], [x + 76, y - 18], 9, COR.metal), m: () => caixa(x - 62, y + 6, 12, F - y - 6, COR.ferro, 3) + linha([x - 66, y + 4], [x + 34, y + 4], 10, COR.metal), g: ['mn'] });
const rolo = (q, r = 15) => ({ f: J => bola(q(J), r, COR.pad) });
const apoio = (q, w, h) => ({ a: J => { const p = q(J); return caixa(p[0] - w / 2, p[1], w, h, COR.pad, 7); } });
const cubo = (x, y, w) => ({ a: () => caixa(x, y, w, F - y, COR.pad, 5) + `<path d="M${x + 8} ${y + 14}h${w - 16}" stroke="${COR.linha}" stroke-width="3"/>` });
const esteira = { a: () => caixa(110, F - 4, 270, 16, COR.disco, 8) + linha([368, F - 6], [392, 210], 9, COR.ferro) + caixa(372, 195, 46, 24, COR.disco) };
const escada = { a: () => [0, 1, 2, 3].map(i => caixa(250 + i * 34, F - 26 * (i + 1), 36, 26 * (i + 1), COR.ferro, 4)).join('') };
const morro = { a: () => forma(`M20 ${F + 8}Q130 ${F - 110} 230 ${F + 8}Z`, COR.mato) + forma(`M180 ${F + 8}Q350 ${F - 170} 490 ${F + 8}Z`, COR.mato) };
const agua = { f: () => `<path d="M0 ${F - 50}q31 -22 62 0t63 0t62 0t63 0t63 0t62 0t63 0t62 0V${F + 39}H0Z" fill="${COR.agua}" opacity=".88" stroke="${COR.linha}" stroke-width="5"/>` };
const tapete = { a: () => caixa(70, F - 4, 360, 13, COR.pad, 6) };
const roda = (q = J => J.mn) => ({ f: J => { const p = q(J); return bola(p, 24, COR.disco) + bola(p, 8, COR.metal) + linha(mais(p, -16, 6), mais(p, 16, -6), 5, COR.metal); }, g: ['mn'] });
// corda girando em volta das mãos: passa por cima da cabeça e por baixo dos pés na hora do pulo
const corda = (() => {
  const giro = (J, k) => { const g = 4 * Math.PI * k - Math.PI, sn = Math.sin(g), c = Math.cos(g), m = J.mn, r = c > 0 ? F + 8 - m[1] : 215;
    // apontando pra baixo ou pra cima, o meio da corda volta pra cima dos pés ou da cabeça
    const centro = c > 0 ? J.an[0] : J.cab[0], p = [m[0] + sn * 150 - Math.abs(c) * (m[0] - centro), m[1] + c * r];
    const vx = p[0] - m[0], vy = p[1] - m[1], v = Math.hypot(vx, vy) || 1, alca = q => [m[0] + vx * 1.33 - vy / v * q, m[1] + vy * 1.33 + vx / v * q];
    const d = `M${pt(m)}C${pt(alca(110))} ${pt(alca(-110))} ${pt(J.mf)}`;
    return { sn, d: `<path d="${d}" fill="none" stroke="${COR.linha}" stroke-width="9"/><path d="${d}" fill="none" stroke="${COR.corda}" stroke-width="4"/>` }; };
  const punhos = J => linha(mais(J.mn, -4, -6), mais(J.mn, 4, 10), 6, COR.faixa);
  return { a: (J, k) => { const q = giro(J, k); return q.sn < -.01 ? q.d : ''; }, f: (J, k) => { const q = giro(J, k); return (q.sn < -.01 ? '' : q.d) + punhos(J); }, g: ['mn'] };
})();
const pilha = (x, ate, topo = 150) => ({ a: () => (ate == null ? '' : linha([x, F - 7], [ate, F - 7], 8, COR.ferro)) + caixa(x - 7, topo, 14, F - topo, COR.ferro, 3) + caixa(x - 23, F - 110, 46, 110, COR.ferro) + [0, 1, 2, 3, 4, 5].map(i => caixa(x - 17, F - 100 + i * 15, 34, 12, COR.disco, 3)).join('') });
// braço de máquina: do eixo até a mão ou o apoio
const haste = (a, b, w = 8) => linha(a, b, w, COR.metal) + bola(a, 9, COR.disco, 4);
const pedivela = (cx, cy) => { const um = (p, cor) => linha([cx + 8, cy + 16], mais(p, 8, 16), 7, cor) + linha(mais(p, -6, 18), mais(p, 24, 18), 8, COR.disco);
  return { a: J => um(J.af, COR.ferro), m: J => um(J.an, COR.metal) + bola([cx + 8, cy + 16], 9, COR.metal, 4) }; };
// carrinho do leg press: placa dos pés presa no trilho, com anilha
const carrinho = (x0, x1, y1, dx, dy) => ({ m: J => { const c = mais(J.an, dx, dy), r = [x0 + (F - c[1]) * (x1 - x0) / (F - y1), c[1]]; return linha(c, r, 9, COR.ferro) + bola(r, 20, COR.disco) + bola(r, 7, COR.metal, 3); },
  f: J => linha(mais(J.an, dx - 20, dy - 35), mais(J.an, dx + 20, dy + 35), 16, COR.disco) });/* ----- movimentos ----- */
const IK = (x, y, s) => ({ p: [x, y], s });
const L = o => Object.assign({ v: 'l', e: 1, h: [235, 265], t: 180, na: [6, 14], nl: IK(246, 399, 1) }, o);
const Fr = o => Object.assign({ v: 'f', e: 1, h: [250, 265], na: [14, 6], nl: [5, 2] }, o);
const m = (a, b, eq = [], d = 1.8) => ({ q: [a, Object.assign({}, a, b)], eq, d });
const ciclo = (q, eq = [], d = 1.4) => ({ q, eq, d, vaivem: false });
const M = J => J.mn, OMB = J => mais(J.ombro, -6, -2), PEITO = J => vai(J.ombro, J.t + 90, 30), QUADRIL = J => mais(J.h, 6, -16);
const emPe = L({});
const agach = (extraA, extraB, eq) => m(L(Object.assign({ h: [238, 266] }, extraA)), Object.assign({ h: [196, 326], t: 146 }, extraB), eq);
const deitado = o => L(Object.assign({ t: 270, h: [292, 392], na: [88, 92], nl: IK(392, 399, 1) }, o));
const noBanco = o => L(Object.assign({ t: 270, h: [296, 318], nl: IK(372, 399, 1) }, o));
const rosca = (eq, extra) => m(L(Object.assign({ na: [4, 14] }, extra)), { na: [8, 150] }, eq);
const andar = (passo, sobe, incl, dobraB, eq, d) => ciclo([0, 1, 2, 3].map(i => {
  const a = [[passo, 399], [0, 399], [-passo, 399], [0, 399 - sobe]][i], b = [[-passo, 399], [0, 399 - sobe], [passo, 399], [0, 399]][i];
  const bra = [-1, 0, 1, 0][i] * passo * .8;
  return L({ h: [240, i % 2 ? 265 : 271], t: 180 - incl, na: [bra, bra + dobraB], fa: [-bra, -bra + dobraB], nl: IK(244 + a[0], a[1], 1), fl: IK(250 + b[0], b[1], 1) });
}), eq, d);
const pedal = (cx, cy, r, i) => [cx + r * Math.sin(i * Math.PI / 2), cy - r * Math.cos(i * Math.PI / 2)];
const bike = (guidao, roda1) => ciclo([0, 1, 2, 3].map(i => L({ h: [190, 266], t: 148, na: IK(322, 205 + (guidao ? [-0, 22, 0, -22][i] : 0), -1), nl: IK(...pedal(268, 348, 36, i), 1), fl: IK(...pedal(268, 348, 36, i + 2), 1), lf: true })),
  [{ a: J => linha([190, 290], [215, 350], 9, COR.ferro) + linha([215, 350], [330, 350], 9, COR.ferro) + linha([215, 350], [200, F], 9, COR.ferro) + linha([330, 350], [345, F], 9, COR.ferro) + linha([330, 350], [330, 208], 9, COR.ferro) + (roda1 ? bola([330, 362], 46, COR.disco) + bola([330, 362], 10, COR.ferro) : '') + bola([268, 348], 18, COR.metal) + caixa(162, 284, 58, 16, COR.pad, 8), f: J => linha([312, 208], J.mn, 7, COR.metal), g: ['mn'] }, pedivela(268, 348)], 1.2);
const remadaCurvada = (eq, extra) => m(L(Object.assign({ h: [200, 290], t: 122, na: [6, 4], nl: IK(246, 399, 1) }, extra)), { na: [-70, 25] }, eq);
const desenvF = (eq, extra) => m(Fr(Object.assign({ na: [95, 180] }, extra)), { na: [148, 188], e: 1.36 }, eq);
const lateralF = (eq, fim = [92, 98]) => m(Fr({ na: [14, 8] }), { na: fim }, eq);
const supino = (eq, x = 214) => m(noBanco({ na: IK(x + 36, 284, -1) }), { na: IK(x + 24, 204, -1) }, [banco(150, 340, 330), ...eq]);
const inclinado = eq => m(L({ t: 232, h: [285, 335], na: IK(254, 260, -1), nl: IK(372, 399, 1) }), { na: IK(250, 182, -1) }, [tabua([172, 292], [280, 360]), banco(268, 330, 350), pernaBanco(196, 320), ...eq]);
const pendurado = (a, b, eq) => m(L(Object.assign({ h: [236, 262], e: 1.4, na: IK(240, 44, -1), nl: [2, -2], fl: [6, 2] }, a)), b, [barraFixa(240, 44), ...eq]);
const suspensoF = (maos, eq, costas, extra) => m(Fr(Object.assign({ h: [250, 268], na: IK(maos, 90, -1), nl: [4, -4], costas }, extra)), { h: [250, 214] }, eq);
const prancha = (mov, eq = []) => m(L({ t: 96, h: [232, 356], na: [2, 92], nl: IK(104, 399, 1), hd: -10 }), mov, [tapete, ...eq]);
const flexao = x => m(L({ t: 108, h: [222, 318], na: IK(x, 404, -1), nl: IK(100, 399, 1), hd: -8 }), { t: 100, h: [226, 354] }, [tapete]);
const terra = (eq, a, b) => m(L(Object.assign({ h: [240, 266], na: IK(262, 262, -1), nl: IK(250, 399, 1) }, b)), Object.assign({ h: [188, 312], t: 112, na: IK(284, 366, -1) }, a), eq);
const ponte = (eq, naBanco) => naBanco
  ? m(L({ n: [182, 322], t: 250, na: [80, 85], nl: IK(372, 399, 1) }), { t: 274 }, [banco(100, 200, 336), ...eq])
  : m(L({ n: [180, 380], t: 270, na: [88, 90], nl: IK(352, 399, 1) }), { t: 294, hd: 20 }, [tapete, ...eq]);
const sentado = o => L(Object.assign({ h: [205, 330], t: 182, na: [10, 60], nl: IK(300, 399, 1) }, o));
const panturrilha = eq => m(L({ h: [235, 265], na: [6, 14], nl: IK(246, 385, 1), pn: 24 }), { h: [235, 249], nl: IK(246, 369, 1), pn: 48 }, [cubo(232, 399, 80), ...eq]);

const MOV = {
  'Crucifixo (máquina)': m(Fr({ h: [250, 310], na: [105, 178], nl: [62, -2] }), { na: [35, -70] }, [{ a: J => caixa(160, 132, 180, 14, COR.ferro, 4) + [ -1, 1 ].map(l => caixa(250 + l * 84 - 6, 140, 12, F - 140, COR.ferro, 3) + haste([250 + l * 62, 140], mais(l > 0 ? J.mn : J.mf, 0, -30), 7)).join('') }, { a: () => caixa(210, 176, 80, 140, COR.pad, 12) + caixa(212, 326, 76, 18, COR.pad, 8) + caixa(242, 342, 16, F - 342, COR.ferro) + caixa(206, F - 12, 88, 12, COR.ferro, 4) }, { f: J => linha(J.mn, mais(J.mn, 0, -32), 13, COR.pad) + linha(J.mf, mais(J.mf, 0, -32), 13, COR.pad), g: ['mn', 'mf'] }]),
  'Crucifixo (halter)': m(Fr({ h: [250, 284], na: [98, 108], nl: [34, 4] }), { na: [30, -80] }, [{ a: () => caixa(212, 164, 76, 122, COR.pad, 16) + caixa(214, 298, 72, 18, COR.pad, 8) + caixa(242, 314, 16, F - 314, COR.ferro) }, halter(J => J.mn), halter(J => J.mf)]),
  'Crucifixo (polia)': m(Fr({ na: [112, 128] }), { na: [25, -60] }, [cabo([430, 100]), cabo([70, 100], J => J.mf)]),
  'Flexão': flexao(322),
  'Flexão diamante': flexao(296),
  'Paralela para peitoral': m(L({ h: [228, 268], t: 160, na: IK(256, 268, -1), nl: [-6, -72] }), { h: [228, 322] }, [paralelas(268)]),
  'Supino (máquina)': m(sentado({ na: IK(262, 262, -1) }), { na: IK(316, 250, -1) }, [pilha(404, 205), assento(205, 344), { m: J => haste([404, 176], mais(J.mn, 0, -18)) + linha(mais(J.mn, 0, -20), mais(J.mn, 0, 18), 9, COR.pad), g: ['mn'] }]),
  'Supino reto (barra)': supino([barra(M)]),
  'Supino reto (halter)': supino([halteres]),
  'Supino inclinado (barra)': inclinado([barra(M)]),
  'Supino inclinado (halter)': inclinado([halteres]),
  'Supino fechado (barra)': supino([barra(M)], 230),
  'Remada apoiada no banco (halter)': m(L({ t: 132, h: [190, 300], na: [2, 4], nl: IK(120, 399, 1) }), { na: [-70, 20] }, [pernaBanco(262, 300), tabua([212, 340], [308, 252], 24), halteres]),
  'Remada baixa (polia)': m(L({ h: [180, 344], t: 170, na: [68, 92], nl: IK(300, 372, 1), pn: -70 }), { t: 188, na: [-42, 92] }, [banco(130, 232, 358), cubo(316, 350, 26), cabo([420, 300])]),
  'Remada cavalinho': remadaCurvada([{ a: J => caixa(44, F - 26, 46, 30, COR.disco, 6) + linha([70, F - 14], J.mn, 9, COR.metal), f: J => anilha(mais(J.mn, 24, 8), 13, 28) + linha(mais(J.mn, -13, 2), mais(J.mn, 13, -2), 8, COR.pad), g: ['mn'] }]),
  'Remada curvada (barra)': remadaCurvada([barra(M)]),
  'Remada invertida': m(L({ n: [182, 344], t: 252, h: [0, 0], na: IK(226, 258, 1), nl: IK(408, 399, 1), pn: -40, hd: 0 }), { n: [188, 302], t: 262 }, [barraFixa(228, 256)]),
  'Remada sentada (máquina)': m(sentado({ t: 178, na: [78, 88] }), { na: [-40, 90] }, [pilha(404, 205), assento(205, 344, false), tabua([258, 236], [258, 300], 20), { m: J => haste([404, 200], J.mn) + linha(mais(J.mn, 0, -17), mais(J.mn, 0, 17), 9, COR.pad), g: ['mn'] }]),
  'Remada unilateral (halter)': m(L({ h: [180, 270], t: 108, na: [4, 2], fa: IK(312, 318, -1), nl: IK(196, 399, 1), fl: IK(236, 330, 1) }), { na: [-72, 16] }, [banco(188, 360, 330), halter(M)]),
  'Barra fixa': suspensoF(318, [barraAlta(90)], true),
  'Barra fixa assistida (máquina)': suspensoF(318, [barraAlta(90), { a: J => caixa(188, J.h[1] + 72, 124, 20, COR.pad, 9) + linha([250, J.h[1] + 90], [250, F], 9, COR.ferro) }], true, { nl: [8, -8] }),
  'Barra fixa supinada': suspensoF(306, [barraAlta(90)], false),
  'Pullover (halter)': m(noBanco({ na: [262, 262] }), { na: [178, 182] }, [banco(150, 340, 330), halter(M)]),
  'Pullover (polia)': m(L({ t: 158, h: [214, 270], na: [142, 138] }), { na: [18, 14] }, [cabo([414, 70])]),
  'Puxada alta (polia)': m(Fr({ h: [250, 312], na: IK(322, 108, -1), nl: [64, -2], costas: true }), { na: IK(316, 222, -1) }, [{ a: J => linha([250, 40], [250, J.mn[1] - 14], 4, COR.corda) + linha(mais(J.mf, -16, -2), mais(J.mn, 16, -2), 8, COR.metal) + caixa(212, 334, 76, 18, COR.pad, 8) + caixa(242, 352, 16, F - 352, COR.ferro) }]),
  'Encolhimento de ombros (barra)': m(Fr({ na: [12, 2] }), { h: [250, 265], na: [16, -2] }, [barraF(J => [250, J.mn[1] + 4], 100)]),
  'Encolhimento de ombros (halter)': m(Fr({ na: [18, 6] }), { na: [30, -10] }, [halter(M), halter(J => J.mf)]),
  'Encolhimento de ombros (máquina)': m(Fr({ na: [20, 8] }), { na: [32, -10] }, [pilha(84, 250), pilha(416, 250), { a: J => haste([416, 306], J.mn) + haste([84, 306], J.mf) }, { f: J => linha(mais(J.mn, -10, 0), mais(J.mn, 16, 0), 9, COR.pad) + linha(mais(J.mf, 10, 0), mais(J.mf, -16, 0), 9, COR.pad), g: ['mn', 'mf'] }]),
  'Desenvolvimento (barra)': m(L({ na: IK(276, 188, -1) }), { na: IK(232, 46, -1), e: 1.38 }, [barra(M)]),
  'Desenvolvimento (halter)': desenvF([halter(M), halter(J => J.mf)]),
  'Desenvolvimento (máquina)': m(Fr({ h: [250, 308], na: [95, 180], nl: [60, -2] }), { na: [148, 188], e: 1.36 }, [{ a: J => [-1, 1].map(l => caixa(250 + l * 108 - 6, 150, 12, F - 150, COR.ferro, 3) + haste([250 + l * 108, 190], l > 0 ? J.mn : J.mf, 7)).join('') + caixa(210, 176, 80, 140, COR.pad, 12) + caixa(212, 324, 76, 18, COR.pad, 8) + caixa(242, 340, 16, F - 340, COR.ferro) }, { f: J => linha(mais(J.mn, -14, 0), mais(J.mn, 18, 0), 9, COR.pad) + linha(mais(J.mf, 14, 0), mais(J.mf, -18, 0), 9, COR.pad), g: ['mn', 'mf'] }]),
  'Desenvolvimento Arnold (halter)': m(Fr({ na: [20, 195] }), { na: [148, 188], e: 1.36 }, [halter(M), halter(J => J.mf)]),
  'Elevação frontal (halter)': m(L({ na: [6, 10] }), { na: [96, 98] }, [halteres]),
  'Elevação lateral (halter)': lateralF([halter(M), halter(J => J.mf)]),
  'Elevação lateral (polia)': m(Fr({ na: [8, -6], fa: [-20, -8] }), { na: [94, 96] }, [cabo([64, 392])]),
  'Push press (barra)': m(L({ h: [222, 286], t: 172, na: IK(266, 214, -1) }), { h: [240, 264], t: 180, na: IK(232, 46, -1), e: 1.38 }, [barra(M)], 1.4),
  'Remada alta (barra)': m(Fr({ na: IK(276, 290, 1) }), { na: IK(266, 196, 1) }, [barraF(J => [250, J.mn[1]], 100)]),
  'Crucifixo inverso (halter)': m(Fr({ h: [250, 282], na: [8, 0], nl: [20, 4], costas: false }), { na: [102, 108] }, [halter(M), halter(J => J.mf)]),
  'Face pull (polia)': m(L({ h: [215, 265], na: [92, 92] }), { na: [-84, 130] }, [cabo([418, 150], M, true)]),
  'Voador inverso (máquina)': m(Fr({ h: [250, 310], na: [35, -70], nl: [62, -2], costas: true }), { na: [104, 108] }, [{ a: J => caixa(160, 132, 180, 14, COR.ferro, 4) + [ -1, 1 ].map(l => caixa(250 + l * 84 - 6, 140, 12, F - 140, COR.ferro, 3) + haste([250 + l * 62, 140], mais(l > 0 ? J.mn : J.mf, 0, -30), 7)).join('') }, { a: () => caixa(210, 176, 80, 140, COR.pad, 12) + caixa(212, 326, 76, 18, COR.pad, 8) + caixa(242, 342, 16, F - 342, COR.ferro) + caixa(206, F - 12, 88, 12, COR.ferro, 4) }, { f: J => linha(J.mn, mais(J.mn, 0, -32), 13, COR.pad) + linha(J.mf, mais(J.mf, 0, -32), 13, COR.pad), g: ['mn', 'mf'] }]),
  'Rotação externa (elástico)': m(Fr({ na: [4, -80], fa: [-4, -96] }), { na: [4, 82], fa: [-4, -82] }, [{ f: J => traco(`M${pt(J.mf)}L${pt(J.mn)}`, 6, COR.faixa) }]),
  'Rotação externa (polia)': m(Fr({ na: [4, -80] }), { na: [4, 84], fa: [-12, -4] }, [cabo([70, 224])]),
  'Extensão de pescoço (anilha)': m(deitado({ t: 92, h: [230, 318], na: IK(374, 246, -1), nl: IK(120, 399, -1), hd: 26 }), { hd: -18, na: IK(358, 230, -1) }, [banco(150, 312, 340), disco(J => mais(J.mn, 6, -6))]),
  'Flexão de pescoço (anilha)': m(noBanco({ na: IK(162, 234, -1), hd: -18 }), { hd: 26, na: IK(178, 240, -1) }, [banco(236, 356, 330), pernaBanco(240, 330), disco(J => mais(J.mn, -8, -4))]),
  'Rosca concentrada (halter)': m(sentado({ t: 152, na: [30, 34], fa: [40, 100] }), { na: [28, 146] }, [banco(160, 250, 344), halter(M)]),
  'Rosca direta (barra EZ)': rosca([barra(M, 26, true)]),
  'Rosca direta (barra)': rosca([barra(M, 28)]),
  'Rosca direta (halter)': rosca([halteres]),
  'Rosca direta (polia)': rosca([cabo([404, 392])]),
  'Rosca martelo (halter)': rosca([martelos]),
  'Rosca Scott (barra)': m(sentado({ t: 162, na: [52, 62] }), { na: [52, 164] }, [banco(165, 245, 344), tabua([230, 284], [290, 322], 24), pernaBanco(284, 322), barra(M, 26)]),
  'Flexão diamante ': null,
  'Mergulho de tríceps': m(L({ h: [236, 312], t: 180, na: IK(198, 322, -1), nl: IK(352, 399, 1), pn: -12 }), { h: [240, 370] }, [banco(90, 214, 330)]),
  'Tríceps francês (halter)': m(L({ e: 1.3, na: [196, 332] }), { na: [190, 186] }, [halter(M)]),
  'Tríceps francês (polia)': m(L({ h: [240, 268], t: 166, na: [188, 318], e: 1.3 }), { na: [152, 160] }, [cabo([84, 330], M, true, true)]),
  'Tríceps polia': m(L({ na: [6, 122] }), { na: [4, 14] }, [cabo([356, 56], M, true)]),
  'Tríceps testa (barra)': m(noBanco({ na: [180, 276] }), { na: [182, 180] }, [banco(150, 340, 330), barra(M, 24, true)]),
  'Caminhada do fazendeiro (halter)': andarComPeso(),
  'Rosca de punho (barra)': m(sentado({ t: 148, na: [34, 92] }), { na: [34, 118] }, [banco(160, 250, 344), barra(M, 24)]),
  'Rosca inversa (barra)': rosca([barra(M, 26)]),
  'Suspensão na barra': pendurado({}, { h: [240, 266], t: 184 }, []),
  'Abdominal': m(deitado({ na: IK(178, 366, 1), lf: true }), { t: 236, na: IK(196, 320, 1) }, [tapete]),
  'Abdominal completo': m(deitado({ na: [268, 268] }), { t: 180, na: [94, 96] }, [tapete]),
  'Abdominal na polia': m(L({ h: [220, 345], t: 176, na: IK(268, 232, -1), nl: [8, 272] }), { t: 122, na: IK(296, 292, -1) }, [tapete, cabo([420, 56], M, true)]),
  'Dead bug': m(deitado({ na: [180, 180], fa: [266, 268], nl: [180, 92], fl: [100, 96] }), { na: [266, 268], fa: [180, 180], nl: [100, 96], fl: [180, 92] }, [tapete]),
  'Elevação de pernas deitado': m(deitado({ na: [88, 92], nl: [96, 96], pn: -40 }), { nl: [176, 180], pn: -90 }, [tapete]),
  'Elevação de pernas na barra': pendurado({}, { nl: [92, 92], fl: [96, 96], t: 188 }, []),
  'Prancha': prancha({ h: [232, 351] }),
  'Roda abdominal': m(L({ h: [178, 325], t: 128, na: IK(268, 390, -1), nl: [8, 272] }), { h: [224, 358], t: 98, na: IK(378, 392, -1), nl: [36, 272] }, [tapete, roda()]),
  'Abdominal bicicleta': m(deitado({ t: 244, na: IK(188, 322, 1), nl: [192, 96], fl: [112, 100] }), { t: 236, nl: [112, 100], fl: [192, 96] }, [tapete]),
  'Giro russo': m(L({ h: [240, 388], t: 206, na: IK(292, 342, -1), nl: [138, 62], lf: false }), { na: IK(214, 366, -1) }, [tapete, disco(M, 19)]),
  'Lenhador (polia)': m(L({ h: [228, 270], t: 188, na: IK(190, 112, -1) }), { h: [216, 292], t: 150, na: IK(306, 300, -1) }, [cabo([74, 62])]),
  'Prancha lateral': m(L({ t: 108, h: [232, 350], na: [2, 92], fa: [180, 180], nl: IK(108, 399, 1) }), { h: [232, 336], t: 112 }, [tapete]),
  'Extensão lombar': m(L({ h: [230, 390], t: 93, na: IK(330, 346, 1), nl: [270, 270], pn: 150, sempe: false }), { t: 118, na: IK(314, 304, 1) }, [tapete]),
  'Extensão lombar (máquina)': m(sentado({ t: 142, na: [90, 220] }), { t: 204, na: [110, 240] }, [pilha(84, 205), assento(205, 344, false), { a: J => { const p = vai(vai(J.h, J.t, 62), J.t + 90, 34); return haste(mais(J.h, -4, -4), p) + bola(p, 22, COR.pad); } }]),
  'Good morning (barra)': m(L({ na: IK(232, 196, -1) }), { h: [198, 276], t: 104, na: IK(290, 264, -1) }, [barra(OMB)]),
  'Superman': m(L({ h: [222, 392], t: 92, na: [92, 92], nl: [268, 268], pn: 160, hd: -8 }), { t: 108, na: [112, 116], nl: [248, 246] }, [tapete]),
  'Agachamento (peso corporal)': agach({ na: [88, 92] }, {}, []),
  'Agachamento búlgaro (halter)': m(L({ h: [232, 282], na: [4, 8], nl: IK(296, 399, 1), fl: IK(128, 326, 1), pf: 130 }), { h: [222, 340], t: 168 }, [banco(66, 152, 336), halteres]),
  'Agachamento frontal (barra)': agach({ na: IK(280, 190, -1) }, { na: IK(264, 252, -1) }, [barra(M)]),
  'Agachamento goblet (halter)': agach({ na: IK(276, 228, -1) }, { na: IK(258, 288, -1) }, [{ f: J => { const p = mais(J.mn, 8, -4); return linha(mais(p, 0, -20), mais(p, 0, 32), 8, COR.metal) + caixa(p[0] - 22, p[1] - 30, 44, 18, COR.disco, 6) + caixa(p[0] - 22, p[1] + 26, 44, 18, COR.disco, 6); }, g: ['mn'] }]),
  'Agachamento livre (barra)': agach({ na: IK(226, 190, -1) }, { na: IK(208, 250, -1) }, [barra(OMB)]),
  'Avanço (halter)': m(L({ h: [232, 272], na: [4, 8], nl: IK(314, 399, 1), fl: IK(148, 399, 1), pf: 34 }), { h: [232, 332] }, [halteres]),
  'Cadeira extensora': m(sentado({ h: [200, 300], t: 188, na: [6, 26], nl: [90, 8] }), { nl: [90, 86] }, [pilha(84, 202), assento(202, 314), { f: J => { const p = mais(meio(J.jn, J.an, .84), 14, -2); return haste(J.jn, p, 7) + bola(p, 16, COR.pad); } }]),
  'Hack squat (máquina)': m(L({ h: [228, 280], t: 200, na: [40, 180], nl: IK(300, 392, 1), pn: -20 }), { h: [210, 340] }, [tabua([120, 130], [222, 362], 19), cubo(280, 398, 90), pernaBanco(150, 220)]),
  'Leg press (máquina)': m(L({ h: [186, 350], t: 232, na: [50, 70], nl: IK(268, 296, 1), pn: -130 }), { nl: IK(308, 254, 1) }, [tabua([86, 270], [178, 372], 19), banco(150, 226, 366), { a: () => linha([250, F], [420, 190], 11, COR.ferro) }, carrinho(250, 420, 190, 16, 0)]),
  'Step up (halter)': m(L({ h: [228, 266], na: [4, 8], nl: IK(300, 343, 1), fl: IK(226, 399, 1) }), { h: [292, 208], fl: IK(296, 343, 1) }, [cubo(268, 359, 110), halteres]),
  'Cadeira flexora': m(sentado({ h: [200, 300], t: 188, na: [6, 26], nl: [92, 88] }), { nl: [92, -12] }, [pilha(84, 202), assento(202, 314), { f: J => { const p = mais(meio(J.jn, J.an, .84), -12, 10); return haste(J.jn, p, 7) + bola(p, 16, COR.pad); } }]),
  'Levantamento terra (barra)': terra([barra(M)]),
  'Levantamento terra romeno (barra)': terra([barra(M)], { h: [196, 282], t: 102, na: IK(284, 336, -1) }),
  'Levantamento terra romeno (halter)': terra([halteres], { h: [196, 282], t: 102, na: IK(284, 336, -1) }),
  'Levantamento terra sumô (barra)': m(Fr({ h: [250, 268], na: [-4, -4], nl: [22, 8] }), { h: [250, 300], na: [-6, -2], nl: [62, -12] }, [barraF(J => [250, J.mn[1] + 4], 118, 34)]),
  'Mesa flexora': m(L({ h: [222, 312], t: 92, na: [20, 80], nl: [270, 270], pn: 160, hd: -12, sempe: false }), { nl: [270, 188], pn: 100 }, [pilha(446, 260, 260), banco(130, 356, 332), { f: J => { const p = mais(meio(J.jn, J.an, .86), 0, -16); return haste(J.jn, p, 7) + bola(p, 16, COR.pad); } }]),
  'Rosca nórdica': m(L({ h: [236, 327], t: 180, na: [20, 120], nl: [2, 272] }), { h: [284, 346], t: 126, na: [40, 110], nl: [-46, 272] }, [tapete, { a: J => caixa(J.an[0] - 2, J.an[1] - 20, 16, F - J.an[1] + 20, COR.ferro, 3) }, rolo(J => mais(J.an, 6, -20), 17)]),
  'Coice (máquina)': m(L({ h: [212, 270], t: 132, na: IK(322, 262, -1), nl: [22, -40], fl: IK(232, 399, 1) }), { nl: [-66, -78] }, [pilha(404, 232), tabua([296, 232], [296, 300]), poste(316, 262), { m: J => haste([290, 342], mais(meio(J.jn, J.an, .86), -14, 2)) }, rolo(J => mais(meio(J.jn, J.an, .86), -14, 2))]),
  'Coice (polia)': m(L({ h: [212, 270], t: 138, na: IK(330, 250, -1), nl: [14, -20], fl: IK(232, 399, 1) }), { nl: [-60, -70] }, [cabo([420, 386], J => J.an), poste(336, 244)]),
  'Elevação pélvica (barra)': ponte([barra(QUADRIL, 32)], true),
  'Elevação pélvica (máquina)': ponte([pilha(446, 280, 260), { m: J => haste([446, 340], QUADRIL(J)) }, { f: J => { const p = QUADRIL(J); return caixa(p[0] - 26, p[1] - 11, 52, 22, COR.pad, 11); } }], true),
  'Ponte de glúteo': ponte([], false),
  'Panturrilha em pé (máquina)': panturrilha([pilha(96, 232), { m: J => haste([96, J.ombro[1] - 24], mais(J.ombro, 10, -22)), f: J => caixa(J.ombro[0] - 14, J.ombro[1] - 34, 46, 20, COR.pad, 10) }]),
  'Panturrilha no leg press (máquina)': m(L({ h: [176, 350], t: 232, na: [50, 70], nl: IK(300, 262, 1), pn: -118 }), { nl: IK(310, 252, 1), pn: -82 }, [tabua([76, 270], [168, 372], 19), banco(140, 216, 366), { a: () => linha([250, F], [430, 180], 11, COR.ferro) }, carrinho(250, 430, 180, 28, -2)]),
  'Panturrilha sentado (máquina)': m(sentado({ h: [190, 312], na: [30, 70], nl: IK(264, 385, 1), pn: 24 }), { nl: IK(264, 368, 1), pn: 50 }, [assento(192, 326, false), cubo(250, 399, 76), poste(360, 300), { m: J => haste([360, 300], mais(J.jn, -14, -22)), f: J => caixa(J.jn[0] - 36, J.jn[1] - 32, 44, 20, COR.pad, 10) }]),
  'Cadeira adutora': m(Fr({ h: [250, 290], na: [28, 6], nl: [82, 10] }), { nl: [44, -6] }, [{ a: J => caixa(210, 156, 80, 140, COR.pad, 12) + caixa(212, 306, 76, 18, COR.pad, 8) + caixa(242, 322, 16, F - 322, COR.ferro) + haste([250, 352], mais(J.jn, -20, 10)) + haste([250, 352], mais(J.jf, 20, 10)) }, { f: J => [mais(J.jn, -20, 0), mais(J.jf, 20, 0)].map(p => caixa(p[0] - 9, p[1] - 22, 18, 44, COR.pad, 9)).join('') }]),
  'Prancha de Copenhagen': m(L({ t: 102, h: [236, 326], na: [2, 92], fa: [8, 30], nl: IK(108, 300, 1), fl: [-66, -52] }), { h: [236, 312], t: 106 }, [banco(60, 150, 316)]),
  'Abdução em concha': m(L({ t: 262, h: [280, 388], na: [96, 100], nl: [128, 62], fl: [110, 66] }), { nl: [170, 70] }, [tapete]),
  'Cadeira abdutora': m(Fr({ h: [250, 290], na: [28, 6], nl: [44, -6] }), { nl: [82, 10] }, [{ a: J => caixa(210, 156, 80, 140, COR.pad, 12) + caixa(212, 306, 76, 18, COR.pad, 8) + caixa(242, 322, 16, F - 322, COR.ferro) + haste([250, 352], mais(J.jn, 20, 10)) + haste([250, 352], mais(J.jf, -20, 10)) }, { f: J => [mais(J.jn, 22, 0), mais(J.jf, -22, 0)].map(p => caixa(p[0] - 9, p[1] - 22, 18, 44, COR.pad, 9)).join('') }]),
  'Caminhada lateral com elástico': ciclo([Fr({ h: [222, 272], na: [30, -40], nl: [26, 6] }), Fr({ h: [250, 268], na: [30, -40], nl: [44, 12], fl: [-18, -2] }), Fr({ h: [278, 272], na: [30, -40], nl: [26, 6] }), Fr({ h: [250, 268], na: [30, -40], nl: [18, 2], fl: [-44, -12] })], [{ f: J => traco(`M${pt(meio(J.jn, J.an, .5))}L${pt(meio(J.jf, J.af, .5))}`, 7, COR.faixa) }], 1.8),
  'Elevação de joelhos na barra': pendurado({}, { nl: [118, 2], fl: [112, 6] }, []),
  'Flexão de quadril (elástico)': m(L({ na: [10, -30], nl: [4, -2], fl: IK(232, 399, 1) }), { nl: [100, 4] }, [faixa([84, 390], J => J.an), poste(76, 330)]),
  'Elevação de tibial': m(L({ h: [230, 268], t: 184, na: [6, 12], nl: IK(268, 399, 1), pn: 0 }), { pn: -38 }, [{ a: () => caixa(150, 120, 26, F - 120, COR.ferro) }]),
  'Air bike': bike(true, true),
  'Bicicleta estacionária': bike(false, true),
  'Caminhada': andar(46, 22, 0, 16, [], 1.6),
  'Ciclismo': ciclo([0, 1, 2, 3].map(i => L({ h: [192, 254], t: 138, na: IK(316, 240, -1), nl: IK(...pedal(250, 346, 34, i), 1), fl: IK(...pedal(250, 346, 34, i + 2), 1), lf: true })), [{ a: () => bola([140, 358], 54, 'none', 11) + bola([370, 358], 54, 'none', 11) + linha([140, 358], [250, 346], 7, COR.faixa) + linha([250, 346], [196, 270], 7, COR.faixa) + linha([196, 270], [318, 262], 7, COR.faixa) + linha([318, 262], [250, 346], 7, COR.faixa) + linha([318, 250], [370, 358], 7, COR.faixa) + linha([140, 358], [196, 270], 7, COR.faixa) + bola([250, 346], 14, COR.metal) + caixa(168, 260, 54, 14, COR.disco, 7), f: J => linha([318, 262], J.mn, 7, COR.metal), g: ['mn'] }, pedivela(250, 346)], 1.2),
  'Corrida': andar(78, 62, 14, 92, [], .9),
  'Elíptica': ciclo([0, 1, 2, 3].map(i => { const a = pedal(246, 376, 38, i), b = pedal(246, 376, 38, i + 2), x = [-26, 0, 26, 0][i]; return L({ h: [240, 258], t: 174, na: IK(302 + x, 214, -1), fa: IK(302 - x, 214, -1), nl: IK(a[0] + (a[0] - 246) * .6, 372 + (a[1] - 376) * .5, 1), fl: IK(b[0] + (b[0] - 246) * .6, 372 + (b[1] - 376) * .5, 1) }); }), [{ a: J => bola([380, 372], 40, COR.disco) + caixa(120, F - 6, 320, 14, COR.ferro) + caixa(350, 340, 13, F - 346, COR.ferro, 3) + bola([356, 360], 10, COR.metal, 4) + linha(mais(J.af, 0, 18), [380, 372], 8, COR.metal) + linha(J.mf, [356, 360], 7, COR.ferro), f: J => linha(mais(J.an, -16, 20), mais(J.an, 34, 20), 9, COR.disco) + linha(mais(J.mn, 0, -26), [356, 360], 7, COR.ferro) }], 1.3),
  'Esteira': andar(58, 30, 6, 60, [esteira], 1.1),
  'Natação': ciclo([0, 1, 2, 3].map(i => L({ h: [208, 346], t: 94, na: [[92, 20, -78, -180][i], [92, 0, -110, -200][i]], fa: [[-90, -180, -268, -340][i], [-100, -200, -270, -360][i]], nl: [[278, 262][i % 2], [272, 258][i % 2]], fl: [[262, 278][i % 2], [258, 272][i % 2]], pn: 170, hd: -20 })), [agua], 1.8),
  'Pular corda': ciclo([0, 1, 2, 3].map(i => L({ h: [240, [262, 250, 262, 246][i]], na: [20, 74], nl: IK(246, [397, 376, 397, 372][i], 1), pn: [6, 30, 6, 34][i] })), [corda], .9),
  'Remo ergométrico': m(L({ h: [236, 352], t: 156, na: IK(348, 296, -1), nl: IK(330, 368, 1), pn: -60 }), { h: [170, 352], t: 206, na: IK(196, 292, -1) }, [{ a: () => linha([90, 376], [400, 376], 9, COR.ferro) + pernaRemo() + bola([392, 340], 40, COR.disco), f: J => `<path d="M${pt(J.mn)}L392 330" stroke="${COR.linha}" stroke-width="6"/>` + linha(mais(J.mn, 0, -15), mais(J.mn, 0, 15), 7, COR.metal), g: ['mn'] }, { a: J => caixa(J.h[0] - 26, 362, 52, 14, COR.pad, 7) }], 2),
  'Simulador de escadas': ciclo([0, 1, 2, 3].map(i => L({ h: [262, i % 2 ? 214 : 222], t: 170, na: IK(330, 196, -1), nl: IK([300, 284, 266, 290][i], [337, 350, 363, 310][i], 1), fl: IK([266, 290, 300, 284][i], [363, 310, 337, 350][i], 1) })), [escada, { a: () => linha([338, 196], [378, 340], 9, COR.ferro) }], 1.4),
  'Trilha': andar(52, 38, 16, 70, [morro, { f: J => linha(J.mn, mais(J.mn, 34, 140), 5, COR.pad) }], 1.5),
  'Arranco (barra)': ciclo([L({ h: [188, 312], t: 112, na: IK(284, 366, -1), nl: IK(250, 399, 1) }), L({ h: [232, 268], t: 172, na: IK(272, 232, -1), nl: IK(250, 399, 1) }), L({ h: [214, 310], t: 168, na: IK(238, 88, -1), e: 1.38, nl: IK(250, 399, 1) }), L({ h: [240, 266], na: IK(232, 46, -1), e: 1.38, nl: IK(250, 399, 1) })], [barra(M)], 3),
  'Arremesso (barra)': ciclo([L({ h: [188, 312], t: 112, na: IK(284, 366, -1), nl: IK(250, 399, 1) }), L({ h: [232, 272], t: 176, na: IK(272, 192, -1), nl: IK(250, 399, 1) }), L({ h: [232, 292], t: 176, na: IK(270, 212, -1), nl: IK(250, 399, 1) }), L({ h: [236, 274], na: IK(232, 52, -1), e: 1.38, nl: IK(304, 399, 1), fl: IK(176, 399, 1) }), L({ h: [240, 266], na: IK(232, 46, -1), e: 1.38, nl: IK(250, 399, 1) })], [barra(M)], 3.4),
  'Burpee': ciclo([L({ na: [6, 14] }), L({ h: [190, 334], t: 122, na: IK(300, 404, -1), nl: IK(240, 399, 1) }), L({ h: [222, 334], t: 104, na: IK(314, 404, -1), nl: IK(100, 399, 1) }), L({ h: [190, 334], t: 122, na: IK(300, 404, -1), nl: IK(240, 399, 1) }), L({ h: [240, 226], na: [176, 180], nl: IK(246, 362, 1), pn: 30 })], [], 3),
  'Clean e desenvolvimento (halter)': ciclo([L({ h: [188, 312], t: 112, na: IK(284, 366, -1) }), L({ h: [238, 266], na: IK(268, 196, -1) }), L({ h: [240, 265], na: IK(232, 46, -1), e: 1.38 }), L({ h: [238, 266], na: IK(268, 196, -1) })], [halteres], 3),
  'Levantamento turco (kettlebell)': ciclo([deitado({ h: [280, 392], e: 1.3, na: [180, 180], fa: [88, 92] }), L({ h: [268, 390], t: 224, e: 1.3, na: [180, 180], fa: IK(150, 405, 1), nl: IK(370, 399, 1), fl: IK(392, 399, 1) }), L({ h: [230, 328], e: 1.3, na: [180, 180], nl: IK(300, 399, 1), fl: IK(182, 399, 1) }), L({ h: [240, 265], e: 1.3, na: [180, 180], nl: IK(248, 399, 1) }), L({ h: [230, 328], e: 1.3, na: [180, 180], nl: IK(300, 399, 1), fl: IK(182, 399, 1) }), L({ h: [268, 390], t: 224, e: 1.3, na: [180, 180], fa: IK(150, 405, 1), nl: IK(370, 399, 1), fl: IK(392, 399, 1) })], [tapete, kettle()], 6),
  'Power clean (barra)': ciclo([L({ h: [188, 312], t: 112, na: IK(284, 366, -1), nl: IK(250, 399, 1) }), L({ h: [236, 264], t: 182, na: IK(262, 252, -1), nl: IK(250, 399, 1) }), L({ h: [220, 298], t: 172, na: IK(266, 222, -1), nl: IK(250, 399, 1) }), L({ h: [236, 266], na: IK(272, 188, -1), nl: IK(250, 399, 1) })], [barra(M)], 2.8),
  'Swing com kettlebell': m(L({ h: [196, 288], t: 118, na: [-26, -26], nl: IK(250, 399, 1) }), { h: [240, 265], t: 184, na: [94, 94] }, [kettle()], 1.6),
  'Thruster (barra)': m(L({ h: [196, 326], t: 160, na: IK(260, 248, -1) }), { h: [240, 265], t: 180, na: IK(232, 46, -1), e: 1.38 }, [barra(M)]),
  'Alongamento': ciclo([L({ na: [176, 182], e: 1.3 }), L({ h: [224, 268], t: 182, na: [190, 204], e: 1.3 }), L({ h: [216, 272], t: 74, na: [2, 6], nl: IK(246, 399, 1) })], [tapete], 4),
  'Liberação com rolo': m(L({ n: [152, 344], t: 268, na: IK(150, 300, 1), nl: IK(352, 399, 1) }), { n: [196, 344] }, [tapete, { a: () => bola([210, 384], 30, COR.pad) + bola([210, 384], 10, COR.disco) }], 2.4),
  'Yoga': m(L({ h: [230, 392], t: 96, na: IK(330, 404, -1), nl: [270, 270], pn: 160 }), { h: [230, 392], t: 146, na: IK(300, 404, -1), hd: -14 }, [tapete], 3.2)
};
delete MOV['Flexão diamante '];
function andarComPeso() { const w = andar(36, 20, 0, 4, [], 1.6); w.q = w.q.map(p => Object.assign({}, p, { na: [2, 6], fa: [-4, 0] })); w.eq = [halteres]; return w; }
function pernaRemo() { return linha([110, 376], [110, F], 9, COR.ferro) + linha([370, 376], [390, F], 9, COR.ferro); }

function mistura(a, b, k) {
  if (typeof a === 'number') return a + ((typeof b === 'number' ? b : a) - a) * k;
  if (Array.isArray(a)) return a.map((v, i) => mistura(v, b[i], k));
  if (a && typeof a === 'object') { if (!b || Array.isArray(a) !== Array.isArray(b) || ('p' in a) !== ('p' in b)) return k < .5 ? a : b; const o = {}; for (const c in Object.assign({}, a, b)) o[c] = c === 's' || c === 'v' ? a[c] : mistura(a[c] ?? b[c], b[c] ?? a[c], k); return o; }
  return k < .5 ? a : b;
}
const suave = x => x * x * (3 - 2 * x);
function quadro(mov, t) {
  const q = mov.q; let i, k;
  if (mov.vaivem === false) { const v = ((t % 1) + 1) % 1 * q.length; i = Math.floor(v); k = v - i; return mistura(q[i], q[(i + 1) % q.length], q.length > 4 || mov.d >= 2.8 ? suave(k) : k); }
  const v = ((t % 1) + 1) % 1; const ida = v < .5 ? v / .5 : (1 - v) / .5;
  return mistura(q[0], q[1], suave(Math.max(0, Math.min(1, ida * 1.24 - .12))));
}
// o desenho inteiro de um exercício no instante t (0 a 1)
function miolo(nome, t) {
  const mov = MOV[nome]; if (!mov) return '';
  const p = quadro(mov, t), c = (p.v === 'f' ? frente : lado)(p);
  const camada = k => mov.eq.map(q => q[k] ? q[k](c.J, t) : '').join('');
  const maos = [...new Set(mov.eq.flatMap(q => q.g || []))].map(k => punho(c.J[k], k === 'mf' && p.v === 'l' ? COR.longe : COR.creme)).join('');
  const deitada = p.v === 'l' && Math.abs(Math.sin(rad(c.J.t))) > .8;
  const sx = p.v === 'f' ? p.h[0] : deitada ? (c.J.neck[0] + c.J.an[0]) / 2 : (c.J.h[0] + c.J.an[0]) / 2;
  return `<rect width="500" height="454" fill="#861428"/>` + sombra(sx, deitada ? 185 : 125) + [camada('a'), c.longe, c.corpo, camada('m'), c.perto, camada('f'), maos].map(x => `<g>${x}</g>`).join('');
}
const svg = (nome, t, cls, extra = '', caixaV = '0 0 500 454') => `<svg class="${cls}" viewBox="${caixaV}" aria-hidden="true" ${extra}>${miolo(nome, t)}</svg>`;
const duracao = nome => (MOV[nome] || {}).d || 1.8;
// troca só o que mudou, pra cabeça e o tronco (que são imagens) não piscarem
function iguala(a, b) {
  const x = a.childNodes, y = b.childNodes;
  for (let i = 0; i < y.length; i++) {
    const n = y[i], o = x[i];
    if (!o) a.appendChild(n.cloneNode(true));
    else if (o.nodeName !== n.nodeName) a.replaceChild(n.cloneNode(true), o);
    else { for (const at of n.attributes || []) if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value); iguala(o, n); }
  }
  while (x.length > y.length) a.removeChild(a.lastChild);
}
let ligado = false;
function passo() {
  const els = document.querySelectorAll('svg.cv-anim');
  if (!els.length) { ligado = false; return; }
  if (!document.hidden) els.forEach(el => { const n = el.dataset.cv, novo = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); novo.innerHTML = miolo(n, performance.now() / 1000 / duracao(n)); iguala(el, novo); });
  setTimeout(passo, 50);
}
// desenho que se mexe: liga o relógio e ele desliga sozinho quando sai da tela
function animado(nome, cls) {
  if (!ligado) { ligado = true; setTimeout(passo, 50); }
  return svg(nome, performance.now() / 1000 / duracao(nome), cls + ' cv-anim', `data-cv="${nome}"`);
}
const minis = {};
const mini = (nome, cls) => minis[nome + cls] || (minis[nome + cls] = svg(nome, .5, cls, '', '40 36 420 420'));
return { nomes: () => Object.keys(MOV), temAparelho: n => !!(MOV[n] && MOV[n].eq.length), miolo, svg, mini, animado };
})();
