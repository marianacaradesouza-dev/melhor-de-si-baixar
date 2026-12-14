'use strict';
/* =========================================================
   Primeiros Socorros: a historinha da trilha (a caveira enfermeira
   vai até o hospital e passa pelas alas) e as marcas d'água da aba
   Estudos. Mesmo traço da trilha de Investimentos.
   ========================================================= */

const PS_TONS = { 101: ['#2F5C45', '#8FCB76', '#1C3A33'], 102: ['#243B55', '#7FB6C9', '#101C2A'], 103: ['#4A362E', '#E0A27A', '#241A17'],
  104: ['#24493F', '#7FD8B0', '#10241F'], 105: ['#2A3050', '#8890C4', '#111527'], 106: ['#3E3A46', '#C9C2D8', '#1A171F'],
  107: ['#1E454C', '#7FC9C9', '#0E2529'], 108: ['#232B4C', '#7F8AC9', '#0B1026'] };
const PS_LUGAR = ['Indo pro hospital', 'UTI', 'Pediatria', 'Sala de curativos', 'Enfermaria', 'Pronto-socorro', 'Sala de cirurgia', 'De noite, saindo do hospital'];

const PS_ARTE = (() => {
  const g = (x, y, corpo, e = 1, atraso = .2, vira = false) => `<g transform="translate(${x} ${y}) scale(${vira ? -e : e} ${e})"><g class="v" style="animation-delay:${atraso}s">${corpo}</g></g>`;
  const sombra = (rx = 24, cx = 4) => `<ellipse cx="${cx}" cy="1" rx="${rx}" ry="${rx * .22}" fill="#000" opacity=".3"/>`;
  const txt = (x, y, t, cor, tam = 11, extra = '') => `<text x="${x}" y="${y}" fill="${cor}" font-size="${tam}" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif" ${extra}>${t}</text>`;
  const cruz = (x, y, t, cor = '#D3334F') => `<path d="M${x - t / 6} ${y - t / 2}h${t / 3}v${t / 3}h${t / 3}v${t / 3}h${-t / 3}v${t / 3}h${-t / 3}v${-t / 3}h${-t / 3}v${-t / 3}h${t / 3}Z" fill="${cor}"/>`;

  /* ---- caveiras ---- */
  // cabeça de frente, centrada em (100,108)
  const cranio = (touca) => `<path d="M100 58C66 58 50 82 52 108C53 122 60 128 66 132L68 148C69 158 76 162 84 162H116C124 162 131 158 132 148L134 132C140 128 147 122 148 108C150 82 134 58 100 58Z" fill="url(#ps-osso)"/>
    <ellipse cx="80" cy="112" rx="13" ry="15" fill="#16100F"/><ellipse cx="120" cy="112" rx="13" ry="15" fill="#16100F"/>
    <path d="M100 126L93 141Q100 146 107 141Z" fill="#16100F"/><path d="M82 151H118M90 145V159M100 145V160M110 145V159" stroke="#16100F" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    ${touca ? `<path d="M56 76L65 36Q100 22 135 36L144 76Q100 60 56 76Z" fill="url(#ps-touca)" stroke="#BFB6A8" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 68Q100 53 140 68" fill="none" stroke="#D9D0C2" stroke-width="3"/>${cruz(100, 46, 24)}` : ''}`;
  const cabeca = (x, y, e, touca) => `<g transform="translate(${x} ${y}) scale(${e}) translate(-100 -108)">${cranio(touca)}</g>`;
  // a enfermeira da historinha, com os pés em (0,0)
  const enfermeira = () => `${sombra(18, 2)}<path d="M-7 -12V0M7 -12V0" stroke="#24524A" stroke-width="7" stroke-linecap="round"/>
    <path d="M-12 -38Q0 -43 12 -38L18 -10H-18Z" fill="url(#ps-roupa)"/><path d="M-12 -34L-21 -18M12 -34L21 -20" stroke="#4FA29A" stroke-width="6" stroke-linecap="round"/>
    ${cruz(0, -26, 10, '#F4F4F4')}${cabeca(0, -57, .36, true)}`;

  /* ---- móveis e aparelhos (base em 0,0) ---- */
  const cama = (manta = '#6C8FD6', paciente = true) => `${sombra(46, 0)}<rect x="-42" y="-10" width="84" height="6" rx="2" fill="#7C8296"/><circle cx="-34" cy="-1" r="4" fill="#3B3F4D"/><circle cx="34" cy="-1" r="4" fill="#3B3F4D"/>
    <rect x="-46" y="-42" width="8" height="34" rx="3" fill="#9AA0B5"/><rect x="38" y="-28" width="7" height="20" rx="3" fill="#9AA0B5"/><rect x="-40" y="-22" width="80" height="13" rx="4" fill="#F1ECE4"/>
    <rect x="-37" y="-30" width="22" height="10" rx="5" fill="#fff"/>${paciente ? cabeca(-26, -34, .2, false) : ''}<path d="M-16 -25Q10 -34 40 -24V-9H-16Z" fill="${manta}"/><path d="M-16 -25V-9" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  const soro = () => `${sombra(14, 0)}<path d="M0 0V-72M-9 0H9M-8 -72H8" stroke="#A9AFC2" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="2" y="-70" width="13" height="20" rx="4" fill="#BFE6FF" opacity=".9"/><rect x="2" y="-60" width="13" height="10" rx="3" fill="#6CC4F5"/>
    <path d="M8 -50Q10 -30 24 -24" stroke="#6CC4F5" stroke-width="1.6" fill="none"/><circle cx="8.5" cy="-46" r="2" fill="#6CC4F5"><animate attributeName="cy" values="-48;-40" dur="1.1s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" repeatCount="indefinite"/></circle>`;
  const monitor = () => `${sombra(20, 0)}<path d="M0 0V-22M-13 0H13" stroke="#8B90A3" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="-28" y="-58" width="56" height="38" rx="6" fill="#2B2F3D" stroke="#A9AFC2" stroke-width="3"/>
    <path d="M-22 -38H-12L-8 -48L-3 -28L2 -42L6 -38H22" fill="none" stroke="#5CF08A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90" stroke-dashoffset="0"><animate attributeName="stroke-dashoffset" values="90;0;0" keyTimes="0;.7;1" dur="1.6s" repeatCount="indefinite"/></path><circle cx="19" cy="-50" r="3" fill="#E0233B"><animate attributeName="opacity" values="1;.2;1" dur=".8s" repeatCount="indefinite"/></circle>`;
  const dea = () => `<circle cx="0" cy="-18" r="34" fill="url(#ps-brilho)"/><rect x="-21" y="-36" width="42" height="36" rx="6" fill="#C8102E"/><rect x="-21" y="-36" width="42" height="9" rx="4" fill="#E2314E"/><path d="M0 -6C-14 -16 -12 -26 -5 -25Q-1 -25 0 -21Q1 -25 5 -25C12 -26 14 -16 0 -6Z" fill="#fff"/><path d="M2 -24L-4 -15H1L-2 -8L6 -18H1Z" fill="#C8102E"/>${txt(0, 12, 'DEA', '#F2EAD9', 10)}`;
  const placa = (t, cor = '#A3263A') => { const w = t.length * 8.2 + 22; return `<path d="M${-w / 3} -30V-18M${w / 3} -30V-18" stroke="#8B90A3" stroke-width="2.5"/><rect x="${-w / 2}" y="-18" width="${w}" height="24" rx="6" fill="${cor}" stroke="#F2EAD9" stroke-width="2"/>${txt(0, -2, t, '#FFF', 11.5, 'letter-spacing=".8"')}`; };
  const planta = () => `${sombra(16, 2)}<path d="M-11 -18H11L8 0H-8Z" fill="#B9653F"/><rect x="-13" y="-22" width="26" height="6" rx="2" fill="#D07A4E"/><path d="M0 -22C-22 -26 -20 -46 -8 -40C-12 -58 10 -60 8 -42C20 -52 26 -30 0 -22Z" fill="url(#copa)"/>`;
  const janela = () => `<rect x="-30" y="-48" width="60" height="50" rx="5" fill="url(#noite)" stroke="#9AA0B5" stroke-width="4"/><path d="M0 -48V2M-30 -23H30" stroke="#9AA0B5" stroke-width="3"/><circle cx="14" cy="-36" r="7" fill="#FFF3C4"/><circle cx="-18" cy="-38" r="1.5" fill="#fff"/><circle cx="-10" cy="-12" r="1" fill="#fff"/><circle cx="17" cy="-10" r="1.5" fill="#fff"/>`;
  const balao = cor => `<path d="M0 0Q-6 -14 2 -24" stroke="#C9C2D8" stroke-width="1.4" fill="none"/><ellipse cx="2" cy="-40" rx="13" ry="16" fill="${cor}"/><path d="M-2 -24L2 -28L6 -24Z" fill="${cor}"/><ellipse cx="-3" cy="-46" rx="3" ry="5" fill="#fff" opacity=".4"/>`;
  const mesa = () => `${sombra(36, 0)}<path d="M0 0V-26M-12 0H12" stroke="#8B5E3C" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-28" rx="36" ry="9" fill="#B5815A"/><rect x="-24" y="-36" width="32" height="8" rx="3" fill="#D9D0C2"/><ellipse cx="-10" cy="-36" rx="10" ry="4" fill="#fff"/><circle cx="-10" cy="-39" r="4" fill="#E2794A"/><rect x="14" y="-44" width="9" height="14" rx="2" fill="#6CC4F5"/>`;
  const banco = () => `${sombra(18, 0)}<path d="M-10 0V-18M10 0V-18M-10 -18V-42" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/><rect x="-13" y="-21" width="26" height="6" rx="3" fill="#B5815A"/><rect x="-14" y="-44" width="8" height="10" rx="3" fill="#B5815A"/>`;
  const berco = () => `${sombra(36, 0)}<path d="M-32 0V-38M32 0V-38M-32 -10H32M-32 -38H32M-19 -10V-38M-6 -10V-38M7 -10V-38M20 -10V-38" stroke="#D9C3A0" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-29" y="-20" width="58" height="10" rx="4" fill="#F4C6D0"/>${cabeca(-10, -26, .18, false)}<path d="M2 -22Q18 -30 29 -20H2Z" fill="#8FCB76"/>
    <path d="M0 -38V-62H18" stroke="#A9AFC2" stroke-width="2" fill="none"/><g>${'<circle cx="18" cy="-54" r="5" fill="#FFD54A"/><path d="M18 -62V-59" stroke="#A9AFC2"/>'}<animateTransform attributeName="transform" type="rotate" values="-12 18 -62;12 18 -62;-12 18 -62" dur="2.4s" repeatCount="indefinite"/></g>`;
  const armario = () => `${sombra(30, 0)}<rect x="-28" y="-66" width="56" height="66" rx="5" fill="#E9E4DA"/><rect x="-23" y="-61" width="46" height="56" rx="3" fill="#2B3A44"/><path d="M-23 -42H23M-23 -23H23" stroke="#E9E4DA" stroke-width="3"/>
    <rect x="-18" y="-56" width="8" height="13" rx="2" fill="#E2794A"/><rect x="-6" y="-53" width="10" height="10" rx="2" fill="#7FD8B0"/><rect x="9" y="-57" width="8" height="14" rx="2" fill="#6CC4F5"/><circle cx="-11" cy="-31" r="6" fill="#F4F4F4"/><circle cx="-11" cy="-31" r="2.5" fill="#2B3A44"/><rect x="2" y="-35" width="16" height="11" rx="2" fill="#E07A88"/><rect x="-18" y="-17" width="18" height="11" rx="2" fill="#F4F4F4"/>${cruz(-9, -11.5, 8)}<rect x="6" y="-19" width="10" height="13" rx="2" fill="#FFD54A"/>`;
  const pia = () => `${sombra(28, 0)}<rect x="-16" y="-26" width="32" height="26" rx="4" fill="#C9D3DC"/><path d="M-30 -38H30Q28 -22 0 -22Q-28 -22 -30 -38Z" fill="#F4F4F4"/><path d="M-10 -38V-56Q-10 -62 4 -62V-55" stroke="#A9AFC2" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="4" cy="-50" r="2.6" fill="#6CC4F5"><animate attributeName="cy" values="-52;-38" dur=".7s" repeatCount="indefinite"/></circle><circle cx="4" cy="-44" r="2" fill="#6CC4F5"><animate attributeName="cy" values="-50;-38" dur=".7s" begin=".35s" repeatCount="indefinite"/></circle>`;
  const carrinho = () => `${sombra(28, 0)}<path d="M-22 -5V-40M22 -5V-40M-24 -20H24M-24 -38H24" stroke="#A9AFC2" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-22" cy="-2" r="4" fill="#3B3F4D"/><circle cx="22" cy="-2" r="4" fill="#3B3F4D"/>
    <circle cx="-13" cy="-46" r="7" fill="#F4F4F4"/><circle cx="-13" cy="-46" r="2.5" fill="#BFB6A8"/><rect x="-2" y="-52" width="10" height="13" rx="2" fill="#B9653F"/><rect x="11" y="-49" width="11" height="10" rx="2" fill="#7FD8B0"/><rect x="-14" y="-32" width="28" height="10" rx="3" fill="#E9E4DA"/>`;
  const maca = () => `${sombra(46, 0)}<path d="M-30 -4L26 -20M30 -4L-26 -20" stroke="#A9AFC2" stroke-width="3.5"/><circle cx="-30" cy="-2" r="4" fill="#3B3F4D"/><circle cx="30" cy="-2" r="4" fill="#3B3F4D"/><rect x="-44" y="-28" width="88" height="10" rx="5" fill="#E2794A"/>${cabeca(-30, -36, .2, false)}<path d="M-18 -28Q8 -42 40 -28Z" fill="#F1ECE4"/><path d="M0 -34V-24M20 -33V-23" stroke="#3B3F4D" stroke-width="3"/>`;
  const raiox = () => `<circle cx="0" cy="-30" r="46" fill="url(#ps-luzfria)"/><rect x="-34" y="-58" width="68" height="56" rx="6" fill="#DDEBF2"/><rect x="-29" y="-53" width="27" height="46" rx="2" fill="#0E2233"/><rect x="2" y="-53" width="27" height="46" rx="2" fill="#0E2233"/>
    <g opacity=".85">${cabeca(-15.5, -32, .2, false)}</g><g stroke="#CFE6F2" stroke-width="5" stroke-linecap="round" fill="none"><path d="M11 -46L16 -32M18 -28L22 -14"/></g><path d="M13 -31L20 -29" stroke="#FF6B7A" stroke-width="2"/>`;
  const rodas = () => `${sombra(30, 0)}<path d="M-16 -44V-18H14L22 -4" stroke="#4A5266" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-8" cy="-12" r="14" fill="none" stroke="#2B2F3D" stroke-width="5"/><circle cx="-8" cy="-12" r="3" fill="#A9AFC2"/><circle cx="24" cy="-4" r="5" fill="#2B2F3D"/>
    <path d="M-8 -44Q2 -48 6 -40L8 -22" stroke="#6C8FD6" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M6 -22L26 -20L30 -10" stroke="#F1ECE4" stroke-width="8" stroke-linecap="round" fill="none"/>${cabeca(-4, -58, .26, false)}`;
  const porta = (t) => `<rect x="-30" y="-72" width="60" height="72" rx="5" fill="#8FB7C9"/><path d="M0 -70V0" stroke="#4A6B7C" stroke-width="3"/><rect x="-22" y="-62" width="16" height="20" rx="4" fill="#DDEBF2"/><rect x="6" y="-62" width="16" height="20" rx="4" fill="#DDEBF2"/><path d="M-8 -28H-3M3 -28H8" stroke="#2B3A44" stroke-width="4" stroke-linecap="round"/><rect x="-28" y="-90" width="56" height="15" rx="4" fill="#1F4A3A"/>${txt(0, -79, t, '#CFF5E2', 9.5)}`;

  /* ---- rua ---- */
  const pinho = () => `${sombra(20)}<rect x="-3.5" y="-12" width="7" height="13" rx="2" fill="url(#tronco)"/><path d="M0 -50C7 -36 14 -25 23 -13Q11 -5 0 -11Q-12 -5 -23 -13C-13 -25 -7 -36 0 -50Z" fill="url(#pinho)"/><path d="M0 -67C6 -55 11 -46 18 -36Q8 -29 0 -34Q-9 -29 -18 -36C-10 -46 -5 -55 0 -67Z" fill="url(#pinho)"/><path d="M0 -81C4 -72 8 -64 13 -57Q6 -52 0 -55Q-6 -52 -13 -57C-7 -64 -4 -72 0 -81Z" fill="url(#pinho)"/>`;
  const arvore = () => `${sombra(24)}<path d="M-4 1C-2 -12 -4 -20 -6 -28L-1 -29L1 -21L6 -30L9 -28C4 -20 3 -10 5 1Z" fill="url(#tronco)"/><path d="M-6 -22C-24 -18 -36 -34 -26 -45C-34 -60 -16 -74 -4 -66C4 -82 29 -74 25 -57C40 -52 36 -28 19 -28C16 -18 2 -17 -6 -22Z" fill="url(#copa)"/>`;
  const moita = () => `${sombra(20)}<path d="M-22 0C-28 -12 -14 -20 -8 -14C-6 -28 14 -26 13 -14C24 -18 30 -4 22 0Z" fill="url(#copa)"/>`;
  const casa = () => `${sombra(38, 0)}<rect x="-28" y="-40" width="56" height="40" rx="3" fill="url(#parede)"/><rect x="14" y="-62" width="8" height="18" fill="#8A5A44"/><path d="M-36 -38L0 -66L36 -38Z" fill="url(#telha)" stroke="url(#telha)" stroke-width="5" stroke-linejoin="round"/><rect x="-7" y="-23" width="14" height="23" rx="6" fill="#6B4636"/><rect x="-23" y="-30" width="11" height="11" rx="2" fill="#FFD97A"/><rect x="12" y="-30" width="11" height="11" rx="2" fill="#FFD97A"/>`;
  const poste = () => `<circle cx="0" cy="-58" r="22" fill="url(#luz)"/>${sombra(9, 0)}<path d="M0 0V-54" stroke="#4A4050" stroke-width="4" stroke-linecap="round"/><rect x="-7" y="-66" width="14" height="13" rx="4" fill="#FFE27A" stroke="#4A4050" stroke-width="2.5"/>`;
  const placaH = () => `${sombra(12, 0)}<path d="M0 0V-34" stroke="#6B6470" stroke-width="4" stroke-linecap="round"/><rect x="-18" y="-66" width="36" height="34" rx="6" fill="#2563C9" stroke="#fff" stroke-width="2.5"/>${txt(0, -42, 'H', '#fff', 22)}<path d="M-10 -36H8M3 -40L9 -36L3 -32" stroke="#fff" stroke-width="2" fill="none"/>`;
  const ambulancia = () => `${sombra(52, 0)}<path d="M-50 -10V-44Q-50 -50 -44 -50H16Q22 -50 26 -44L34 -32H44Q50 -32 50 -26V-10Z" fill="#F4F4F4"/><path d="M18 -44H21L29 -32H18Z" fill="#9BD3F0"/><rect x="-50" y="-24" width="100" height="6" fill="#D3334F"/>${cruz(-18, -37, 18)}
    <rect x="-8" y="-57" width="16" height="7" rx="3" fill="#E0233B"><animate attributeName="fill" values="#E0233B;#4FC3FF;#E0233B" dur=".9s" repeatCount="indefinite"/></rect><circle cx="0" cy="-55" r="15" fill="url(#ps-brilho)"><animate attributeName="opacity" values="1;0;1" dur=".9s" repeatCount="indefinite"/></circle>
    <circle cx="-30" cy="-9" r="10" fill="#2B2F3D"/><circle cx="-30" cy="-9" r="4" fill="#A9AFC2"/><circle cx="30" cy="-9" r="10" fill="#2B2F3D"/><circle cx="30" cy="-9" r="4" fill="#A9AFC2"/>`;
  const hospital = () => {
    const luz = (x, y) => `<rect x="${x}" y="${y}" width="24" height="24" rx="3" fill="#FFD97A" stroke="#8E9BB0" stroke-width="2.5"/><path d="M${x + 12} ${y}v24M${x} ${y + 12}h24" stroke="#8E9BB0" stroke-width="1.5"/>`;
    return `<rect x="42" y="392" width="306" height="174" rx="6" fill="url(#ps-predio)"/><rect x="34" y="384" width="322" height="14" rx="4" fill="url(#telha)"/>
      <rect x="128" y="350" width="134" height="48" rx="6" fill="url(#ps-predio)"/><rect x="120" y="342" width="150" height="13" rx="4" fill="url(#telha)"/>
      <circle cx="195" cy="373" r="17" fill="#fff" stroke="#D3334F" stroke-width="3"/>${cruz(195, 373, 22)}
      <rect x="138" y="404" width="114" height="23" rx="5" fill="#1F3A5F"/>${txt(195, 420, 'HOSPITAL', '#fff', 14, 'letter-spacing="2"')}
      ${[410, 446, 482, 518].map(y => luz(58, y) + luz(96, y) + luz(270, y) + luz(308, y)).join('')}
      <rect x="152" y="452" width="86" height="114" rx="4" fill="#4A6B7C"/><rect x="157" y="458" width="37" height="108" fill="#BFE3F2"/><rect x="196" y="458" width="37" height="108" fill="#BFE3F2"/><path d="M188 512V532M202 512V532" stroke="#2B3A44" stroke-width="3.5" stroke-linecap="round"/><path d="M163 470L176 462M202 478L222 464" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
      <path d="M138 452H252L244 436H146Z" fill="url(#telha)"/><rect x="140" y="566" width="110" height="7" fill="#C9C2B8"/><rect x="130" y="573" width="130" height="7" fill="#B5AEA4"/>`;
  };

  /* ---- chão e caminho ---- */
  const caminho = (xs, ys, borda, meio, ponto) => {
    let d = `M${xs[0]} ${ys[0]}`;
    for (let i = 1; i < ys.length; i++) d += ` C${xs[i - 1]} ${ys[i - 1] + 55} ${xs[i]} ${ys[i] - 55} ${xs[i]} ${ys[i]}`;
    return `<path d="${d}" fill="none" stroke="${borda}" stroke-width="28" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${meio}" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ponto}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 13" opacity=".85"/>`;
  };
  const piso = (s, h, a, b, parede) => `<defs><pattern id="ps-piso${s}" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="${a}"/><rect width="28" height="28" fill="${b}"/><rect x="28" y="28" width="28" height="28" fill="${b}"/></pattern></defs>
    <rect width="390" height="${h}" fill="url(#ps-piso${s})"/><rect width="12" height="${h}" fill="${parede}"/><rect x="378" width="12" height="${h}" fill="${parede}"/><rect x="12" width="3" height="${h}" fill="#fff" opacity=".12"/><rect x="375" width="3" height="${h}" fill="#000" opacity=".25"/>`;

  const xsBase = [195, 268, 286, 222, 130, 96];
  const YS = n => Array.from({ length: n }, (_, i) => 50 + 105 * i);

  /* ---- uma cena por tema ---- */
  function rua() {
    const xs = [195, 268, 130, 195], ys = [60, 175, 290, 500], h = 600;
    return { xs, ys, h, svg: `<rect width="390" height="${h}" fill="url(#dia)"/><circle cx="330" cy="40" r="28" fill="#FFE27A" opacity=".3"/><circle cx="330" cy="40" r="17" fill="#FFD54A"/>
      ${g(74, 44, '<path d="M-26 6C-34 -6 -18 -14 -10 -8C-8 -22 16 -20 14 -6C28 -10 34 4 22 6Z" fill="#fff" opacity=".85"/>')}
      <path d="M0 100C70 76 130 118 210 100S330 76 390 92V${h}H0Z" fill="#8FCB76"/><path d="M0 240C70 214 130 258 210 240S330 214 390 232V310C300 292 200 332 110 308S30 300 0 314Z" fill="#84C26F"/><path d="M0 420C70 440 130 392 210 420S330 440 390 412V470C300 452 200 492 110 468S30 460 0 474Z" fill="#86C571"/>
      <rect y="566" width="390" height="34" fill="#B9B2A8"/><path d="M0 590H390" stroke="#F2EAD9" stroke-width="2.5" stroke-dasharray="14 12"/>
      ${caminho(xs, ys, '#5A4636', '#7A604A', '#C9AD85')}
      ${g(62, 128, casa(), 1, .22)}${g(346, 126, arvore(), .9, .24)}${g(48, 205, pinho(), .95, .3)}${g(96, 232, pinho(), .75, .32)}${g(150, 205, poste(), .9, .34)}
      ${g(356, 262, placaH(), .95, .36)}${g(304, 322, ambulancia(), .95, .42)}${g(36, 318, arvore(), .9, .4)}${g(82, 352, moita(), .8, .44)}
      ${g(195, 0, `<g transform="translate(-195 0)">${hospital()}</g>`, 1, .5)}
      ${g(292, 578, enfermeira(), 1.1, .62)}${g(28, 574, moita(), 1, .55)}${g(368, 572, pinho(), .9, .55)}` };
  }

  function ala(s) {
    const n = [4, 4, 4, 5, 6, 5][s - 101], xs = xsBase.slice(0, n), ys = YS(n), h = ys[n - 1] + 105;
    let fundo = '', linha, coisas = '';
    const p = (x, y, corpo, e = 1, vira = false) => { coisas += g(x, y, corpo, e, +(.2 + y / 1800).toFixed(2), vira); };
    if (s === 102) {
      fundo = piso(s, h, '#1C2E40', '#213649', '#3D5A70'); linha = ['#4A121E', '#A3263A', '#FFC2CB'];
      p(62, 52, placa('UTI')); p(340, 66, dea(), .95);
      p(72, 188, cama()); p(150, 168, monitor(), .85); p(360, 232, planta(), .9);
      p(34, 296, soro()); p(100, 300, enfermeira(), 1.05); p(166, 268, monitor(), .7);
      p(70, 408, cama('#E07A88')); p(136, 390, soro(), .85); p(338, 410, monitor());
    }
    if (s === 103) {
      fundo = piso(s, h, '#382A26', '#41312C', '#8A604C'); linha = ['#5A2E14', '#D9783F', '#FFE3C2'];
      p(72, 52, placa('PEDIATRIA', '#B9653F')); p(330, 92, balao('#E07A88')); p(358, 82, balao('#FFD54A'), .85);
      p(78, 188, mesa()); p(30, 194, banco(), .9); p(144, 190, banco(), .9, true); p(356, 226, planta(), .9);
      p(86, 302, berco()); p(34, 270, balao('#6CC4F5'), .9); p(150, 296, enfermeira(), .95);
      p(70, 408, mesa(), .9); p(138, 410, banco(), .9, true); p(330, 420, berco(), .9); p(366, 306, balao('#7FD8B0'), .9);
    }
    if (s === 104) {
      fundo = piso(s, h, '#17332D', '#1D3D35', '#3F7A68'); linha = ['#4A121E', '#A3263A', '#FFC2CB'];
      p(74, 52, placa('CURATIVOS', '#1F6B55')); p(340, 92, armario(), .9);
      p(66, 190, pia()); p(148, 192, carrinho(), .8);
      p(52, 302, armario()); p(130, 300, enfermeira(), 1.05);
      p(70, 408, cama('#7FD8B0')); p(346, 342, pia(), .75);
      p(302, 500, carrinho()); p(358, 492, soro(), .9); p(240, 512, enfermeira(), .95); p(46, 530, planta(), .9);
    }
    if (s === 105) {
      fundo = piso(s, h, '#1A1E34', '#20253F', '#444C78'); linha = ['#1F2A5A', '#4B63C2', '#D5DDFF'];
      p(76, 52, placa('ENFERMARIA', '#38468C')); p(340, 66, janela(), .9);
      p(70, 188, cama()); p(142, 176, soro(), .85);
      p(56, 282, janela()); p(128, 302, enfermeira(), 1.05); p(362, 232, planta(), .85);
      p(72, 408, cama('#B98BD6')); p(150, 390, monitor(), .8);
      p(312, 500, cama('#E2794A'), 1, true); p(248, 482, soro(), .8);
      p(338, 592, janela(), .9); p(270, 624, enfermeira(), 1); p(350, 640, planta());
    }
    if (s === 106) {
      fundo = piso(s, h, '#26232D', '#2D2A35', '#5A5468'); linha = ['#4A121E', '#C8102E', '#FFD1D8'];
      p(98, 52, placa('PRONTO-SOCORRO')); p(338, 100, porta('SAÍDA'), .9);
      p(78, 190, maca()); p(358, 230, planta(), .85);
      p(72, 298, raiox()); p(150, 300, enfermeira(), 1);
      p(78, 410, rodas(), 1.05); p(150, 386, soro(), .8);
      p(330, 488, raiox(), .85); p(262, 520, enfermeira(), .95); p(346, 556, maca(), .75);
    }
    return { xs, ys, h, svg: fundo + caminho(xs, ys, ...linha) + coisas };
  }

  /* ---- a cirurgia (intensivão) e a volta pra casa ---- */
  // cirurgião: touca e máscara, pés em (0,0)
  const cirurgiao = () => `${sombra(18, 2)}<path d="M-7 -12V0M7 -12V0" stroke="#1F5147" stroke-width="7" stroke-linecap="round"/>
    <path d="M-12 -38Q0 -43 12 -38L18 -10H-18Z" fill="#3F8F6E"/><path d="M-12 -34L-25 -24M12 -34L25 -24" stroke="#57A886" stroke-width="6" stroke-linecap="round"/><circle cx="-26" cy="-23" r="4" fill="#BFE6FF"/><circle cx="26" cy="-23" r="4" fill="#BFE6FF"/>
    ${cabeca(0, -57, .36, false)}<path d="M-18 -70Q0 -88 18 -70Q0 -76 -18 -70Z" fill="#57A886" stroke="#3F8F6E" stroke-width="3" stroke-linejoin="round"/><rect x="-11" y="-53" width="22" height="12" rx="5" fill="#BFE6FF"/><path d="M-11 -50L-17 -56M11 -50L17 -56M-7 -48H7M-7 -45H7" stroke="#7FB6C9" stroke-width="1.3"/>`;
  const foco = () => `<path d="M-6 10L-150 118H-34L14 14Z" fill="#FFF3C4" opacity=".1"/><path d="M110 -66L44 -52L6 -6" stroke="#A9AFC2" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="0" cy="2" rx="34" ry="18" fill="#D9DEE8" transform="rotate(-24)"/><ellipse cx="-3" cy="8" rx="28" ry="11" fill="#FFF3C4" transform="rotate(-24)"/><circle cx="-14" cy="12" r="4" fill="#fff"/><circle cx="-1" cy="7" r="4" fill="#fff"/><circle cx="12" cy="2" r="4" fill="#fff"/>`;
  const instrumentos = () => `${sombra(30, 0)}<path d="M0 0V-30M-14 0H14" stroke="#A9AFC2" stroke-width="4" stroke-linecap="round"/><rect x="-32" y="-40" width="64" height="11" rx="4" fill="#C9D3DC"/><path d="M-24 -43L-8 -45" stroke="#F4F4F4" stroke-width="3" stroke-linecap="round"/><path d="M-27 -43H-20" stroke="#6B7280" stroke-width="4" stroke-linecap="round"/><path d="M0 -48L14 -40M14 -48L0 -40" stroke="#E9EEF3" stroke-width="2.2"/><circle cx="0" cy="-49" r="3" fill="none" stroke="#E9EEF3" stroke-width="1.8"/><circle cx="14" cy="-49" r="3" fill="none" stroke="#E9EEF3" stroke-width="1.8"/><rect x="19" y="-48" width="9" height="8" rx="2" fill="#fff"/>`;
  const mesaCirurgia = () => `${sombra(100, 0)}<rect x="-16" y="-30" width="32" height="30" rx="4" fill="#7C8296"/><rect x="-40" y="-6" width="80" height="8" rx="4" fill="#5B6072"/><rect x="-104" y="-46" width="208" height="18" rx="7" fill="#9AA0B5"/><rect x="-98" y="-52" width="196" height="12" rx="6" fill="#F1ECE4"/>
    ${cabeca(-78, -66, .3, false)}<path d="M-92 -78Q-78 -92 -63 -78Q-78 -83 -92 -78Z" fill="#57A886"/><path d="M-58 -52Q-40 -82 10 -78Q70 -76 100 -52V-34H-58Z" fill="#3F8F6E"/><path d="M-40 -66Q10 -74 70 -62" stroke="#57A886" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const aviso = () => `<rect x="-48" y="-22" width="96" height="24" rx="6" fill="#2B2F3D" stroke="#A9AFC2" stroke-width="2"/><circle cx="-34" cy="-10" r="5" fill="#E0233B"><animate attributeName="opacity" values="1;.2;1" dur="1.1s" repeatCount="indefinite"/></circle>${txt(9, -6, 'EM CIRURGIA', '#FFD1D8', 9.5)}`;

  function cirurgia() {
    const xs = [195], ys = [392], h = 530;
    let coisas = '';
    const p = (x, y, corpo, e = 1, vira = false) => { coisas += g(x, y, corpo, e, +(.2 + y / 1800).toFixed(2), vira); };
    p(195, 100, porta('CIRURGIA'), 1.05); p(64, 58, aviso()); p(338, 82, armario(), .85);
    p(54, 232, monitor(), 1.05); p(108, 240, soro()); p(340, 368, instrumentos());
    p(288, 268, foco());
    p(195, 440, mesaCirurgia());
    p(52, 484, enfermeira(), 1.15); p(338, 484, cirurgiao(), 1.15); p(196, 512, carrinho(), .7);
    return { xs, ys, h, svg: piso(107, h, '#173238', '#1C3B42', '#3F7F88') + caminho([195, 248, 195], [110, 236, 372], '#4A121E', '#A3263A', '#FFC2CB') + coisas };
  }

  // o hospital fica lá em cima e a caveirinha desce a rua até chegar em casa
  function voltaPraCasa() {
    const xs = [195], ys = [500], h = 670; // ys: topo da casa, que é o toque
    // a rua contorna a casa e termina na porta
    const rua = 'M195 160 C195 215 290 230 290 290 C290 355 100 355 100 420 C100 495 178 520 178 580 C178 632 225 634 265 626';
    const sorte = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; // sempre os mesmos lugares
    const estrelas = Array.from({ length: 60 }, (_, i) => `<circle cx="${(sorte(i + 1) * 390).toFixed(0)}" cy="${(sorte(i + 101) * 300).toFixed(0)}" r="${1 + (i % 3) / 2}" fill="#FFF6D8" opacity="${.35 + (i % 4) * .15}"/>`).join('');
    let coisas = '';
    const p = (x, y, corpo, e = 1) => { coisas += g(x, y, corpo, e, +(.2 + y / 1800).toFixed(2)); };
    p(140, 262, poste(), .95); p(350, 226, pinho(), .9); p(48, 236, arvore()); p(92, 262, pinho(), .8);
    p(232, 330, poste()); p(346, 372, arvore(), .9); p(38, 350, moita());
    p(182, 462, poste(), .95); p(336, 458, pinho()); p(46, 500, pinho()); p(366, 505, moita(), .9);
    p(265, 614, casa(), 1.75); p(56, 612, arvore(), .95); p(364, 602, pinho(), .9);
    return { xs, ys, h, svg: `<rect width="390" height="${h}" fill="url(#noite)"/>${estrelas}<circle cx="52" cy="54" r="30" fill="#FFF3C4" opacity=".14"/><circle cx="52" cy="54" r="17" fill="#FFF3C4"/><circle cx="46" cy="49" r="3.5" fill="#E4D49B"/>
      <path d="M0 176C70 150 130 196 210 176S330 150 390 168V${h}H0Z" fill="#1B3530"/><path d="M0 330C70 304 130 348 210 330S330 304 390 322V400C300 382 200 422 110 398S30 390 0 404Z" fill="#16302C"/><path d="M0 500C70 520 130 472 210 500S330 520 390 492V${h}H0Z" fill="#16302C"/>
      <path d="${rua}" fill="none" stroke="#5A4636" stroke-width="28" stroke-linecap="round"/><path d="${rua}" fill="none" stroke="#7A604A" stroke-width="20" stroke-linecap="round"/><path d="${rua}" fill="none" stroke="#C9AD85" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 13" opacity=".85"/>
      <g transform="translate(75 -186) scale(.615)">${hospital()}</g>
      ${coisas}
      <g class="ps-andando"><animateMotion path="${rua}" dur="4.6s" begin="0s" fill="freeze"/>
        <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur=".46s" repeatCount="10"/><g transform="scale(1.1)">${enfermeira()}</g></g></g>` };
  }

  const defs = `<defs><radialGradient id="ps-osso" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#FBF0D8"/><stop offset=".65" stop-color="#E5CFA6"/><stop offset="1" stop-color="#B89C75"/></radialGradient>
    <linearGradient id="ps-touca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D8D2C8"/></linearGradient>
    <linearGradient id="ps-roupa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6CC2B8"/><stop offset="1" stop-color="#2F6F73"/></linearGradient>
    <linearGradient id="ps-predio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F7F4EE"/><stop offset="1" stop-color="#C5CBD8"/></linearGradient>
    <radialGradient id="ps-brilho" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF8FA3" stop-opacity=".55"/><stop offset="1" stop-color="#FF8FA3" stop-opacity="0"/></radialGradient>
    <radialGradient id="ps-luzfria" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#BFE3F2" stop-opacity=".45"/><stop offset="1" stop-color="#BFE3F2" stop-opacity="0"/></radialGradient></defs>`;

  return { defs, cranio, cena: s => s === 101 ? rua() : s === 107 ? cirurgia() : s === 108 ? voltaPraCasa() : ala(s) };
})();

/* ---------- marcas d'água da aba Estudos (só cinza, em relevo) ---------- */
const EST_DESENHO = {
  // gráfico de velas com a flecha subindo
  inv: `<g opacity=".8"><path d="M28 74V118M58 60V108M88 72V114M118 42V100M148 46V92M178 36V80" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="20" y="84" width="16" height="24" rx="2" fill="currentColor"/><rect x="50" y="70" width="16" height="28" rx="2" fill="currentColor"/><rect x="80" y="82" width="16" height="20" rx="2" fill="currentColor"/><rect x="110" y="54" width="16" height="34" rx="2" fill="currentColor"/><rect x="140" y="58" width="16" height="22" rx="2" fill="currentColor"/><rect x="170" y="46" width="16" height="24" rx="2" fill="currentColor"/></g>
    <path d="M10 76L52 46L82 58L122 26L146 38L186 10M160 8L188 8L186 36" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  // lamparina da enfermagem com a cobra, a chama e a cruz
  ps: `<mask id="est-corte" maskUnits="userSpaceOnUse" x="-10" y="-10" width="220" height="150"><rect x="-10" y="-10" width="220" height="150" fill="#fff"/><path d="M118 10C100 2 84 16 90 34C97 54 136 62 134 86C133 104 108 111 84 108C64 106 56 112 48 120" fill="none" stroke="#000" stroke-width="17" stroke-linecap="round"/></mask>
    <g mask="url(#est-corte)"><path fill="currentColor" fill-rule="evenodd" d="M40 55H194C172 80 142 89 119 91L111 104H142V113H58V104H89L80 91C56 87 40 74 40 55ZM69 61H79V69H87V79H79V87H69V79H61V69H69Z"/><path fill="currentColor" d="M68 50Q100 30 132 50Z"/><circle cx="100" cy="33" r="6.5" fill="currentColor"/><path d="M46 60C14 42 0 80 28 85C40 87 52 85 62 81" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></g>
    <path d="M118 10C100 2 84 16 90 34C97 54 136 62 134 86C133 104 108 111 84 108C64 106 56 112 48 120" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><circle cx="120" cy="11" r="7.5" fill="currentColor"/>
    <path d="M184 8C196 22 201 38 189 42C177 45 173 33 180 27C185 22 186 16 184 8Z" fill="currentColor"/>`,
  outro: `<path d="M100 30C80 16 52 12 16 18V108C52 103 80 108 100 122C120 108 148 103 184 108V18C148 12 120 16 100 30ZM100 30V122" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`
};
const estMarca = (qual, classe = 'est-marca') => `<svg class="${classe}" viewBox="-6 -6 212 142" aria-hidden="true"><g class="sombra" transform="translate(2.2 2.6)">${EST_DESENHO[qual]}</g><g class="luz" transform="translate(-.8 -.9)">${EST_DESENHO[qual]}</g><g class="cinza">${EST_DESENHO[qual]}</g></svg>`;
