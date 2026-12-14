'use strict';
/* Desenhos das sessões 4 a 6: ferimentos, mal súbito e acidentes */

(() => {
  const { linha, bola, texto, anima, move, so, passos, quadro, SOC, SOC2, VIT, VIT2, TXT, VERDE, AMAR, AGUA, SANGUE } = PS_ANIM.h;
  const { fase, chao, xis, certo, caixa, fone, empe, deitada, PEITO, VERM, CINZA } = PS_ANIM.p;
  const giro = (x, y, dur) => `<animateTransform attributeName="transform" type="rotate" from="0 ${x} ${y}" to="360 ${x} ${y}" dur="${dur}s" repeatCount="indefinite"/>`;
  const relogio = (x, y, r = 24) => bola(x, y, r, 'none', '', `stroke="${TXT}" stroke-width="4"`) + `<g>${linha(`M${x} ${y} V${y - r + 8}`, AMAR, 4)}${giro(x, y, 4)}</g>`;
  const gota = (x, y1, y2, cor, dur, ini = 0) => `<circle cx="${x}" cy="${y1}" r="4" fill="${cor}"><animate attributeName="cy" values="${y1};${y2}" dur="${dur}s" begin="-${ini}s" repeatCount="indefinite"/></circle>`;

  const torniquete = () => {
    const d = 10;
    return quadro('Torniquete: cinco a sete centímetros acima do ferimento, apertar até parar e anotar a hora', `
      ${linha('M18 122 H286', VIT, 40)}${linha('M286 112 L308 104 M286 122 H312 M286 132 L308 140', VIT, 11)}
      ${bola(118, 122, 21, 'none', '', `stroke="${VIT2}" stroke-width="3" stroke-dasharray="6 6"`)}${texto(118, 162, 'cotovelo', VIT2, 11)}
      ${bola(246, 112, 9, SANGUE)}${fase(0, .55, d, gota(246, 120, 172, SANGUE, .8) + gota(240, 120, 172, SANGUE, .8, .4))}
      ${caixa(172, 98, 18, 48, SOC)}
      ${fase(0, .35, d, linha('M181 84 H246 M181 78 V90 M246 78 V90', VERDE, 3) + texto(214, 72, '5 a 7 cm', VERDE, 13))}
      ${fase(.35, 1, d, `<g>${fase(.35, .65, d, `<g>${linha('M160 98 H202', TXT, 7)}<animateTransform attributeName="transform" type="rotate" values="0 181 98;180 181 98;360 181 98" dur="1.4s" repeatCount="indefinite"/></g>`)}${fase(.65, 1, d, linha('M160 98 H202', TXT, 7))}</g>`)}
      ${fase(.65, 1, d, caixa(52, 50, 92, 30, '#2B2427') + texto(98, 71, '⏱ 14h30', AMAR, 16))}
      ${passos([[0, .35, '1. Acima do corte, fora da junta'], [.35, .65, '2. Aperte até parar de sangrar'], [.65, 1, '3. Anote a hora e não afrouxe']], d, 22)}
      ${texto(160, 196, 'Só se a pressão não resolver', AMAR, 13)}`);
  };

  const encravado = () => {
    const d = 9;
    return quadro('Objeto cravado não se tira: calçar dos dois lados e apertar em volta', `
      ${linha('M20 138 L300 146', VIT, 46)}${bola(168, 120, 8, SANGUE)}
      ${linha('M170 122 L198 56', CINZA, 11)}
      ${fase(0, .38, d, `<g>${move(['0 0', '7 -16', '0 0'], 1.2, [0, .5, 1])}${linha('M262 40 L212 56', SOC, 14)}${bola(204, 58, 11, SOC)}</g>` + xis(214, 60, 22))}
      ${fase(.38, 1, d, caixa(126, 92, 36, 30, '#ECE7DF') + caixa(192, 94, 36, 30, '#ECE7DF')
        + `<g>${move(['0 -8', '0 0', '0 -8'], 1.4, [0, .5, 1])}${linha('M92 46 L138 84', SOC, 14)}${linha('M268 50 L214 86', SOC, 14)}${bola(142, 86, 11, SOC)}${bola(210, 88, 11, SOC)}</g>`)}
      ${passos([[0, .38, 'Não puxe!'], [.38, 1, 'Calce dos lados e aperte em volta']], d, 22)}
      ${texto(160, 192, 'Ligue 192 e não mexa no objeto', VERDE, 13)}`);
  };

  const fratura = () => {
    const d = 10;
    return quadro('Fratura: não endireitar, apoiar do jeito que está e pôr gelo enrolado em pano', `
      ${fase(.34, 1, d, caixa(92, 146, 200, 13, '#8B5E3C'))}
      ${linha('M40 74 L122 134', VIT, 30)}${linha('M122 134 L192 112', VIT, 26)}${linha('M192 112 L272 140', VIT, 24)}${linha('M276 140 L298 140 M274 146 L292 156', VIT, 9)}
      ${bola(192, 112, 14, VERM, anima('opacity', [.75, .2, .75], 1))}
      ${fase(0, .34, d, linha('M228 70 L276 70 M262 60 L276 70 L262 80', AMAR, 5) + xis(248, 70, 20))}
      ${fase(.34, 1, d, linha('M122 122 L124 154 M250 126 L250 154', '#ECE7DF', 9))}
      ${fase(.67, 1, d, `<g>${move(['0 -26', '0 -26', '0 0', '0 0'], d, [0, .67, .76, 1])}${caixa(170, 70, 46, 30, '#ECE7DF')}${caixa(176, 75, 34, 20, AGUA)}</g>`)}
      ${passos([[0, .34, 'Não puxe nem endireite'], [.34, .67, 'Apoie do jeito que está'], [.67, 1, 'Gelo sempre enrolado num pano']], d, 22)}
      ${texto(160, 194, 'Depois, hospital ou 192', VERDE, 13)}`);
  };

  const coluna = () => quadro('Suspeita de lesão no pescoço ou na coluna: não mexer na pessoa', `
    ${chao(174)}${deitada()}
    <g>${anima('opacity', [1, .25, 1], 1.4)}${linha('M118 128 Q122 82 160 70 M146 62 L162 70 L152 84', AMAR, 5)}</g>
    ${xis(128, 92, 24)}
    ${fone(262, 76, '192')}
    ${texto(150, 24, 'Não levante nem vire', TXT, 15)}
    ${texto(160, 194, 'Peça para ficar parado', VERDE, 14)}`);

  const nariz = () => {
    const d = 10;
    const cabeca = () => bola(146, 96, 46, VIT) + `<path d="M184 84 L212 112 L186 118 Z" fill="${VIT}" stroke="${VIT}" stroke-width="9" stroke-linejoin="round"/>` + bola(170, 84, 4, SOC2) + linha('M168 128 L182 126', SOC2, 4);
    const corpo = linha('M132 132 L124 184', VIT, 34);
    return quadro('Nariz sangrando: inclinar a cabeça para a frente e apertar a parte mole por 10 a 15 minutos', `
      ${corpo}
      ${fase(0, .32, d, `<g transform="rotate(-28 132 132)">${cabeca()}</g>` + xis(266, 78, 22))}
      ${fase(.32, 1, d, `<g transform="rotate(16 132 132)">${cabeca()}</g>`)}
      ${fase(.32, .55, d, gota(208, 148, 190, SANGUE, .9) + gota(204, 148, 190, SANGUE, .9, .45))}
      ${fase(.55, 1, d, `<g>${linha('M262 152 L222 138', SOC, 13)}${bola(214, 138, 10, SOC)}${bola(197, 147, 9, SOC)}${linha('M197 147 L250 172', SOC, 9)}</g>`
        + relogio(274, 66) + texto(274, 108, '10 a 15 min', AMAR, 12))}
      ${passos([[0, .32, 'Não jogue a cabeça para trás'], [.32, .55, 'Incline um pouco para a frente'], [.55, 1, 'Aperte a parte mole, sem soltar']], d, 22)}`);
  };

  const infarto = () => {
    const d = 10, ponto = (x, y, ini) => `<circle cx="${x}" cy="${y}" r="6" fill="${VERM}"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="-${ini}s" repeatCount="indefinite"/></circle>`;
    return quadro('Infarto: aperto no peito que pode ir para braço, pescoço e queixo', `<g transform="translate(16,8) scale(.9)">
      ${linha('M146 142 L132 178 M174 142 L188 178', VIT2, 18)}${linha('M160 78 V136', VIT, 50)}${bola(160, 44, 19, VIT)}
      ${linha('M184 82 L206 118 L214 150', VIT, 14)}${linha('M136 82 L114 116 L150 96', VIT2, 14)}
      ${bola(166, 90, 13, VERM, anima('r', [9, 18, 9], 1.2) + anima('opacity', [.95, .45, .95], 1.2))}
      ${fase(.34, 1, d, ponto(188, 88, 0) + ponto(200, 108, .9) + ponto(208, 128, .6) + ponto(213, 146, .3) + ponto(164, 68, .2) + ponto(168, 54, .8))}
      ${fase(.67, 1, d, fone(276, 92, '192') + texto(48, 80, 'sente', VERDE, 14) + texto(48, 97, 'e acalme', VERDE, 14))}</g>
      ${passos([[0, .34, 'Dor ou aperto no peito'], [.34, .67, 'Vai para braço, pescoço, queixo'], [.67, 1, 'Repouso e ligue 192']], d, 18)}
      ${texto(160, 195, 'Suor frio, enjoo e falta de ar também', AMAR, 12)}`);
  };

  const avc = () => {
    const d = 14;
    const rosto = boca => bola(160, 102, 52, VIT) + bola(141, 88, 5, SOC2) + bola(179, 88, 5, SOC2) + boca;
    const b1 = 'M134 122 Q160 142 186 122', b2 = 'M134 122 Q160 138 186 144';
    const br = 'M176 88 L222 66 L258 52', brc = 'M176 88 L206 122 L214 158';
    return quadro('AVC: sorria, abrace, fale uma frase e ligue urgente', `<g transform="translate(0,-7)">
      ${fase(0, .25, d, rosto(linha(b1, SOC2, 6, anima('d', [b1, b1, b2, b2], d, [0, .06, .14, 1]))))}
      ${fase(.25, .5, d, linha('M160 84 V146', VIT, 40) + bola(160, 52, 19, VIT) + linha('M144 88 L98 66 L62 52', VIT, 14)
        + linha(br, VIT, 14, anima('d', [br, br, brc, brc], d, [0, .3, .4, 1])) + linha('M150 150 L138 180 M170 150 L182 180', VIT2, 17))}
      ${fase(.5, .75, d, `<g transform="translate(-72 4)">${rosto(`<ellipse cx="160" cy="128" rx="14" ry="9" fill="${SOC2}">${anima('ry', [3, 11, 5, 9, 3], 1)}</ellipse>`)}</g>`
        + caixa(172, 62, 130, 52, '#2B2427') + texto(237, 86, 'eu que... ro', AMAR, 14) + texto(237, 104, 'a...gu..ab?', AMAR, 14))}
      ${fase(.75, 1, d, `<g>${anima('opacity', [1, .35, 1], .8)}${fone(160, 100, '192')}${linha('M118 70 Q104 100 118 130 M202 70 Q216 100 202 130', SOC, 5)}</g>`)}</g>
      ${passos([[0, .25, 'Sorria: a boca entorta?'], [.25, .5, 'Abrace: um braço cai?'], [.5, .75, 'Mensagem: a fala enrola?'], [.75, 1, 'Urgente: ligue 192']], d, 22)}
      ${texto(160, 197, 'Anote a hora em que começou', VERDE, 13)}`);
  };

  const desmaio = () => {
    const d = 11, baixo = 'M190 155 L250 160 L298 163', alto = 'M190 155 L240 134 L292 126';
    return quadro('Desmaio: deitar, ver se respira e levantar um pouco as pernas', `
      ${chao(174)}${fase(.34, 1, d, caixa(232, 144, 56, 30, '#4A5266'))}
      ${deitada(anima('d', [PEITO(136), PEITO(124), PEITO(136)], 3), linha(baixo, VIT, 19, anima('d', [baixo, baixo, alto, alto], d, [0, .34, .46, 1])))}
      ${fase(.68, 1, d, linha('M44 74 L52 116 H76 L84 74', TXT, 4) + caixa(52, 92, 24, 22, AGUA) + xis(64, 94, 24))}
      ${passos([[0, .34, 'Deite e veja se respira'], [.34, .68, 'Levante um pouco as pernas'], [.68, 1, 'Não jogue água no rosto']], d, 24)}
      ${texto(160, 194, 'Pernas só se não houve queda forte', AMAR, 12)}`);
  };

  const convulsao = () => {
    const d = 12, treme = `<animateTransform attributeName="transform" type="translate" values="0 0;3 -3;-3 1;2 3;0 0" dur="0.28s" repeatCount="indefinite"/>`;
    return quadro('Convulsão: afastar objetos, proteger a cabeça, não segurar, marcar o tempo e virar de lado', `
      ${fase(0, .76, d, chao(174))}
      ${fase(0, .76, d, `<g>${treme}${deitada()}</g>` + caixa(34, 164, 50, 10, '#4A5266'))}
      ${fase(0, .25, d, `<g>${move(['0 0', '0 0', '40 0', '40 0'], d, [0, .05, .18, 1])}${linha('M240 100 V144 M240 118 H264 V144', '#8B5E3C', 7)}</g>` + linha('M214 84 H258 M246 76 L258 84 L246 92', AMAR, 4))}
      ${fase(.25, .5, d, linha('M70 70 L58 108', CINZA, 7) + `<ellipse cx="72" cy="62" rx="10" ry="15" fill="${CINZA}"/>` + xis(66, 84, 24))}
      ${fase(.5, .76, d, relogio(250, 76, 28) + texto(250, 122, '+5 min: 192', VERM, 13))}
      ${fase(.76, 1, d, linha('M180 112 L232 108 L296 108', VIT, 17) + linha('M96 116 L98 156 L62 156', VIT, 11) + linha('M92 116 H180', VIT2, 27)
        + bola(68, 116, 16, VIT) + bola(68, 128, 4, SOC2) + linha('M180 118 L218 164 L262 150', '#110E0F', 21) + linha('M180 118 L218 164 L262 150', VIT2, 16)
        + linha('M104 112 L122 146 L78 134', '#110E0F', 15) + linha('M104 112 L122 146 L78 134', VIT2, 10) + certo(262, 70, 18))}
      ${passos([[0, .25, 'Afaste objetos, apoie a cabeça'], [.25, .5, 'Nada na boca e não segure'], [.5, .76, 'Marque o tempo'], [.76, 1, 'Parou? Vire de lado']], d, 24)}
      ${texto(160, 196, 'Ligue 192 se for a primeira vez', TXT, 12)}`);
  };

  const acucar = () => quadro('Açúcar baixo: se acordada, dar açúcar ou suco; se desacordada, nada na boca e ligar 192', `
    ${chao()}${linha('M160 34 V178', '#4A4146', 2)}
    ${empe(64, VIT, VIT2, 'M64 80 L48 120', 'M64 80 L100 98 L88 68')}
    <g><animateTransform attributeName="transform" type="rotate" values="0 86 64;-35 86 64;0 86 64" dur="2.4s" repeatCount="indefinite"/>${caixa(80, 52, 18, 26, '#FF8A3D')}</g>
    ${certo(128, 62, 15)}
    ${bola(188, 156, 12, VIT)}${linha('M204 160 H254', VIT, 20)}${linha('M254 160 L296 164', VIT, 13)}
    ${caixa(182, 92, 18, 28, '#FF8A3D')}${xis(191, 106, 20)}${fone(266, 90, '192')}
    ${texto(80, 22, 'Acordada', VERDE, 15)}${texto(240, 22, 'Desacordada', VERM, 15)}
    ${texto(80, 195, 'Açúcar ou suco', TXT, 13)}${texto(240, 195, 'Nada na boca', TXT, 13)}`);

  const calor = () => {
    const d = 12;
    return quadro('Insolação: levar para a sombra, molhar com muita água fria e ligar 192', `<g transform="translate(0,-5)">
      ${chao(182)}
      <g>${linha('M52 40 V28 M52 80 V92 M32 60 H20 M72 60 H84 M38 46 L30 38 M66 74 L74 82 M38 74 L30 82 M66 46 L74 38', AMAR, 4)}<animateTransform attributeName="transform" type="rotate" from="0 52 60" to="360 52 60" dur="12s" repeatCount="indefinite"/></g>
      ${bola(52, 60, 15, AMAR)}
      ${linha('M282 180 V100', '#6B5647', 13)}${bola(262, 80, 30, '#2F5C45')}${bola(290, 68, 28, '#3A6340')}${bola(236, 92, 22, '#3A6340')}
      <g>${move(['-70 0', '-70 0', '42 0', '42 0'], d, [0, .25, .45, 1])}
        ${bola(116, 166, 13, '#E49A6B')}${linha('M132 170 H184', VIT, 20)}${linha('M184 170 L226 173', VIT, 13)}</g>
      ${fase(.5, 1, d, gota(180, 116, 166, AGUA, .7) + gota(196, 108, 166, AGUA, .7, .25) + gota(212, 116, 166, AGUA, .7, .5) + gota(166, 110, 162, AGUA, .7, .35) + caixa(182, 92, 30, 20, CINZA))}
      ${fase(.75, 1, d, fone(122, 88, '192'))}</g>
      ${passos([[0, .25, 'Pele quente e confusão'], [.25, .5, 'Leve para a sombra'], [.5, .75, 'Muita água fria no corpo'], [.75, 1, 'Ligue 192']], d, 18)}
      ${texto(160, 195, 'É emergência: não espere', AMAR, 13)}`);
  };

  const adrenalina = () => {
    const d = 10;
    return quadro('Caneta de adrenalina na lateral do meio da coxa, segurar e ligar 192', `
      ${linha('M28 148 H214', VIT, 56)}${linha('M214 148 L286 168', VIT, 30)}${linha('M28 148 H96', '#4A5266', 58)}
      <g>${move(['0 -18', '0 -18', '0 0', '0 0', '0 -18'], d, [0, .2, .4, .85, 1])}
        ${caixa(132, 60, 24, 52, '#FFD166')}${caixa(136, 108, 16, 14, '#FF8A3D')}${caixa(134, 50, 20, 12, CINZA)}${linha('M182 54 L158 80', SOC, 13)}${bola(150, 84, 13, SOC)}</g>
      ${fase(.4, .66, d, linha('M112 112 L100 102 M176 112 L188 102', AMAR, 4) + texto(96, 84, 'clique!', AMAR, 15))}
      ${fase(.4, .85, d, relogio(262, 76, 22))}
      ${fase(.66, 1, d, fone(58, 74, '192'))}
      ${passos([[0, .4, '1. Na lateral da coxa'], [.4, .66, '2. Aperte e segure uns segundos'], [.66, 1, '3. Ligue 192, mesmo se melhorar']], d, 22)}
      ${texto(160, 196, 'Siga o que está escrito na caneta', TXT, 12)}`);
  };

  const choque = () => {
    const d = 10;
    return quadro('Choque: não encostar na pessoa, desligar o disjuntor e só então ajudar', `<g transform="translate(0,-6)">
      ${chao()}
      ${caixa(10, 138, 40, 30, CINZA)}${empe(92, VIT, VIT2, 'M92 80 L76 122', 'M92 80 L72 112 L44 144')}
      ${fase(0, .52, d, `<g>${anima('opacity', [1, .1, 1], .3)}${linha('M52 130 L44 116 L56 116 L46 100 M66 140 L78 132 M36 130 L22 120', AMAR, 4)}${linha('M112 56 L126 48 L118 66 L134 62', AMAR, 4)}</g>`)}
      ${caixa(250, 56, 48, 70, '#2B2427', `stroke="${TXT}" stroke-width="3"`)}${texto(274, 144, 'disjuntor', TXT, 11)}
      ${fase(0, .52, d, caixa(266, 66, 16, 26, VERM))}${fase(.52, 1, d, caixa(266, 92, 16, 26, VERDE))}
      ${fase(0, .36, d, `<g>${move(['20 0', '0 0', '20 0'], 1.4, [0, .5, 1])}${linha('M190 92 L140 96', SOC, 14)}${bola(134, 96, 11, SOC)}</g>` + xis(138, 96, 22))}
      ${fase(.36, .68, d, `<g>${move(['0 -10', '0 14', '0 -10'], 1.6, [0, .55, 1])}${linha('M200 130 L262 82', SOC, 14)}${bola(266, 80, 11, SOC)}</g>`)}
      ${fase(.68, 1, d, certo(190, 90, 24))}</g>
      ${passos([[0, .36, 'Não encoste na pessoa!'], [.36, .68, 'Desligue o disjuntor'], [.68, 1, 'Agora sim: veja se respira']], d, 22)}
      ${texto(160, 195, 'Fio de rua: fique longe e ligue 193', AMAR, 12)}`);
  };

  const boia = () => {
    const d = 4, onda = k => `M128 ${150 + k} Q152 ${140 - k} 176 ${150 + k} T224 ${150 + k} T272 ${150 + k} T320 ${150 + k} V200 H128 Z`;
    return quadro('Afogamento: não entrar na água, jogar algo que boie e ligar 193', `
      ${linha('M0 182 H128', '#4A4146', 6)}${empe(56, SOC, SOC2, 'M56 80 L38 118', 'M56 80 L86 70 L102 48')}
      <g>${move(['0 0', '0 6', '0 0'], 1.6, [0, .5, 1])}${bola(264, 140, 14, VIT)}${linha('M254 154 L232 112', VIT, 10, anima('d', ['M254 154 L232 112', 'M254 154 L250 104', 'M254 154 L232 112'], .9))}</g>
      <path d="${onda(0)}" fill="#1F6E9C" opacity="0.92">${anima('d', [onda(0), onda(7), onda(0)], 1.6)}</path>
      <g><animateMotion path="M108 62 Q180 34 240 146" keyTimes="0;0.55;1" keyPoints="0;1;1" calcMode="linear" dur="${d}s" repeatCount="indefinite"/>${caixa(-9, -16, 18, 32, '#BFE9FF')}${caixa(-5, -22, 10, 8, VERM)}</g>
      ${texto(160, 22, 'Jogue algo que boie', TXT, 15)}
      ${texto(206, 56, 'Não pule!', AMAR, 14)}
      ${texto(62, 195, 'Ligue 193', VERDE, 14)}`);
  };

  const veneno = () => {
    const d = 10;
    return quadro('Intoxicação: não dar leite, não provocar vômito, ligar e levar a embalagem', `
      ${caixa(34, 80, 50, 86, '#2563C9')}${caixa(48, 62, 22, 22, '#2563C9')}${caixa(46, 52, 26, 12, VERM)}${caixa(40, 104, 38, 38, '#FFD166')}${texto(59, 132, '!', '#17141B', 26)}
      ${fase(0, .33, d, linha('M180 72 L188 148 H228 L236 72', TXT, 5) + caixa(190, 98, 36, 46, '#F4F4F4') + xis(208, 108, 36))}
      ${fase(.33, .66, d, bola(216, 108, 44, VIT) + bola(202, 94, 4, SOC2) + bola(232, 94, 4, SOC2) + `<ellipse cx="216" cy="126" rx="12" ry="9" fill="${SOC2}"/>` + linha('M272 150 L220 128', SOC, 12) + xis(216, 112, 36))}
      ${fase(.66, 1, d, `<g>${anima('opacity', [1, .5, 1], 1)}${caixa(132, 68, 172, 66, '#2A1519', `stroke="${SOC}" stroke-width="4"`)}${texto(218, 96, '0800 722 6001', TXT, 18)}${texto(218, 118, 'Disque-Intoxicação', AMAR, 12)}</g>`)}
      ${passos([[0, .33, 'Não dê leite'], [.33, .66, 'Não force o vômito'], [.66, 1, 'Ligue. Passou mal? 192']], d, 24)}
      ${texto(160, 192, 'Guarde a embalagem do produto', VERDE, 13)}`);
  };

  const olho = () => quadro('Produto no olho: lavar com muita água corrente por vários minutos', `
    <path d="M62 120 Q150 56 238 120 Q150 184 62 120 Z" fill="#F4F4F4" stroke="${VIT}" stroke-width="12" stroke-linejoin="round"/>
    ${bola(150, 120, 30, '#6B4A32')}${bola(150, 120, 13, '#17141B')}${bola(159, 111, 5, '#fff')}
    ${linha('M294 30 H240 Q222 30 214 46', CINZA, 15)}
    ${linha('M214 50 Q196 82 166 108', AGUA, 12, anima('stroke-dashoffset', [28, 0], .5), 'stroke-dasharray="20 8"')}
    ${gota(128, 134, 186, AGUA, .8)}${gota(106, 130, 182, AGUA, .8, .3)}${gota(86, 124, 176, AGUA, .8, .55)}
    ${relogio(282, 98, 20)}${texto(282, 138, 'vários', AMAR, 12)}${texto(282, 152, 'minutos', AMAR, 12)}
    ${texto(130, 26, 'Muita água corrente', TXT, 14)}
    ${texto(160, 197, 'Deixe a água escorrer para fora', TXT, 12)}`);

  const picada = () => {
    const d = 14, nao = (x, t, corpo) => caixa(x - 36, 62, 72, 66, '#2B2427') + corpo + xis(x, 90, 24) + texto(x, 146, t, TXT, 12);
    return quadro('Picada: lavar, ficar parado e ir ao hospital; sem torniquete, corte ou sucção', `
      ${fase(0, .5, d, linha('M114 70 L126 122 L122 168', VIT, 44) + linha('M122 172 H158', VIT, 22) + bola(118, 130, 4, SANGUE) + bola(132, 130, 4, SANGUE)
        + linha('M204 172 q10 -16 24 0 q14 16 28 0 q8 -10 18 -6', '#5E8C3A', 9) + bola(276, 166, 7, '#5E8C3A'))}
      ${fase(0, .25, d, gota(116, 54, 128, AGUA, .7) + gota(128, 50, 128, AGUA, .7, .3) + caixa(106, 32, 34, 15, CINZA) + caixa(184, 112, 36, 24, '#F5B7C5'))}
      ${fase(.25, .5, d, texto(232, 76, 'sem andar,', AMAR, 14) + texto(232, 94, 'sem anéis', AMAR, 14) + bola(232, 122, 13, 'none', '', `stroke="${AMAR}" stroke-width="5"`))}
      ${fase(.5, .76, d, nao(60, 'torniquete', linha('M40 92 H80', VIT, 22) + caixa(54, 76, 12, 34, SOC))
        + nao(160, 'cortar', linha('M142 108 L176 74', CINZA, 9) + linha('M142 108 L132 118', '#8B5E3C', 11))
        + nao(260, 'chupar', `<ellipse cx="260" cy="94" rx="18" ry="11" fill="none" stroke="${SOC}" stroke-width="8"/>`))}
      ${fase(.76, 1, d, caixa(110, 74, 100, 96, '#F4F4F4') + caixa(146, 138, 28, 32, '#4A5266') + linha('M160 88 V124 M142 106 H178', VERM, 12) + `<g>${anima('opacity', [1, .3, 1], .9)}${texto(160, 56, 'HOSPITAL', VERDE, 16)}</g>`)}
      ${passos([[0, .25, 'Lave com água e sabão'], [.25, .5, 'Calma e parado'], [.5, .76, 'NÃO faça isso'], [.76, 1, 'Vá logo: só o soro trata']], d, 22)}`);
  };

  const transito = () => {
    const d = 9;
    return quadro('Acidente: ligar o pisca-alerta, sinalizar com o triângulo e chamar socorro', `
      ${linha('M0 168 H320', '#3A3A40', 34)}${linha('M10 168 H310', AMAR, 3, '', 'stroke-dasharray="18 16"')}
      ${caixa(184, 112, 100, 34, CINZA)}${caixa(204, 90, 56, 30, CINZA)}${bola(204, 148, 12, '#17141B', '', `stroke="${TXT}" stroke-width="3"`)}${bola(264, 148, 12, '#17141B', '', `stroke="${TXT}" stroke-width="3"`)}
      <g>${anima('opacity', [1, 0, 1], .7)}${bola(188, 122, 7, '#FF9F1C')}${bola(280, 122, 7, '#FF9F1C')}</g>
      ${fase(.34, 1, d, `<g>${move(['90 0', '90 0', '0 0', '0 0'], d, [0, .34, .5, 1])}${linha('M58 108 L34 150 H82 Z', VERM, 8)}</g>`)}
      ${fase(.67, 1, d, fone(130, 92, '192'))}
      ${passos([[0, .34, '1. Pisca-alerta ligado'], [.34, .67, '2. Triângulo bem antes'], [.67, 1, '3. Ligue 192 ou 193']], d, 22)}
      ${texto(160, 196, 'Só chegue perto se estiver seguro', TXT, 12)}`);
  };

  const capacete = () => {
    const d = 9;
    return quadro('Motociclista caído: não tirar o capacete, a não ser que não consiga respirar', `
      ${chao(174)}${fase(.5, 1, d, linha('M212 112 V150', SOC2, 30) + bola(212, 92, 17, SOC))}${linha('M112 154 H186', '#4A5266', 30)}${linha('M188 154 L250 160 L296 162', '#3A3342', 20)}${linha('M126 162 L176 166', '#6B7280', 9)}
      ${bola(78, 146, 30, '#C8102E')}<path d="M66 122 Q84 114 102 130 L98 142 L70 136 Z" fill="#BFE9FF"/>
      ${fase(0, .5, d, `<g>${move(['0 0', '-14 -4', '0 0'], 1.2, [0, .5, 1])}${linha('M20 74 L42 122', SOC, 13)}${bola(46, 130, 11, SOC)}</g>` + xis(46, 108, 24))}
      ${fase(.5, 1, d, caixa(48, 52, 134, 44, '#2B2427') + linha('M182 82 L194 90', '#2B2427', 6) + texto(115, 72, 'Não se mexa,', AMAR, 13) + texto(115, 88, 'já vem ajuda', AMAR, 13))}
      ${passos([[0, .5, 'Não tire o capacete'], [.5, 1, 'Peça para ficar parado']], d, 24)}
      ${texto(160, 196, 'Só tire se ele não conseguir respirar', TXT, 12)}`);
  };

  Object.assign(PS_ANIM, { torniquete, encravado, fratura, coluna, nariz, infarto, avc, desmaio, convulsao, acucar, calor, adrenalina, choque, boia, veneno, olho, picada, transito, capacete });
})();
