'use strict';
/* Primeiros Socorros · desenhos animados (SVG puro, funciona sem internet)
   Quem socorre é vermelho; quem é socorrido é bege. Um cartão pede o desenho com  |anim=nome  */

const PS_ANIM = (() => {
  const SOC = '#E07A88', SOC2 = '#9E4352', VIT = '#D9C3A0', VIT2 = '#A8926F', CHAO = '#4A4146', TXT = '#F3E9D8', VERDE = '#7FD8B0', AMAR = '#FFD166', AGUA = '#4FC3FF', SANGUE = '#C8102E';
  const n4 = n => +n.toFixed(4);
  const linha = (d, cor, w, dentro = '', at = '') => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${at}>${dentro}</path>`;
  const bola = (x, y, r, cor, dentro = '', at = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" ${at}>${dentro}</circle>`;
  const texto = (x, y, t, cor = TXT, tam = 13, at = '', dentro = '') => `<text x="${x}" y="${y}" fill="${cor}" font-size="${tam}" font-weight="700" text-anchor="middle" ${at}>${t}${dentro}</text>`;
  const anima = (attr, vals, dur, kt, extra = '') => `<animate attributeName="${attr}" values="${vals.join(';')}" dur="${dur}s" ${kt ? `keyTimes="${kt.map(n4).join(';')}"` : ''} repeatCount="indefinite" ${extra}/>`;
  const move = (vals, dur, kt) => `<animateTransform attributeName="transform" type="translate" values="${vals.join(';')}" dur="${dur}s" keyTimes="${kt.map(n4).join(';')}" repeatCount="indefinite"/>`;
  // aparece só no pedaço [a, b) do ciclo (a e b de 0 a 1)
  const so = (a, b, dur) => {
    const v = a > 0 ? [0, 1] : [1], k = a > 0 ? [0, a] : [0];
    if (b < 1) { v.push(0); k.push(b); }
    return v.length < 2 ? '' : anima('opacity', v, dur, k, 'calcMode="discrete"');
  };
  const passos = (lista, dur, y, cor = TXT, x = 160) => lista.map(([a, b, t]) => `<g opacity="${a ? 0 : 1}">${so(a, b, dur)}${texto(x, y, t, cor, 14)}</g>`).join('');
  const conta = (n, dur, x, y, tam = 34) => Array.from({ length: n }, (_, i) => `<g opacity="${i ? 0 : 1}">${so(i / n, (i + 1) / n, dur)}${texto(x, y, i + 1, AMAR, tam)}</g>`).join('');
  const quadro = (rotulo, corpo) => `<figure class="ps-anim"><svg viewBox="0 0 320 200" role="img" aria-label="${rotulo}">${corpo}</svg></figure>`;

  const rcp = () => {
    const t = .55, kt = [0, .45, 1]; // 109 compressões por minuto
    const peito = y => `M84 144 Q130 ${y} 186 146 L186 165 L84 165 Z`;
    return quadro('Compressões no meio do peito, braços esticados, 100 a 120 por minuto', `
      ${linha('M14 174 H306', CHAO, 4)}
      <g>${move(['0 0', '0 11', '0 0'], t, kt)}
        ${linha('M130 66 L130 134', SOC2, 40)}${bola(130, 30, 17, SOC)}</g>
      ${bola(58, 150, 15, VIT)}${linha('M72 157 H86', VIT, 12)}
      ${linha('M190 155 L250 160 L298 163', VIT, 19)}
      <path d="${peito(134)}" fill="${VIT}" stroke="${VIT}" stroke-width="6" stroke-linejoin="round">${anima('d', [peito(134), peito(156), peito(134)], t, kt)}</path>
      ${linha('M96 164 L168 166', VIT2, 8)}
      <g>${move(['0 0', '0 11', '0 0'], t, kt)}
        ${linha('M108 66 L126 126', SOC, 13)}${linha('M152 66 L134 126', SOC, 13)}${linha('M120 130 H140', SOC, 15)}</g>
      ${linha('M178 120 V148 M173 126 L178 120 L183 126 M173 142 L178 148 L183 142', VERDE, 3)}
      ${texto(220, 138, '5 a 6 cm', VERDE, 14)}
      ${conta(30, t * 30, 266, 58)}${texto(266, 76, 'compressões', TXT, 11)}
      ${texto(160, 194, 'Braços esticados, meio do peito', TXT, 13)}`);
  };

  const tapas = () => {
    const t = .9, kt = [0, .45, .66, 1];
    const cima = 'M126 84 L164 58 L170 28', bate = 'M126 84 L160 72 L183 90';
    return quadro('Pessoa inclinada para a frente recebendo tapas entre as omoplatas', `
      ${linha('M14 188 H306', CHAO, 4)}
      ${linha('M182 182 L172 130', VIT2, 15)}${linha('M164 182 L168 130', VIT, 18)}
      ${linha('M168 130 L207 97', VIT, 28)}${bola(230, 93, 15, VIT)}${linha('M208 104 L216 148', VIT2, 10)}
      ${linha('M122 182 L112 128', SOC2, 15)}${linha('M96 182 L108 128', SOC2, 18)}
      ${linha('M110 128 L126 80', SOC2, 28)}${bola(132, 52, 16, SOC)}
      ${linha('M124 92 Q146 146 204 121', SOC, 11)}
      ${linha(cima, SOC, 11, anima('d', [cima, cima, bate, cima], t, kt))}
      ${bola(170, 28, 8, SOC, anima('cx', [170, 170, 183, 170], t, kt) + anima('cy', [28, 28, 90, 28], t, kt))}
      <g opacity="0">${so(.66, .88, t)}${linha('M182 70 L180 56 M196 78 L206 66 M202 92 L218 90', AMAR, 4)}</g>
      ${bola(244, 104, 5, AMAR, anima('cx', [244, 244, 292], t * 5, [0, .93, 1]) + anima('cy', [104, 104, 150], t * 5, [0, .93, 1]), 'opacity="0"')
        .replace('</circle>', so(.93, 1, t * 5) + '</circle>')}
      ${conta(5, t * 5, 280, 46)}${texto(280, 64, 'tapas', TXT, 11)}
      ${texto(160, 16, 'Entre as omoplatas', TXT, 14)}`);
  };

  const barriga = () => {
    const t = 1.1, kt = [0, .35, .55, 1];
    const solto = 'M154 90 Q166 136 201 118', puxa = 'M154 90 Q154 126 190 103';
    return quadro('Por trás, punho acima do umbigo puxando para dentro e para cima', `
      ${linha('M14 188 H306', CHAO, 4)}
      ${linha('M170 182 L177 126', VIT2, 15)}${linha('M188 182 L180 126', VIT, 18)}
      ${linha('M178 126 L181 80', VIT, 30)}${bola(190, 54, 15, VIT)}
      ${linha('M128 182 L142 126', SOC2, 18)}${linha('M156 182 L146 126', SOC2, 15)}
      ${linha('M144 126 L154 82', SOC2, 28)}${bola(152, 52, 16, SOC)}
      ${linha(solto, SOC, 12, anima('d', [solto, solto, puxa, solto], t, kt))}
      ${bola(201, 118, 10, SOC, anima('cx', [201, 201, 190, 201], t, kt) + anima('cy', [118, 118, 103, 118], t, kt), `stroke="${TXT}" stroke-width="2"`)}
      ${linha('M240 134 Q214 128 214 98 M208 108 L214 97 L222 107', VERDE, 4)}
      ${texto(266, 108, 'pra dentro', VERDE, 13)}${texto(266, 124, 'e pra cima', VERDE, 13)}
      ${bola(204, 62, 5, AMAR, anima('cx', [204, 204, 266], t * 5, [0, .91, 1]) + anima('cy', [62, 62, 88], t * 5, [0, .91, 1]), 'opacity="0"')
        .replace('</circle>', so(.91, 1, t * 5) + '</circle>')}
      ${conta(5, t * 5, 62, 66)}${texto(62, 84, 'apertos', TXT, 11)}
      ${texto(160, 18, 'Logo acima do umbigo', TXT, 14)}`);
  };

  const lado = () => {
    const dur = 12, kt = [0, .08, .16, .26, .34, .44, .52, .62, .74, 1];
    // cada lista: deitada de costas, braço de perto, mão na bochecha, joelho dobrado, de lado
    const P = {
      braco1: ['M92 116 L132 128 L170 128', 'M92 116 L96 156 L58 156'],
      braco2: ['M92 84 L132 72 L170 72', 'M92 84 L120 112 L72 118', 'M92 98 L116 134 L70 122'],
      perna1: ['M170 110 L225 114 L284 116', 'M170 100 L226 94 L284 94'],
      perna2: ['M170 90 L225 86 L284 84', 'M170 90 L218 52 L250 84', 'M170 106 L212 154 L256 142']
    };
    const seq = (l, mapa) => mapa.flatMap(i => [l[i], l[i]]);
    const um = (l, mapa, cor, w) => linha(l[mapa[0]], cor, w, anima('d', seq(l, mapa), dur, kt));
    const membro = (l, mapa, cor, w, borda) => (borda ? um(l, mapa, '#110E0F', w + 5) : '') + um(l, mapa, cor, w);
    return quadro('Como virar a pessoa de lado, em quatro passos', `
      ${membro(P.perna1, [0, 0, 0, 0, 1], VIT, 19)}
      ${membro(P.braco1, [0, 1, 1, 1, 1], VIT, 12)}
      ${linha('M86 100 H170', VIT2, 40, anima('stroke-width', [40, 40, 40, 40, 40, 40, 40, 40, 28, 28], dur, kt))}
      ${bola(60, 100, 17, VIT)}
      ${bola(60, 100, 4, SOC2, anima('cy', [100, 100, 100, 100, 100, 100, 100, 100, 113, 113], dur, kt))}
      ${membro(P.perna2, [0, 0, 0, 1, 2], VIT2, 17, true)}
      ${membro(P.braco2, [0, 0, 1, 1, 2], VIT2, 11, true)}
      ${passos([[0, .26, '1. Braço de perto em ângulo reto'], [.26, .44, '2. Mão de longe na bochecha'], [.44, .62, '3. Dobre o joelho de longe'], [.62, .8, '4. Puxe o joelho e role pra você'], [.8, 1, 'Pronto: de lado, boca pra baixo ✓']], dur, 22)}
      ${texto(160, 192, '▲ você está deste lado', SOC, 12)}`);
  };

  const sangue = () => {
    const d = 9;
    return quadro('Pressionar um pano sobre o ferimento e colocar outro por cima, sem tirar o primeiro', `
      ${linha('M10 156 H262', VIT, 42)}${linha('M262 156 H304 M262 146 L298 136 M262 166 L298 174', VIT, 13)}
      ${bola(160, 138, 9, SANGUE)}
      <rect x="126" y="120" width="68" height="18" rx="6" fill="#ECE7DF"/>
      <ellipse cx="160" cy="129" rx="6" ry="4" fill="${SANGUE}">${anima('rx', [5, 8, 30, 30], d, [0, .3, .55, 1])}${anima('ry', [3, 4, 8, 8], d, [0, .3, .55, 1])}</ellipse>
      <g opacity="0">${so(.62, 1, d)}<rect x="122" y="104" width="76" height="17" rx="6" fill="#FFFFFF" stroke="${VERDE}" stroke-width="2"/></g>
      <g>${move(['0 -16', '0 0', '0 0', '0 -18', '0 -18'], d, [0, .12, .6, .66, 1])}
        ${linha('M120 62 L150 100', SOC, 16)}${linha('M200 62 L170 100', SOC, 16)}
        ${linha('M144 110 H176', SOC, 20)}${linha('M150 102 H170', SOC2, 8)}</g>
      ${passos([[0, .34, 'Pano limpo e aperte firme'], [.34, .6, 'Encharcou?'], [.6, 1, 'Outro por cima, sem tirar o de baixo']], d, 22)}
      ${texto(160, 196, 'Sem soltar, até o socorro chegar', VERDE, 13)}`);
  };

  const agua = () => quadro('Mão queimada sob água corrente fria por 10 a 20 minutos', `
    ${linha('M22 34 H132 Q158 34 158 62', '#8A8F99', 15)}${linha('M86 16 V30 M72 16 H100', '#8A8F99', 8)}
    ${linha('M158 74 V134', AGUA, 14, anima('stroke-dashoffset', [28, 0], .5), 'stroke-dasharray="20 8"')}
    ${linha('M296 162 L206 150', VIT, 32)}
    <ellipse cx="172" cy="148" rx="42" ry="19" fill="${VIT}"/>
    ${linha('M140 139 H108 M136 149 H100 M140 159 H110', VIT, 10)}${linha('M186 136 L170 122', VIT, 11)}
    <ellipse cx="160" cy="142" rx="17" ry="8" fill="${SANGUE}">${anima('opacity', [.95, .3, .3], 8, [0, .8, 1])}</ellipse>
    ${linha('M142 134 L126 122 M172 134 L190 120 M134 146 L116 144', AGUA, 4, anima('opacity', [.2, 1, .2], .6))}
    ${bola(264, 62, 30, 'none', '', `stroke="${TXT}" stroke-width="4"`)}
    <g>${linha('M264 62 V42', AMAR, 4)}<animateTransform attributeName="transform" type="rotate" from="0 264 62" to="360 264 62" dur="6s" repeatCount="indefinite"/></g>
    ${texto(264, 112, '10 a 20 min', AMAR, 14)}
    ${texto(160, 193, 'Sem gelo, sem pasta de dente', TXT, 13)}`);

  const treino = () => `<div class="ps-treino">
    <button type="button" class="ps-bolao" data-act="psToque" aria-label="Toque no ritmo das compressões">Toque aqui<small>no ritmo</small></button>
    <p class="ps-medida" aria-live="polite">Toque umas 6 vezes seguidas</p>
    <button type="button" class="btn sm ghost" data-act="psGuia">▶ Ouvir o ritmo certo</button></div>`;

  // ferramentas de desenho, usadas pelos outros arquivos de animação
  const h = { linha, bola, texto, anima, move, so, passos, conta, quadro, SOC, SOC2, VIT, VIT2, CHAO, TXT, VERDE, AMAR, AGUA, SANGUE };
  return { rcp, tapas, barriga, lado, sangue, agua, treino, h };
})();

/* ---------- treino do ritmo das compressões ---------- */
const PS_RITMO = { toques: [], timer: 0, som: null };
function psParaGuia() {
  clearInterval(PS_RITMO.timer); PS_RITMO.timer = 0;
  if (PS_RITMO.som) { PS_RITMO.som.close(); PS_RITMO.som = null; }
}
function psToque(el) {
  const agora = performance.now(), l = PS_RITMO.toques;
  if (l.length && agora - l[l.length - 1] > 2000) l.length = 0;
  l.push(agora); if (l.length > 8) l.shift();
  el.classList.remove('bate'); void el.offsetWidth; el.classList.add('bate');
  const p = el.parentElement.querySelector('.ps-medida');
  if (l.length < 4) { p.textContent = 'Continue…'; p.className = 'ps-medida'; return; }
  const bpm = Math.round(60000 * (l.length - 1) / (l[l.length - 1] - l[0]));
  const [txt, tom] = bpm < 100 ? ['mais rápido', 'ruim'] : bpm > 120 ? ['mais devagar', 'ruim'] : ['no ritmo certo ✓', 'bom'];
  p.textContent = `${bpm} por minuto: ${txt}`; p.className = 'ps-medida ' + tom;
}
function psGuia(el) {
  if (PS_RITMO.timer) { psParaGuia(); el.textContent = '▶ Ouvir o ritmo certo'; return; }
  const Som = window.AudioContext || window.webkitAudioContext, bolao = el.parentElement.querySelector('.ps-bolao');
  PS_RITMO.som = Som ? new Som() : null;
  const bip = () => {
    if (!document.body.contains(bolao)) return psParaGuia(); // saiu do cartão
    bolao.classList.remove('bate'); void bolao.offsetWidth; bolao.classList.add('bate');
    const c = PS_RITMO.som; if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 880; g.gain.setValueAtTime(.25, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .09);
    o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + .1);
  };
  PS_RITMO.timer = setInterval(bip, 60000 / 110); bip();
  el.textContent = '■ Parar';
}
