'use strict';
/* Desenhos das sessões 1 a 3: segurança, parada cardíaca e engasgo */

(() => {
  const { linha, bola, texto, anima, move, so, passos, conta, quadro, SOC, SOC2, VIT, VIT2, CHAO, TXT, VERDE, AMAR, SANGUE } = PS_ANIM.h;
  const VERM = '#FF4D5E', CINZA = '#8A8F99';

  /* peças repetidas (também usadas no anim3) */
  const fase = (a, b, d, corpo) => `<g opacity="${a ? 0 : 1}">${so(a, b, d)}${corpo}</g>`;
  const chao = (y = 184) => linha(`M12 ${y} H308`, CHAO, 4);
  const xis = (x, y, r = 16) => linha(`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`, VERM, 6);
  const certo = (x, y, r = 13) => linha(`M${x - r} ${y} L${x - r / 3} ${y + r * .7} L${x + r} ${y - r * .8}`, VERDE, 6);
  const caixa = (x, y, w, h, cor, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${cor}" ${extra}/>`;
  const fone = (x, y, t) => caixa(x - 27, y - 36, 54, 72, '#2A1519', `stroke="${SOC}" stroke-width="4"`) + texto(x, y + 5, t, TXT, t.length > 3 ? 9 : 17);
  // pessoa em pé: x do corpo, cores e os dois braços (caminhos)
  const empe = (x, cor, cor2, b1 = `M${x} 80 L${x - 16} 122`, b2 = `M${x} 80 L${x + 16} 122`) =>
    linha(`M${x} 124 L${x - 12} 178`, cor2, 15) + linha(`M${x} 124 L${x + 12} 178`, cor, 15) + linha(`M${x} 74 V122`, cor, 26)
    + bola(x, 49, 15, cor) + linha(b1, cor2, 10) + linha(b2, cor, 10);
  // pessoa deitada no chão, cabeça à esquerda; "peito" recebe a animação da respiração
  const PEITO = y => `M84 144 Q130 ${y} 186 146 L186 165 L84 165 Z`;
  const deitada = (peito = '', pernas = linha('M190 155 L250 160 L298 163', VIT, 19)) =>
    bola(58, 150, 15, VIT) + linha('M72 157 H86', VIT, 12) + pernas
    + `<path d="${PEITO(136)}" fill="${VIT}" stroke="${VIT}" stroke-width="6" stroke-linejoin="round">${peito}</path>` + linha('M96 164 L168 166', VIT2, 8);
  PS_ANIM.p = { fase, chao, xis, certo, caixa, fone, empe, deitada, PEITO, VERM, CINZA };

  const seguro = () => {
    const d = 10, anel = (a, b, x, y, r) => fase(a, b, d, bola(x, y, r, 'none', '', `stroke="${AMAR}" stroke-width="4" stroke-dasharray="9 7"`));
    const fogo = k => `M112 180 Q96 160 110 ${146 + k} Q112 162 122 ${132 - k} Q138 160 128 180 Z`;
    return quadro('Antes de chegar perto, olhar em volta: carro, fio solto e fogo', `
      ${chao(182)}
      <g>${move(['0 0', '12 0', '0 0'], 2, [0, .5, 1])}${caixa(16, 146, 70, 24, CINZA)}${caixa(30, 130, 38, 22, CINZA)}${bola(32, 172, 9, '#222', '', `stroke="${TXT}" stroke-width="3"`)}${bola(70, 172, 9, '#222', '', `stroke="${TXT}" stroke-width="3"`)}</g>
      <path d="${fogo(0)}" fill="#FF8A3D">${anima('d', [fogo(0), fogo(8), fogo(-4), fogo(0)], .7)}</path>
      ${bola(170, 170, 10, VIT)}${linha('M184 173 H224', VIT, 16)}${linha('M224 173 L262 175', VIT, 11)}
      ${linha('M300 182 V50', '#6B5647', 8)}${linha('M300 58 Q276 140 262 178', '#222', 4)}${linha('M300 58 Q276 140 262 178', CINZA, 2)}
      <g>${anima('opacity', [1, .1, 1], .35)}${linha('M252 166 L246 156 M264 164 L266 152 M274 170 L286 164', AMAR, 4)}</g>
      ${anel(.2, .4, 50, 152, 46)}${anel(.4, .6, 268, 158, 38)}${anel(.6, .8, 118, 158, 34)}
      ${passos([[0, .2, 'Pare e olhe em volta'], [.2, .4, 'Vem carro?'], [.4, .6, 'Tem fio solto?'], [.6, .8, 'Fogo, fumaça ou gás?'], [.8, 1, 'Perigo? Fique longe e ligue 193']], d, 24)}`);
  };

  const ligar = () => {
    const d = 10;
    const fala = (a, y, t) => fase(a, 1, d, caixa(126, y, 180, 27, '#2B2427') + linha(`M126 ${y + 9} L114 ${y + 14} L126 ${y + 19}`, '#2B2427', 4) + texto(216, y + 19, t, TXT, 13));
    return quadro('Ligar para o socorro e dizer onde é, o que aconteceu, quantas pessoas e se respondem', `
      ${fone(62, 100, '192')}
      <g>${anima('opacity', [1, .15, 1], 1)}${linha('M98 74 Q110 86 102 100 M106 62 Q124 82 114 108', SOC, 4)}</g>
      ${fala(.1, 38, 'Onde é?')}${fala(.28, 72, 'O que aconteceu?')}${fala(.46, 106, 'Quantas pessoas?')}${fala(.64, 140, 'Responde? Respira?')}
      ${texto(160, 22, 'Fale assim', TXT, 14)}
      ${fase(.82, 1, d, texto(160, 192, 'Não desligue: siga o atendente', VERDE, 14))}`);
  };

  const responde = () => quadro('Tocar firme nos ombros da pessoa e chamar alto', `
    ${chao(174)}${linha('M98 72 V140', SOC2, 36)}${bola(98, 40, 16, SOC)}
    ${deitada()}
    <g>${move(['0 0', '0 -9', '0 0', '0 -9', '0 0', '0 0'], 1.6, [0, .1, .2, .3, .4, 1])}
      ${linha('M82 74 L78 138', SOC, 12)}${linha('M114 74 L118 138', SOC, 12)}${bola(78, 140, 9, SOC)}${bola(118, 140, 9, SOC)}</g>
    <g>${anima('opacity', [1, .35, 1], 1.6)}${caixa(142, 46, 166, 46, '#2B2427')}${linha('M142 60 L126 52 L142 76', '#2B2427', 4)}
      ${texto(225, 66, 'VOCÊ ESTÁ', AMAR, 14)}${texto(225, 83, 'ME OUVINDO?', AMAR, 14)}</g>
    ${texto(160, 194, 'Toque firme nos ombros e chame alto', TXT, 13)}`);

  const respira = () => {
    const d = 10;
    return quadro('Olhar o peito por até dez segundos para ver se sobe e desce', `
      ${chao(174)}${deitada(anima('d', [PEITO(134), PEITO(112), PEITO(134), PEITO(112), PEITO(134)], d))}
      <g transform="translate(132 62)">${linha('M-34 0 Q0 -28 34 0 Q0 28 -34 0 Z', TXT, 4)}${bola(0, 0, 10, SOC)}</g>
      ${linha('M132 86 V108', AMAR, 3, '', 'stroke-dasharray="4 7"')}
      ${Array.from({ length: 10 }, (_, i) => fase(i / 10, (i + 1) / 10, d, texto(262, 92, 10 - i, AMAR, 40))).join('')}
      ${texto(262, 110, 'segundos', TXT, 11)}
      ${texto(160, 22, 'O peito sobe e desce?', TXT, 14)}
      ${texto(160, 194, 'Ronco ou suspiro solto não vale', AMAR, 13)}`);
  };

  const parada = () => {
    const d = 9, coracao = cor => `<path d="M0 26 C-46 -6 -24 -46 0 -18 C24 -46 46 -6 0 26 Z" fill="${cor}"/>`;
    const pulso = 'M136 104 H158 L166 80 L176 128 L184 104 H214 L222 80 L232 128 L240 104 H270 L278 80 L288 128 L296 104 H306';
    return quadro('O coração para de bombear: a pessoa não responde e não respira', `
      ${fase(0, .34, d, `<g transform="translate(76 108)"><g><animateTransform attributeName="transform" type="scale" values="1;1.18;1;1" keyTimes="0;0.2;0.4;1" dur="0.8s" repeatCount="indefinite"/>${coracao(SOC)}</g></g>`
        + linha(pulso, VERDE, 4, anima('stroke-dashoffset', [300, 0], 1.6), 'stroke-dasharray="220 80"'))}
      ${fase(.34, 1, d, `<g transform="translate(76 108)">${coracao('#6B5F63')}</g>` + linha('M136 104 H306', VERM, 4))}
      ${passos([[0, .34, 'Coração batendo'], [.34, .66, 'Parou: cai e não responde'], [.66, 1, 'Cada minuto conta!']], d, 34)}
      ${fase(.66, 1, d, texto(160, 164, 'Ligue 192 e comece as compressões', VERDE, 14))}
      ${texto(160, 192, 'Não respira, ou só dá suspiros', TXT, 13)}`);
  };

  const sopro = () => {
    const d = 10, torax = y => `M150 138 Q224 ${y} 302 140 L302 168 L150 168 Z`;
    // vítima de perfil, de barriga para cima: topo da cabeça à esquerda, nariz para cima
    const cabeca = linha('M122 156 H156', VIT, 24) + bola(100, 148, 28, VIT) + linha('M80 130 Q64 148 80 168', VIT2, 11)
      + bola(106, 119, 7, VIT) + bola(125, 131, 8, VIT) + linha('M108 127 L117 129', SOC2, 4) + linha('M92 133 H101', SOC2, 4);
    const socorrista = (tronco, x, y) => linha(tronco, SOC2, 30) + bola(x, y, 19, SOC);
    return quadro('Boca a boca: inclinar a cabeça, levantar o queixo, tapar o nariz e soprar até o peito subir', `
      ${chao(180)}
      ${fase(0, .6, d, socorrista('M196 150 L178 98', 168, 72))}
      ${fase(.6, 1, d, `<g>${move(['16 -20', '16 -20', '0 0', '0 0', '14 -16'], d, [0, .6, .66, .9, 1])}${socorrista('M196 150 L142 104', 120, 106)}</g>`)}
      <path d="${torax(132)}" fill="${VIT}" stroke="${VIT}" stroke-width="6" stroke-linejoin="round">${anima('d', [torax(132), torax(132), torax(100), torax(132), torax(132)], d, [0, .66, .8, .94, 1])}</path>
      ${cabeca}
      ${fase(0, .3, d, linha('M176 102 Q128 70 84 122', SOC, 11) + linha('M180 110 L133 136', SOC, 11) + linha('M62 96 Q46 112 50 136 M40 126 L50 138 L60 128', AMAR, 4))}
      ${fase(.3, .6, d, linha('M176 102 Q132 76 104 110', SOC, 10) + bola(98, 117, 7, SOC) + bola(114, 117, 7, SOC) + linha('M180 110 L133 136', SOC, 11))}
      ${fase(.6, 1, d, linha('M148 108 Q122 88 100 114', SOC, 9) + bola(99, 118, 7, SOC) + linha('M158 118 L134 138', SOC, 10)
        + linha('M236 108 V86 M227 95 L236 85 L245 95', VERDE, 4) + texto(272, 100, 'sobe', VERDE, 14))}
      ${passos([[0, .3, '1. Cabeça pra trás, queixo pra cima'], [.3, .6, '2. Tape o nariz'], [.6, 1, '3. Sopre 1 segundo: o peito sobe']], d, 24)}
      ${texto(160, 195, 'Só se souber: 30 compressões e 2 sopros', VERDE, 12)}`);
  };

  const dea = () => {
    const d = 12, pa = (x, y) => caixa(x, y, 30, 38, '#F4F4F4', `stroke="${SOC}" stroke-width="3"`) + linha(`M${x + 8} ${y + 26} L${x + 14} ${y + 14} L${x + 17} ${y + 22} L${x + 22} ${y + 10}`, SOC, 2);
    return quadro('Desfibrilador: ligar, colar uma pá no alto do peito direito e outra na lateral esquerda, afastar e voltar às compressões', `
      ${linha('M82 82 L60 176', VIT, 20)}${linha('M198 82 L220 176', VIT, 20)}
      <path d="M86 66 Q140 46 194 66 L184 176 L96 176 Z" fill="${VIT}" stroke="${VIT}" stroke-width="10" stroke-linejoin="round"/>
      ${bola(140, 40, 17, VIT)}${bola(140, 150, 3, VIT2)}
      ${caixa(240, 112, 66, 56, '#C8102E')}${texto(273, 146, 'DEA', '#fff', 16)}
      ${bola(252, 124, 5, VERDE, anima('opacity', [1, .1, 1], .6))}
      ${fase(.2, 1, d, linha('M118 92 Q180 30 254 112', TXT, 2) + linha('M176 144 Q214 150 240 142', TXT, 2)
        + `<g>${move(['-50 -20', '-50 -20', '0 0', '0 0'], d, [0, .2, .3, 1])}${pa(98, 74)}</g><g>${move(['60 30', '60 30', '0 0', '0 0'], d, [0, .24, .36, 1])}${pa(160, 126)}</g>`)}
      ${fase(.5, .75, d, `<g>${anima('opacity', [1, 0, 1], .4)}${linha('M150 80 L126 118 H148 L132 154', AMAR, 7)}</g>` + xis(40, 70, 13) + texto(40, 100, 'mãos', TXT, 11) + texto(40, 113, 'fora', TXT, 11))}
      ${fase(.75, 1, d, bola(141, 108, 24, 'none', anima('r', [20, 34], .55) + anima('opacity', [1, 0], .55), `stroke="${SOC}" stroke-width="3"`)
        + `<g>${move(['0 0', '0 5', '0 0'], .55, [0, .45, 1])}${linha('M148 99 H166 M150 108 H170 M148 117 H166', SOC, 7)}${caixa(122, 94, 30, 29, SOC)}${caixa(126, 99, 20, 19, SOC2)}${linha('M144 103 H160 M144 112 H160', SOC2, 6)}</g>`
        + texto(34, 100, '30 vezes', AMAR, 13) + texto(34, 115, 'forte', TXT, 11))}
      ${passos([[0, .2, '1. Ligue: ele fala o que fazer'], [.2, .5, '2. Cole as pás no peito nu e seco'], [.5, .75, '3. Ninguém encosta!'], [.75, 1, '4. Volte logo às compressões']], d, 18)}
      ${texto(160, 196, 'Siga sempre o desenho das pás', VERDE, 12)}`);
  };

  const crianca = () => {
    const t = .55, kt = [0, .45, 1], peito = y => `M112 150 Q148 ${y} 196 152 L196 166 L112 166 Z`;
    return quadro('Na criança, uma ou duas mãos no meio do peito, afundando cerca de 5 centímetros', `
      ${chao(174)}<g>${move(['0 0', '0 9', '0 0'], t, kt)}${linha('M156 84 V140', SOC2, 34)}${bola(156, 54, 15, SOC)}</g>
      ${bola(92, 156, 13, VIT)}${linha('M104 161 H114', VIT, 10)}${linha('M198 159 L236 164 L262 166', VIT, 14)}
      <path d="${peito(140)}" fill="${VIT}" stroke="${VIT}" stroke-width="6" stroke-linejoin="round">${anima('d', [peito(140), peito(160), peito(140)], t, kt)}</path>
      <g>${move(['0 0', '0 9', '0 0'], t, kt)}${linha('M154 86 L148 136', SOC, 13)}${linha('M141 139 H155', SOC, 14)}</g>
      ${linha('M140 88 Q104 96 90 140', SOC, 11)}
      ${linha('M184 126 V152 M179 132 L184 126 L189 132 M179 146 L184 152 L189 146', VERDE, 3)}${texto(218, 142, '5 cm', VERDE, 14)}
      ${texto(160, 22, 'Criança: uma ou duas mãos', TXT, 14)}
      ${texto(262, 80, '100 a 120', AMAR, 17)}${texto(262, 96, 'por minuto', TXT, 11)}
      ${texto(160, 194, 'A outra mão segura a cabeça', TXT, 13)}`);
  };

  const bebercp = () => quadro('No bebê, os dois polegares no meio do peito com as mãos abraçando o tórax', `<g transform="translate(0,-10)">
    ${linha('M74 182 Q108 170 132 144', SOC2, 30)}${linha('M246 182 Q212 170 188 144', SOC2, 30)}
    ${linha('M146 156 L136 182 M174 156 L184 182', VIT, 17)}${linha('M134 102 L104 86 M186 102 L216 86', VIT, 14)}
    <ellipse cx="160" cy="126" rx="34" ry="40" fill="${VIT}"/>${bola(160, 62, 26, VIT)}
    ${bola(151, 58, 3, SOC2)}${bola(169, 58, 3, SOC2)}${linha('M153 72 Q160 77 167 72', SOC2, 3)}
    ${bola(160, 114, 12, VIT2, anima('r', [8, 18, 8], .55, [0, .45, 1]))}
    <g>${move(['0 0', '0 -4', '0 0'], .55, [0, .45, 1])}
      ${linha('M126 148 L151 117', '#110E0F', 20)}${linha('M194 148 L169 117', '#110E0F', 20)}
      ${linha('M126 148 L151 117', SOC, 15)}${linha('M194 148 L169 117', SOC, 15)}</g>
    ${texto(262, 88, '4 cm', VERDE, 18)}${texto(262, 104, 'de fundo', TXT, 11)}
    ${texto(56, 88, '100 a 120', AMAR, 15)}${texto(56, 104, 'por minuto', TXT, 11)}</g>
    ${texto(160, 20, 'Bebê: dois polegares', TXT, 14)}
    ${texto(160, 197, 'Ou a base de uma mão', TXT, 12)}`);

  const sinal = () => quadro('Quem tosse forte deve continuar tossindo; quem não fala nem respira precisa de ajuda na hora', `
    ${chao()}${linha('M160 36 V176', CHAO, 2)}
    ${empe(72, VIT, VIT2, 'M72 80 L56 122', 'M72 80 L104 92 L86 60')}
    <g>${anima('opacity', [0, 1, 0], .7)}${linha('M96 46 L112 40 M98 56 L118 56 M96 66 L112 74', VERDE, 4)}</g>
    ${empe(236, VIT, VIT2, 'M236 80 L204 100 L230 70', 'M236 80 L268 100 L242 70')}
    ${bola(236, 49, 15, '#6C7BD9', anima('opacity', [0, .9, 0], 2.4))}
    <g>${anima('opacity', [1, .2, 1], .6)}${texto(288, 58, '!', VERM, 34)}</g>
    ${texto(80, 22, 'Tosse forte', VERDE, 14)}${texto(240, 22, 'Sem voz e sem ar', VERM, 14)}
    ${texto(80, 195, 'Deixe tossir', VERDE, 13)}${texto(240, 195, 'Aja agora!', AMAR, 13)}`);

  // bebê apoiado no antebraço, com a cabeça mais baixa que o corpo
  const antebraco = () => linha('M28 98 L232 164', SOC2, 26) + linha('M232 164 L250 150', SOC2, 14);
  const bebetapas = () => {
    const t = .9;
    return quadro('Bebê de bruços no antebraço, cabeça baixa, cinco tapas entre as omoplatas', `
      ${antebraco()}${linha('M112 108 L84 130 M118 114 L108 146', VIT2, 13)}
      ${linha('M112 102 L186 126', VIT, 38)}${bola(218, 140, 22, VIT)}${linha('M180 136 L196 166', VIT, 12)}
      <g>${move(['0 0', '0 0', '0 27', '0 0'], t, [0, .45, .66, 1])}${linha('M104 40 L140 60', SOC, 14)}${linha('M138 62 H174', SOC, 18)}</g>
      <g opacity="0">${so(.66, .88, t)}${linha('M128 92 L114 84 M184 98 L198 90', AMAR, 4)}</g>
      ${conta(5, t * 5, 276, 62)}${texto(276, 80, 'tapas', TXT, 11)}
      ${texto(184, 22, 'Cabeça mais baixa que o corpo', TXT, 13)}
      ${texto(160, 196, 'Base da mão, entre as omoplatas', TXT, 13)}`);
  };
  const bebepeito = () => {
    const t = .9;
    return quadro('Bebê de barriga para cima no antebraço, cinco apertos no meio do peito', `
      ${antebraco()}${linha('M112 104 L86 86 M118 100 L106 70', VIT2, 13)}
      ${linha('M112 102 L186 126', VIT, 38)}${bola(218, 138, 22, VIT)}
      ${bola(215, 130, 3, SOC2)}${bola(228, 134, 3, SOC2)}${linha('M213 143 Q219 148 225 148', SOC2, 3)}
      <g>${move(['0 -8', '0 -8', '0 8', '0 -8'], t, [0, .35, .6, 1])}${linha('M112 42 L146 70', SOC, 15)}${bola(148, 78, 11, SOC)}${linha('M152 70 L170 66', SOC, 8)}</g>
      ${conta(5, t * 5, 276, 62)}${texto(276, 80, 'apertos', TXT, 11)}
      ${texto(184, 22, 'Vire de barriga para cima', TXT, 13)}
      ${texto(160, 196, 'Meio do peito, com a base da mão', TXT, 13)}`);
  };

  const cadeira = () => quadro('Sozinho e engasgado: forçar a barriga, acima do umbigo, contra o encosto de uma cadeira', `<g transform="translate(0,-9)">
    ${chao()}${linha('M172 128 V180 M230 148 V180 M172 148 H232 M160 126 H186', '#8B5E3C', 9)}
    <g>${move(['0 -9', '0 4', '0 -9'], 1, [0, .4, 1])}
      ${linha('M122 180 L134 122', VIT2, 15)}${linha('M148 180 L138 122', VIT, 16)}
      ${linha('M136 120 L196 96', VIT, 28)}${bola(218, 90, 15, VIT)}${linha('M192 102 L206 146', VIT2, 10)}</g>
    <g>${anima('opacity', [.3, 1, .3], 1)}${linha('M172 40 V72 M162 62 L172 74 L182 62', AMAR, 5)}</g>
    ${fone(46, 86, '192')}${texto(46, 140, 'linha', TXT, 11)}${texto(46, 153, 'aberta', TXT, 11)}</g>
    ${texto(160, 22, 'Barriga no encosto da cadeira', TXT, 14)}
    ${texto(268, 112, 'jogue o', VERDE, 13)}${texto(268, 128, 'peso', VERDE, 13)}
    ${texto(160, 195, 'Acima do umbigo, com força', TXT, 13)}`);

  const gravida = () => {
    const t = 1.1, kt = [0, .35, .55, 1], solto = 'M154 90 Q176 112 202 90', puxa = 'M154 90 Q166 108 190 90';
    return quadro('Em grávidas, os apertos são no meio do peito, puxando para trás', `
      ${chao(188)}${linha('M170 182 L177 126', VIT2, 15)}${linha('M188 182 L180 126', VIT, 18)}
      ${linha('M178 126 L181 80', VIT, 30)}${bola(194, 112, 17, VIT)}${bola(190, 54, 15, VIT)}
      ${linha('M128 182 L142 126', SOC2, 18)}${linha('M156 182 L146 126', SOC2, 15)}${linha('M144 126 L154 82', SOC2, 28)}${bola(152, 52, 16, SOC)}
      ${linha(solto, SOC, 12, anima('d', [solto, solto, puxa, solto], t, kt))}
      ${bola(202, 90, 9, SOC, anima('cx', [202, 202, 190, 202], t, kt), `stroke="${TXT}" stroke-width="2"`)}
      ${linha('M246 90 H218 M228 81 L217 90 L228 99', VERDE, 4)}${texto(262, 114, 'pra trás', VERDE, 13)}
      ${conta(5, t * 5, 62, 70)}${texto(62, 88, 'apertos', TXT, 11)}
      ${texto(160, 20, 'No meio do peito, não na barriga', TXT, 14)}`);
  };

  Object.assign(PS_ANIM, { seguro, ligar, responde, respira, parada, sopro, dea, crianca, bebercp, sinal, bebetapas, bebepeito, cadeira, gravida });
})();
