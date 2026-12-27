/* Brisa, a assistente: a pessoa fala ou escreve, o app entende e mostra o que vai salvar.
   Nada sai do aparelho pra entender o texto (são regras daqui mesmo) e nada é salvo sem ela confirmar. */
const assisOn = () => typeof CONTAS === 'undefined' || CONTAS.libera('assistente'); // por enquanto só a desenvolvedora vê

const AS_TIPOS = [['gasto', 'Gasto'], ['entrada', 'Entrada'], ['tarefa', 'Tarefa'], ['evento', 'Evento'], ['habito', 'Hábito'], ['projeto', 'Projeto']];
// sem acento e minúsculo, com o mesmo tamanho do original (as posições continuam valendo)
const asLimpo = s => [...String(s)].map(c => c.normalize('NFD')[0].toLowerCase()).join('');

const AS_NUM = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, trezentos: 300, quatrocentos: 400, quinhentos: 500, seiscentos: 600, setecentos: 700, oitocentos: 800, novecentos: 900, mil: 1000 };
const AS_PAL = Object.keys(AS_NUM).join('|');
// "cinquenta e cinco" → "55"
const asNumeros = t => t.replace(new RegExp(`\\b(?:${AS_PAL})(?:(?: e | )(?:${AS_PAL}))*\\b`, 'g'), m => {
  if (m === 'um' || m === 'uma') return m;
  let tot = 0, parte = 0;
  for (const p of m.split(/ e | /)) { if (p === 'mil') { tot += (parte || 1) * 1000; parte = 0; } else parte += AS_NUM[p]; }
  return String(tot + parte);
});

// palavra dita → [categoria, subcategoria]
const AS_CATS = [
  [/mercado|supermercado|feira|hortifruti/, 'Alimentação', 'Supermercado'],
  [/restaurante|delivery|ifood|almoco|jantar|lanche|pizza|hamburguer/, 'Alimentação', 'Restaurante ou Delivery'],
  [/cafeteria|cafe|padaria/, 'Alimentação', 'Cafeterias'],
  [/\bbar\b|cerveja|bebida/, 'Alimentação', 'Bar e Bebidas'],
  [/alimentacao|comida/, 'Alimentação', ''],
  [/uber|\b99\b|taxi/, 'Transporte', 'Aplicativos de Mobilidade'],
  [/gasolina|combustivel|etanol|posto/, 'Transporte', 'Combustível'],
  [/estacionamento|pedagio/, 'Transporte', 'Estacionamento e Pedágio'],
  [/onibus|metro|trem|passagem de/, 'Transporte', 'Transporte Público'],
  [/transporte/, 'Transporte', ''],
  [/farmacia|remedio/, 'Saúde e Bem-Estar', 'Farmácia e Medicamentos'],
  [/dentista/, 'Saúde e Bem-Estar', 'Dentista'],
  [/academia/, 'Saúde e Bem-Estar', 'Academia e Fitness'],
  [/consulta|medico|exame/, 'Saúde e Bem-Estar', 'Consultas e Tratamentos'],
  [/aluguel/, 'Moradia', 'Aluguel'], [/condominio/, 'Moradia', 'Condomínio'],
  [/conta de luz|energia/, 'Moradia', 'Luz'], [/conta de agua/, 'Moradia', 'Água'], [/\bgas\b|botijao/, 'Moradia', 'Gás'],
  [/internet|conta (de|do) (telefone|celular)/, 'Moradia', 'Internet e Telefone'],
  [/netflix|prime video|disney|\bhbo\b/, 'Streaming', 'Vídeo'], [/spotify|deezer/, 'Streaming', 'Áudio'],
  [/assinatura/, 'Assinaturas', ''],
  [/cinema|teatro|\bshow\b/, 'Compras e Lazer', 'Cinema, Teatro e Shows'],
  [/roupa|sapato|tenis|blusa|calca/, 'Compras e Lazer', 'Roupas e Acessórios'],
  [/presente/, 'Compras e Lazer', 'Presentes'],
  [/curso/, 'Educação e Desenvolvimento', 'Cursos e Treinamentos'],
  [/livro/, 'Educação e Desenvolvimento', 'Livros e Materiais'],
  [/faculdade|mensalidade/, 'Educação e Desenvolvimento', 'Mensalidades Escolares'],
  [/racao/, 'pet', 'Ração e Alimentação'], [/veterinario/, 'pet', 'Veterinário e Medicamentos'], [/petshop|pet shop/, 'pet', 'Petshop e Acessórios'],
  [/salario/, 'Renda', 'Salários e Bônus'], [/freela|renda extra|bico/, 'Renda', 'Renda Extra']
];

const AS_DIAS = [['domingo', 0], ['segunda', 1], ['terca', 2], ['quarta', 3], ['quinta', 4], ['sexta', 5], ['sabado', 6]];
const AS_MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/* ---------- o jeito brasileiro de falar ----------
   Antes de entender, a frase é "traduzida": sai o cumprimento e o vício de linguagem, e gíria vira a palavra que as regras conhecem.
   As buscas são feitas sem acento; o que sobra mantém a escrita da pessoa. */
function asTroca(s, re, por) {
  const t = asLimpo(s); let out = '', de = 0;
  for (const m of t.matchAll(re)) {
    const grupos = m.indices.map(i => i ? s.slice(i[0], i[1]) : '');
    out += s.slice(de, m.index) + (typeof por === 'function' ? por(grupos) : por.replace(/\$(\d)/g, (x, n) => grupos[n]));
    de = m.index + m[0].length;
  }
  return out + s.slice(de);
}
const AS_NUMEROS = `(?:${AS_PAL})(?:(?: e | )(?:${AS_PAL}))*`;
const AS_TROCAS = [
  // cumprimento e conversa mole
  [/\b(?:oi+e?|ola|e ai+|fala(?: ai)?|salve|opa|bom dia|boa tarde|boa noite)\b(?=[\s,.!?]|$)[,.!?]*/dg, ''],
  [/^[\s,.!?]*brisa\b[,.!?]*/dg, ''], // chamou pelo nome
  [/\b(?:tudo (?:bem|bom|certo|joia)|beleza com voce|como (?:e que )?(?:voce )?(?:ta|esta))\b[,.!?]*/dg, ''],
  [/\b(?:tipo assim|tipo que|ta ligad[oa]|entendeu|sabe como e|vamos dizer assim|por gentileza|por favor|pra mim|ta bom\?|ne)(?![a-z])[,?]?/dg, ''],
  [/(^|[,.!?] *)(?:entao|ah+|eh+|hum+|bom|olha|sei la|assim|mano|cara|vei|veio|meu deus|nossa)\b[,!]*/dg, '$1'],
  [/(?<!\b(?:o|um|do|no|meu|esse|aquele|pro) )\b(?:mano|cara|vei|veio|parca|parceir[oa])\b(?=[,.!?]|$)/dg, ''],
  [/(?<!\b(?:o|um|de|do|que|esse|qual) )\btipo\b(?! de\b),?/dg, ''],
  // dinheiro
  [/\b(\d+(?:[.,]\d+)?) ?k\b/dg, g => String(parseFloat(g[1].replace(',', '.')) * 1000)],
  [new RegExp(`\\b(${AS_NUMEROS})(?= (?:reais|real|contos?|pilas?|paus?|mangos?|pratas?|vezes|vez|horas?|e meia|da (?:manha|tarde|noite))\\b)`, 'dg'), g => asNumeros(asLimpo(g[1]))],
  [new RegExp(`\\b(as|das|umas|dia|daqui a|daqui|gastei|paguei|recebi|ganhei|torrei|foi|deu) (${AS_NUMEROS})\\b(?! (?:hora|coisa|vez))`, 'dg'), g => `${g[1]} ${asNumeros(asLimpo(g[2]))}`],
  [/\b(\d+) mil(?: e (\d{1,3}))?\b/dg, g => String(+g[1] * 1000 + +(g[2] || 0))],
  [/\b(\d+) (?:contos?|pilas?|paus?|mangos?|pratas?|dinheiros?)\b/dg, '$1 reais'],
  [/\b(\d+) (?:reais |real )?e (\d{2})(?: centavos| reais)/dg, '$1,$2 reais'],
  [/\b(\d+) reais e (\d{1,2})\b(?! ?(?:\/|h))/dg, g => `${g[1]},${g[2].padStart(2, '0')} reais`],
  [/\b(?:meti|larguei|soltei|deixei|queimei|rasguei|desembolsei|morri com|morri em|fui de|passei|saiu|foram embora|foi embora|mandei um pix de|fiz um pix de)\b(?=[^,.]{0,14}\d)/dg, 'gastei'],
  [/\b(?:pingou|entrou|me pagaram|me mandaram|me deram|chegou um pix de)\b(?=[^,.]{0,14}\d)/dg, 'recebi'],
  // banco pelo apelido
  [/\b(?:no |do )?roxinho\b/dg, 'no Nubank'], [/\b(?:no |do )?laranjinha\b/dg, 'no Inter'], [/\b(?:em |no )?(?:dinheiro vivo|dinheiro|especie|cash)\b(?=[\s,.!?]|$)/dg, 'na Carteira'],
  // trabalho ou pessoal
  [/\b(?:do|no|pro|la do|la no) (?:trampo|trabaio|servico|job|escritorio)\b|\bda (?:firma|empresa)\b/dg, 'do trabalho'],
  [/\b(?:e )?(?:coisa minha|particular|la de casa|de casa)\b/dg, 'pessoal'],
  // quando e que horas
  [/\b(?:por volta das|la pelas|umas|tipo umas|perto das)(?= \d)/dg, 'às'],
  [/\b(segunda|terca|quarta|quinta|sexta|sabado|domingo)((?:[- ]feira)?) que vem\b/dg, '$1$2'],
  [/\b(?:hoje )?(?:mais tarde|agora de noite|hoje de noite|hoje a noite|agora)\b/dg, 'hoje'],
];
function asFala(texto) {
  let s = String(texto).normalize('NFC');
  AS_TROCAS.forEach(([re, por]) => { s = asTroca(s, re, por); });
  return s.replace(/\s+/g, ' ').replace(/ ([,.!?])/g, '$1').replace(/([,.!?])(?:\s*[,.!?])+/g, '$1').replace(/^[\s,.!?]+|[\s,]+$/g, '');
}

/* lê a frase e devolve o que deu pra entender; o que faltar fica vazio */
function asEntender(texto, hoje = today()) {
  const orig = asFala(texto);
  let t = asLimpo(orig);
  const usados = []; // trechos que viraram campo (saem do nome)
  const pega = re => { const m = re.exec(t); if (m) usados.push([m.index, m.index + m[0].length]); return m; };
  const r = { tipo: '', nome: '', data: '', h: '', fim: '', area: '', valor: 0, categoria: '', sub: '', cartao: '', frequencia: '', dias: [], vezes: '', descricao: '', objetivo: '' };

  if (/\b(habito)\b|vezes (por|na) semana/.test(t)) r.tipo = 'habito';
  else if (/\bprojeto\b/.test(t) && /\b(cria\w*|novo|quero|comecar|abr\w+)\b/.test(t)) r.tipo = 'projeto';
  else if (/\b(quero|vou) (comecar a|criar o (costume|habito) de)\b|\bquero .+ (todo dia|todos os dias|diariamente)\b/.test(t)) r.tipo = 'habito';
  else if (/\b(gastei|paguei|comprei|despesa|gasto|torrei)\b/.test(t)) r.tipo = 'gasto';
  else if (/\b(recebi|ganhei|caiu|entrada de)\b/.test(t)) r.tipo = 'entrada';
  else if (/\b(evento|reuniao|consulta|compromisso|aniversario|festa|entrevista|prova|dentista|medico|role|churrasco|casamento|viagem|exame|call|encontro|show|formatura)\b/.test(t)) r.tipo = 'evento';
  else r.tipo = 'tarefa';
  const dinheiro = r.tipo === 'gasto' || r.tipo === 'entrada';

  // frequência (hábito)
  let m = pega(new RegExp(`\\b(\\d+|${AS_PAL}) ?(?:x|vez|vezes) (?:por|na|a) semana`));
  if (m) { r.frequencia = 'vezes'; r.vezes = Math.min(7, +m[1] || AS_NUM[m[1]] || 3); }
  else if (pega(/\b(todo dia|todos os dias|diariamente)\b/)) r.frequencia = 'todo_dia';

  // data
  const futura = !dinheiro;
  const emDias = n => r.data = addDays(hoje, n);
  if (pega(/\bdepois de amanha\b/)) emDias(2);
  else if (pega(/\b(?:(?:pra|para) )?amanha\b/)) emDias(1);
  else if (pega(/\b(?:(?:pra|para) )?hoje\b/)) emDias(0);
  else if (pega(/\banteontem\b/)) emDias(-2);
  else if (pega(/\bontem\b/)) emDias(-1);
  else if ((m = pega(/\bdaqui (?:a )?(\d{1,3}) dias?\b/))) emDias(+m[1]);
  else if ((m = pega(/\bdaqui (?:a )?(\d{1,2}|uma) semanas?\b/))) emDias(7 * (+m[1] || 1));
  else if (pega(/\b(?:(?:na|pra|para a) )?(?:semana que vem|proxima semana)\b/) && !/segunda|terca|quarta|quinta|sexta|sabado|domingo/.test(t)) emDias(7);
  else if (pega(/\b(?:(?:no|pro|para o|nesse|esse) )?(?:fim de semana|final de semana|fds)\b/)) emDias((6 - parse(hoje).getDay() + 7) % 7);
  else if (pega(/\b(?:no )?(?:fim|final) do mes\b/)) r.data = addDays(mesAdd(hoje.slice(0, 7), 1) + '-01', -1);
  else if ((m = pega(/\b(?:(?:no |pro |para o |em )?dia )?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/)) || (m = pega(new RegExp(`\\b(?:(?:no |pro |para o |em )?dia )?(\\d{1,2}) de (${AS_MESES.join('|')})(?: de (\\d{4}))?\\b`)))) {
    const mes = +m[2] || AS_MESES.indexOf(m[2]) + 1, ano = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : +hoje.slice(0, 4);
    let d = `${ano}-${pad(mes)}-${pad(+m[1])}`;
    if (ymd(parse(d)) === d) { if (!m[3] && futura && d < hoje) d = `${ano + 1}${d.slice(4)}`; r.data = d; }
  } else if ((m = pega(/\b(?:no |pro |para o |em |todo )?dia (\d{1,2})\b/)) && +m[1] >= 1 && +m[1] <= 31) {
    let mes = hoje.slice(0, 7);
    if (futura && +m[1] < +hoje.slice(8)) mes = mesAdd(mes, 1);
    else if (!futura && +m[1] > +hoje.slice(8)) mes = mesAdd(mes, -1);
    const d = `${mes}-${pad(+m[1])}`; if (ymd(parse(d)) === d) r.data = d;
  }
  // dias da semana: no hábito viram os dias dele; no resto, a próxima data
  const reDia = /\b(?:(?:na|no|toda|todo|as|aos|e|essa|esse|proxim[ao]) )*(domingo|segunda|terca|quarta|quinta|sexta|sabado)s?(?:[- ]feiras?)?\b/g;
  const achados = [...t.matchAll(reDia)];
  if (achados.length && !r.data) {
    achados.forEach(a => usados.push([a.index, a.index + a[0].length]));
    const nums = achados.map(a => AS_DIAS.find(d => d[0] === a[1])[1]);
    if (r.tipo === 'habito') { if (!r.frequencia) { r.frequencia = 'semana'; r.dias = [...new Set(nums)].map(n => DOW[n]); } }
    else {
      let dif = (nums[0] - parse(hoje).getDay() + 7) % 7;
      if (dinheiro) dif = dif ? dif - 7 : 0;
      r.data = addDays(hoje, dif);
    }
  }

  // horário
  const hora = (h, min, periodo) => {
    h = +h; if (/tarde|noite/.test(periodo || '') && h < 12) h += 12;
    return h < 24 && +(min || 0) < 60 ? pad(h) + ':' + pad(+(min || 0)) : '';
  };
  const H = '(\\d{1,2})(?:(?::|h)(\\d{2})| ?h(?:oras?)?\\b| e (meia))?';
  if ((m = pega(/\b(?:ao )?meio[- ]dia( e meia)?\b/))) r.h = m[1] ? '12:30' : '12:00';
  else if ((m = pega(new RegExp(`\\b(?:das |de )${H} (?:as|ate(?: as)?) ${H}(?: da (manha|tarde|noite))?`)))) {
    r.h = hora(m[1], m[2] || (m[3] ? 30 : 0), m[7]); r.fim = hora(m[4], m[5] || (m[6] ? 30 : 0), m[7]);
  } else if ((m = pega(new RegExp(`(?:\\b(?:as|a partir das|la pelas) )${H}(?: da (manha|tarde|noite))?`)))
    || (m = pega(/\b(\d{1,2})(?::(\d{2})|h(\d{2})?\b)()(?: da (manha|tarde|noite))?/))
    || (m = pega(/\b(\d{1,2})()()() ?(?:horas )?da (manha|tarde|noite)\b/))) {
    r.h = hora(m[1], m[2] || (m[0].includes(' e meia') ? 30 : m[3] && +m[3] ? m[3] : 0), m[4] === 'meia' ? m[5] : (m[5] || m[4]));
  }

  // pessoal ou profissional
  if ((m = pega(/\b(?:e |eh )?(?:(?:do|no|de|pro|para o) )?(profissional|trabalho|empresa|servico)\b/))) r.area = 't';
  else if (pega(/\b(?:e |eh )?(pessoal)\b/)) r.area = 'p';

  if (dinheiro) {
    const n = asNumeros(t);
    const v = /r\$ ?(\d[\d.]*(?:,\d{1,2})?)/.exec(n) || /(\d[\d.]*(?:,\d{1,2})?) ?(?:reais|real|conto|pila)/.exec(n)
      || /\b(?:gastei|paguei|recebi|ganhei|comprei|torrei|de|foi|deu)\b\D{0,12}?(\d[\d.]*(?:,\d{1,2})?)/.exec(n)
      || /(\d[\d.]*(?:,\d{1,2})?)/.exec(r.data || r.h ? '' : n);
    if (v) r.valor = num(v[1].replace(/\./g, '').replace(',', '.'));
    const c = AS_CATS.find(x => x[0].test(t) && (r.tipo === 'entrada') === (x[1] === 'Renda'));
    if (c) { r.categoria = c[1] === 'pet' ? (CONTAS_URL ? 'Pets' : 'Pandora') : c[1]; r.sub = c[2]; }
    else if (r.tipo === 'entrada') r.categoria = 'Renda';
    const banco = bancos().map(b => b[0]).find(b => b && t.includes(asLimpo(b)));
    if (banco) r.cartao = banco;
    const oque = /\b(?:com|em|no|na|de) (?:o |a |um |uma )?([a-z0-9 ]+?)(?= (?:hoje|ontem|no |na |do |da |essa|esta)|[,.!?]|$)/.exec(t.replace(/r\$ ?[\d.,]+|[\d.,]+ ?(reais|real|conto|pila)/g, m2 => ' '.repeat(m2.length)));
    if (oque) r.nome = orig.slice(oque.index + oque[0].indexOf(oque[1]), oque.index + oque[0].length).trim();
    if (!r.data) r.data = hoje;
    return r;
  }

  if (r.tipo === 'projeto') {
    const corte = re => { const x = re.exec(t); return x ? { i: x.index, f: x.index + x[0].length } : null; };
    const d = corte(/[,.;]? *\b(?:a )?descricao(?: (?:e|eh|dele|sera))?:? */), o = corte(/[,.;]? *\b(?:o )?objetivo(?: (?:e|eh|dele|sera))?:? */);
    const n = corte(/\bprojeto(?:,? (?:chamado|com o nome(?: de)?|o nome(?: e| eh)?|nome|de|sobre))?:? */);
    const marcas = [d, o].filter(Boolean).sort((a, b) => a.i - b.i);
    const trecho = x => x ? orig.slice(x.f, (marcas.find(y => y.i > x.i) || { i: orig.length }).i).replace(/^[\s:,-]+|[\s,.;]+$/g, '') : '';
    r.nome = trecho(n); r.descricao = trecho(d); r.objetivo = trecho(o);
    r.nome = r.nome.replace(/^(novo|o nome)\s+/i, '');
  } else {
    // o nome é o que sobra depois de tirar data, hora e o "coloca aí"
    let s = orig.split('');
    usados.forEach(([a, b]) => { for (let i = a; i < b; i++) s[i] = '\u0000'; });
    s = s.join('').replace(/\u0000+/g, ' ').replace(/\s+/g, ' ').trim();
    const sai = re => { const x = re.exec(asLimpo(s)); if (x) s = (s.slice(0, x.index) + s.slice(x.index + x[0].length)).trim(); };
    sai(/^(?:(?:eu|ai|e|que)\b[, ]+)*/);
    sai(/^(?:(?:eu|coloca|coloque|colocar|adiciona|adicione|adicionar|cria|crie|marca|marque|marcar|anota|anote|anotar|agenda|agende|agendar|bota|botar|registra|registre|registrar|quero|queria|preciso|precisando|to|vou ter|vai ter|vou|tenho que|tenho|lembrar de|me lembra de|me lembrar de|nao (?:me )?deixa(?: eu)? esquecer de|fazer|criar|comecar a|um|uma|o|a|essa|esse|novo|nova|ai|de)\b[ ,:]*)+/);
    sai(/^(?:(?:tarefa|evento|habito|compromisso)\b[ ,:]*(?:(?:chamad[oa]|de|que e)\b[ ,:]*)?)/);
    sai(/^(?:(?:de|que|um|uma|o|a)\b[ ,:]*)+/);
    r.nome = s.replace(/^[\s,.:;-]+|[\s,.:;-]+$/g, '').replace(/\s+(de|em|no|na|as|para|pra|e)$/i, '');
  }
  r.nome = r.nome ? r.nome[0].toUpperCase() + r.nome.slice(1) : '';
  return r;
}

/* o que ainda precisa de resposta antes de salvar */
function asFalta(r) {
  const f = [];
  if (r.tipo === 'gasto' || r.tipo === 'entrada') {
    if (!(r.valor > 0)) f.push('o valor');
    if (!r.cartao) f.push('o banco');
    return f;
  }
  if (!r.nome) f.push('o nome');
  if (r.tipo === 'tarefa' || r.tipo === 'evento') {
    if (!r.area) f.push('se é pessoal ou profissional');
    if (!r.data) f.push('o dia');
    // tarefa do trabalho pode ficar sem hora: vai pros processos
    if (!r.h && !asProcesso(r)) f.push('o horário');
  }
  return f;
}
const asProcesso = r => r.tipo === 'tarefa' && r.area === 't' && !r.h && typeof rotProOn === 'function' && rotProOn();

function asSalvar(r) {
  if (r.tipo === 'gasto' || r.tipo === 'entrada') {
    const id = uid('l'), categoria = r.categoria || (r.tipo === 'entrada' ? 'Renda' : 'Outros');
    setSub(id, r.sub);
    put('Fin_Lancamentos', { id, tipo: r.tipo === 'gasto' ? 'saida' : 'entrada', categoria, forma: '', cartao: r.cartao, criado_em: new Date().toISOString(), data: r.data, descricao: r.nome || r.sub || categoria, valor: r.valor });
    return 'financas';
  }
  if (r.tipo === 'habito') {
    put('Habitos', { id: uid('h'), ativo: true, ordem: T('Habitos').length + 1, criado_em: today(), nome: r.nome, emoji: '✨', cor: VIVID[T('Habitos').length % 8],
      frequencia: r.frequencia || 'todo_dia', dias_semana: r.frequencia === 'semana' ? r.dias.join(',') : '', vezes: r.frequencia === 'vezes' ? r.vezes : '', lembrete: '',
      periodo: r.h ? periodoDe(r.h) : 'm', horario: r.h, pilar: '' });
    return 'evolucao/hab';
  }
  if (r.tipo === 'projeto') {
    const id = uid('p');
    put('Projetos', { id, modelo: 'branco', tipo: 'projeto', na_inicial: true, criado_em: today(), excluido_em: '', nome: r.nome, descricao: [r.descricao, r.objetivo && 'Objetivo: ' + r.objetivo].filter(Boolean).join(' · '), icone: 'emoji', emoji: '🔥', cor: VIVID[projetosVivos().length % 8], status: 'ativo', lembrete: '' });
    return 'projeto/' + id;
  }
  if (asProcesso(r)) {
    const p = procGet('pc_assistente') || { nome: 'Tarefas avulsas', descricao: '', cor: '', paralelo: false, pai: '', aguardando: false, rep: null, tarefas: [] };
    procSalvar('pc_assistente', Object.assign({}, p, { id: undefined, tarefas: (p.tarefas || []).concat({ id: uid('tf'), nome: r.nome, feita: false, prazo: r.data, aguardando: false }) }));
    ST.rotLado = 'w'; ST.procSub = 'hoje';
    return 'saude/rotina';
  }
  const v = { h: r.h, n: r.nome, d: [], hab: '', desde: today(), dt: r.data, area: r.area, ev: r.tipo === 'evento' };
  if (r.fim && r.fim > r.h) v.fim = r.fim;
  setCfg('rot|' + uid('rt'), JSON.stringify(v));
  ST.rotLado = 'p'; ST.rotDia = semanaDe(today()).includes(r.data) ? DOW[parse(r.data).getDay()] : '';
  return 'saude/rotina';
}

/* ---------- voz: no app é o Android; no site, o navegador ---------- */
const asNativo = () => !!(window.MSApp && MSApp.vozOuvir);
const asRec = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const asTemMic = () => asNativo() || (!window.MSApp && !!asRec());
let asWeb = null, asDepois = null;
const asVoz = {
  ouvir() {
    if (asNativo()) return MSApp.vozOuvir();
    asVoz.pararOuvir();
    const rec = new (asRec())(); rec.lang = 'pt-BR'; rec.interimResults = true; asWeb = rec;
    let fim = '';
    rec.onresult = ev => { const t = [...ev.results].map(r => r[0].transcript).join(''); if (ev.results[ev.results.length - 1].isFinal) fim = t; else window.MSParcial(t); };
    rec.onend = () => { if (asWeb !== rec) return; asWeb = null; fim ? window.MSOuviu(fim) : window.MSSilencio(); };
    rec.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { asWeb = null; window.MSSemMic(); } };
    rec.start();
  },
  pararOuvir() { const r = asWeb; asWeb = null; if (r) r.abort(); },
  falar(texto, depois) {
    asDepois = depois || null;
    if (asNativo()) return MSApp.vozFalar(texto);
    if (!window.speechSynthesis) return window.MSFalou();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto); u.lang = 'pt-BR'; u.rate = 1.05;
    const vozes = speechSynthesis.getVoices().filter(v => /^pt[-_]BR/i.test(v.lang)), melhor = vozes.find(v => /natural|neural|google/i.test(v.name)) || vozes[0];
    if (melhor) u.voice = melhor;
    u.onend = u.onerror = () => window.MSFalou(); speechSynthesis.speak(u);
  },
  parar() {
    asDepois = null; asVoz.pararOuvir();
    if (asNativo()) MSApp.vozParar(); else if (window.speechSynthesis) speechSynthesis.cancel();
  }
};
window.MSFalou = () => { const f = asDepois; asDepois = null; if (f) f(); };

/* ---------- conversa (ligação): ela fala, o app responde e pergunta o que falta ---------- */
let LIG = null;
// o jeito de falar: várias formas de dizer a mesma coisa, pra não repetir igual robô
let asVez = 0;
const asUm = (...l) => l[asVez++ % l.length];
const asReais = v => Number.isInteger(v) ? `${v} ${v === 1 ? 'real' : 'reais'}` : brl(v);
const asHora = h => h.replace(/:00$/, 'h').replace(':', 'h').replace(/^0/, '');
const asResumo = r => {
  const dia = r.data === today() ? 'hoje' : r.data === addDays(today(), 1) ? 'amanhã' : r.data === addDays(today(), -1) ? 'ontem' : r.data ? 'dia ' + dm(r.data) : '';
  const hora = r.h ? ' às ' + asHora(r.h) : '', area = r.area === 't' ? 'do trabalho' : 'pessoal';
  if (r.tipo === 'gasto' || r.tipo === 'entrada') return `${r.tipo === 'gasto' ? 'um gasto' : 'uma entrada'} de ${asReais(r.valor)}${r.categoria ? ' em ' + r.categoria : ''}, no ${r.cartao}, ${dia}`;
  if (r.tipo === 'habito') return `o hábito ${r.nome}, ${r.frequencia === 'vezes' ? r.vezes + ' vezes por semana' : r.frequencia === 'semana' ? r.dias.join(' e ') : 'todo dia'}${hora}`;
  if (r.tipo === 'projeto') return `o projeto ${r.nome}${r.descricao ? ', sobre ' + r.descricao : ''}${r.objetivo ? ', com o objetivo de ' + r.objetivo : ''}`;
  return `${r.tipo === 'evento' ? 'o evento' : 'a tarefa'} ${r.nome}, ${dia}${hora}, ${area}`;
};
// a próxima coisa que falta perguntar
function asProxima(r) {
  const f = asFalta(r)[0];
  if (f) return {
    'o valor': ['valor', () => asUm('E quanto foi?', 'Foi quanto?')],
    'o banco': ['cartao', () => asUm('Saiu de qual banco?', 'Em qual banco foi?')],
    'o nome': ['nome', () => asUm('Como você quer chamar?', 'Que nome eu dou?')],
    'se é pessoal ou profissional': ['area', () => asUm('Isso é pessoal ou do trabalho?', 'É coisa sua ou do trabalho?')],
    'o dia': ['data', () => asUm('Pra quando?', 'Que dia vai ser?')],
    'o horário': ['h', () => asUm('Que horas?', 'E que horas fica?')]
  }[f];
  if (r.tipo === 'projeto' && !r.descricao && !LIG.pulou.descricao) return ['descricao', () => 'Me conta um pouco: é sobre o quê? Se preferir, pula.'];
  if (r.tipo === 'projeto' && !r.objetivo && !LIG.pulou.objetivo) return ['objetivo', () => 'E o que você quer alcançar com ele?'];
  return null;
}
function asPergunta() {
  const p = asProxima(LIG.r);
  LIG.espera = p ? p[0] : 'confirma';
  return p ? p[1]() : asUm(`Então ficou assim: ${asResumo(LIG.r)}. Posso salvar?`, `Fechou: ${asResumo(LIG.r)}. Salvo?`);
}
const asSeguir = () => { const p = asPergunta(); return LIG.espera === 'confirma' ? p : asUm('Beleza. ', 'Show. ', 'Tá. ') + p; };
// "ah, então, é..." antes da resposta não entra no que é anotado
const asSemEnrolar = t => t.trim().replace(/^((ah+|é+|eh+|hum+|então|entao|tipo( assim)?|olha|bom|ó)\b[\s,.…]*)+/i, '').replace(/^((o nome (é|e|vai ser)|pode ser|vai ser|coloca|bota)\s+)/i, '');
const asSim = t => /^((show|demorou|ja e|suave|massa|dale|partiu|crer|mete|marcha|bala|otimo|joia|e|sim|isso|pode|salva|salvar|salve|confirma|confirmo|confirmado|ok|okay|beleza|blz|fechou|fechado|certo|certinho|manda|bala|ver|exato|exatamente|aham|uhum|ta|tá|bom|otimo|perfeito|claro|com|certeza|bora|ai|aí|mesmo|la|lá|por|favor)\s*)+$/.test(t);
// entende uma resposta curta pro campo perguntado
function asResponder(r, campo, texto) {
  const t = asLimpo(texto).replace(/[.!?]+$/, '');
  texto = asSemEnrolar(texto);
  if (campo === 'valor') { const m = /(\d[\d.]*(?:,\d{1,2})?)/.exec(asNumeros(t)); if (m) r.valor = num(m[1].replace(/\./g, '').replace(',', '.')); }
  else if (campo === 'cartao') { const b = bancos().map(x => x[0]).find(x => x && t.includes(asLimpo(x))); if (b) r.cartao = b; }
  else if (campo === 'area') { if (/profissional|trabalho|trampo|empresa|servico|firma|job/.test(t)) r.area = 't'; else if (/pessoal|\bmeu\b|\bminha\b|de casa/.test(t)) r.area = 'p'; }
  else if (campo === 'data') { const d = asEntender(texto).data; if (d) r.data = d; }
  else if (campo === 'h') { const h = asEntender(texto).h || asEntender('às ' + asNumeros(t)).h; if (h) r.h = h; }
  else if (/^(pode )?(pular|pula|nao|sem|nenhum\w*|nao sei|deixa sem)( isso)?$/.test(t)) LIG.pulou[campo] = true;
  else r[campo] = texto.trim().replace(/[.]+$/, '').replace(/^./, c => c.toUpperCase());
}
// o que responder a cada fala
function asConversar(texto) {
  const t = asLimpo(asFala(texto) || texto).replace(/[.,!?]+/g, '').trim();
  const tchau = () => ({ fala: asUm('Fechou, até mais!', 'Beleza, qualquer coisa me chama.'), fim: true });
  if (/^(tchau|encerra\w*|pode desligar|desliga\w*|e so isso|so isso|por hoje e so)\b/.test(t)) return tchau();
  if (LIG.r && /^(cancela\w*|apaga|esquece|deixa (pra|para) la|deixa quieto|nao quero mais)\b/.test(t)) { LIG.r = null; return { fala: 'Tranquilo, deixei pra lá. Quer anotar outra coisa?' }; }
  if (!LIG.r) {
    if (/^(nao|nada|nao obrigad\w|obrigad\w|valeu|nao valeu|so|e isso|nao e isso|so isso mesmo)$/.test(t)) return tchau();
    if (!asFala(texto)) return { fala: 'Oi! Pode falar, o que eu anoto?' };
    if (asSim(t)) return { fala: asUm('Pode falar.', 'Manda.') };
    if (/^(cancela\w*|apaga|esquece|deixa (pra|para) la|deixa quieto)\b/.test(t)) return { fala: 'Tá bom. Quer anotar outra coisa?' };
    LIG.r = asEntender(asSemEnrolar(texto)); LIG.pulou = {};
    const p = asPergunta();
    return { fala: LIG.espera === 'confirma' ? p : asUm('Boa. ', 'Anotando. ', 'Certo. ') + p };
  }
  if (LIG.espera === 'confirma') {
    if (asSim(t)) { asSalvar(LIG.r); LIG.r = null; LIG.salvou = true; return { fala: asUm('Pronto, salvei! Tem mais alguma coisa?', 'Feito! O que mais?', 'Anotado. Mais alguma?') }; }
    if (/^((nao )+|nao pode|pera\w*|espera\w*|calma|nada a ver|(ta|esta) errado)$|^nao$/.test(t)) return { fala: 'Sem problema. O que eu mudo?' };
    // correção solta: "não, foi 60", "na verdade é do trabalho", "põe amanhã"
    const antes = JSON.stringify(LIG.r), novo = asEntender(texto);
    if (/\bnome\b/.test(t)) { const m = /\bnome (?:e |eh |pra |para )?/.exec(asLimpo(texto)); if (m) asResponder(LIG.r, 'nome', texto.slice(m.index + m[0].length)); }
    else {
      const dinheiro = LIG.r.tipo === 'gasto' || LIG.r.tipo === 'entrada';
      const valor = dinheiro && (/valor|reais|real\b/.test(t) || /\b(foi|na verdade|era)\b.*\d/.test(asNumeros(t)) && !/\bdia\b|hora/.test(t));
      if (valor) asResponder(LIG.r, 'valor', texto);
      asResponder(LIG.r, 'area', texto); asResponder(LIG.r, 'cartao', texto);
      if (novo.data && !valor && /hoje|amanha|ontem|dia |\/|segunda|terca|quarta|quinta|sexta|sabado|domingo/.test(t)) LIG.r.data = novo.data;
      if (novo.h && !valor) LIG.r.h = novo.h;
    }
    if (antes === JSON.stringify(LIG.r)) return { fala: 'Não peguei o que muda. Fala de novo? Se quiser desistir, é só dizer cancela.' };
    return { fala: asUm('Ajustei. ', 'Troquei. ') + asPergunta() };
  }
  const antes = JSON.stringify([LIG.r, LIG.pulou]);
  asResponder(LIG.r, LIG.espera, texto);
  if (antes !== JSON.stringify([LIG.r, LIG.pulou])) return { fala: asSeguir() };
  const dica = LIG.espera === 'cartao' ? ' Tenho ' + bancos().map(b => b[0]).join(', ') + '.' : '';
  return { fala: asUm('Essa eu não peguei. ', 'Opa, não entendi. ') + asPergunta() + dica };
}

function asBolha(quem, texto, parcial) {
  const c = $('.as-conv'); if (!c) return;
  let el = c.querySelector('.as-parcial');
  if (!el) { el = document.createElement('div'); c.appendChild(el); }
  el.className = 'as-fala ' + quem + (parcial ? ' as-parcial' : ''); el.textContent = texto;
  c.scrollTop = c.scrollHeight;
}
function asEstado(t) { const el = $('.as-estado'); if (el) el.textContent = t; }
const asNaTela = () => LIG && !!$('.as-conv');
function asEscutar() { if (!asNaTela()) return asDesligar(); asEstado('Ouvindo…'); asVoz.ouvir(); }
function asDizer(texto, depois) { asBolha('app', texto); asEstado('Falando…'); asVoz.falar(texto, depois); }
function asDesligar() {
  if (!LIG) return;
  clearInterval(LIG.vigia); const salvou = LIG.salvou; LIG = null; asVoz.parar(); asEstado('Ligação encerrada');
  const b = $('.sheet [data-act=asDesligar]'); if (b) { b.textContent = 'Fechar'; b.dataset.act = 'asFechar'; }
  if (salvou) renderPendente = true;
}
window.MSParcial = t => { if (asNaTela()) asBolha('eu', t, true); else { const c = $('.sheet [name=fala]'); if (c) c.value = t; } };
window.MSOuviu = texto => {
  if (!texto) return window.MSSilencio();
  if (!asNaTela()) { const c = $('.sheet [name=fala]'); if (c) c.value = texto; return; } // ditado: ela confere e toca em Continuar
  asBolha('eu', texto); LIG.mudo = 0;
  const r = asConversar(texto);
  asDizer(r.fala, r.fim ? asDesligar : asEscutar);
};
window.MSSilencio = () => {
  if (!asNaTela()) return;
  if (++LIG.mudo === 2) return asDizer(asUm('Tô aqui, pode falar.', 'Sem pressa, tô ouvindo.'), asEscutar);
  if (LIG.mudo < 4) return asEscutar();
  asDesligar(); asEstado('Fiquei sem ouvir e desliguei');
};
window.MSSemMic = () => { asDesligar(); toast('Libere o microfone nas permissões pra eu te ouvir'); };

/* ---------- telas ---------- */
const AS_MIC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const AS_FONE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';

function folhaAssistente(texto) {
  folha(`<h2>Brisa</h2><form onsubmit="return false">
  <textarea name="fala" rows="3" placeholder="Ex.: Gastei 50 reais no mercado no Itaú">${e(texto || '')}</textarea></form>
  <p class="xs mut" style="margin:8px 0 12px">Gasto, entrada, tarefa, evento, hábito ou projeto. Uma coisa de cada vez.${asTemMic() ? '' : ' Pra falar, use o microfone do teclado.'}</p>
  ${asTemMic() ? `<div class="grid2"><button class="btn ghost full" data-act="asMic">${AS_MIC} Ditar</button><button class="btn ghost full" data-act="asLigar">${AS_FONE} Conversar</button></div><div style="height:8px"></div>` : ''}
  <button class="btn full" data-act="asLer">Continuar</button>`);
}

function folhaConfirma() {
  const r = AS, din = r.tipo === 'gasto' || r.tipo === 'entrada', ag = r.tipo === 'tarefa' || r.tipo === 'evento', falta = asFalta(r);
  const campo = (rot, nome, val, tipo = 'text', extra = '') => `<label class="f">${rot}</label><input name="${nome}" type="${tipo}" value="${e(val)}" ${extra}>`;
  const cats = catsDoTipo(r.tipo === 'entrada' ? 'entrada' : 'saida').map(c => c.nome);
  if (r.categoria && !cats.includes(r.categoria)) cats.unshift(r.categoria);
  const sel = (rot, nome, ops, atual, on = '') => `<label class="f">${rot}</label><select name="${nome}" ${on}>${[['', '—'], ...ops.map(o => [o, o])].map(([v, n]) => `<option value="${e(v)}" ${v === atual ? 'selected' : ''}>${e(n)}</option>`).join('')}</select>`;
  folha(`<h2>Confere antes de salvar</h2>${falta.length ? `<p class="sm" style="color:#FFB703;margin:4px 0 0">Falta: ${falta.join(', ')}.</p>` : ''}
  <form onsubmit="return false">
  <label class="f">É um(a)</label>${picks('tipo', AS_TIPOS, r.tipo, 'data-as="tipo"')}
  ${din ? `<div class="grid2"><div>${campo('Valor (R$)', 'valor', r.valor ? emReais(r.valor) : '', 'text', 'inputmode="decimal"')}</div><div>${campo('Data', 'data', r.data, 'date')}</div></div>
    ${campo('Descrição', 'nome', r.nome)}
    ${sel('Categoria', 'categoria', cats, r.categoria, 'data-on="asCat"')}
    ${sel('Subcategoria', 'sub', subsDe(r.categoria), r.sub)}
    <label class="f">Banco</label>${picks('cartao', bancos(), r.cartao)}`
    : campo('Nome', 'nome', r.nome)}
  ${ag ? `<label class="f">Pessoal ou profissional?</label>${picks('area', [['p', 'Pessoal'], ['t', 'Profissional']], r.area)}
    ${campo('Dia', 'data', r.data, 'date')}
    <div class="grid2"><div>${campo('Início', 'h', r.h, 'time')}</div><div>${campo('Fim', 'fim', r.fim, 'time')}</div></div>` : ''}
  ${r.tipo === 'habito' ? `<label class="f">Frequência</label>${picks('frequencia', [['todo_dia', 'Todo dia'], ['semana', 'Dias da semana'], ['vezes', 'X vezes por semana']], r.frequencia || 'todo_dia')}
    <div data-se="frequencia" data-v="semana" style="${r.frequencia === 'semana' ? '' : 'display:none'};margin-top:10px"><div class="dsel">${DOW.map(d => `<button type="button" class="${r.dias.includes(d) ? 'on' : ''}" data-act="tog" data-dia="${d}">${DOWL[d][0]}</button>`).join('')}</div></div>
    <div data-se="frequencia" data-v="vezes" style="${r.frequencia === 'vezes' ? '' : 'display:none'}">${campo('Quantas vezes', 'vezes', r.vezes || 3, 'text', 'inputmode="numeric"')}</div>
    ${campo('Horário (opcional)', 'h', r.h, 'time')}` : ''}
  ${r.tipo === 'projeto' ? `${campo('Descrição', 'descricao', r.descricao)}${campo('Objetivo', 'objetivo', r.objetivo)}` : ''}
  </form><div style="height:16px"></div>
  <button class="btn full" data-act="asSalvarForm">Salvar</button><div style="height:8px"></div>
  <button class="btn ghost full" data-act="asVoltar">Voltar</button>`);
}
// o que está na tela volta pro rascunho
function asColher() {
  const f = formDados();
  Object.keys(f).forEach(k => { AS[k] = k === 'valor' ? calcular(f[k] || '0') : k === 'vezes' ? Math.min(7, Math.max(1, Math.round(num(f[k])) || 3)) : String(f[k]).trim(); });
  if ($('.sheet .dsel')) AS.dias = $$('.sheet .dsel .on').map(b => b.dataset.dia);
}
// trocou o tipo ou a categoria: redesenha com os campos certos
document.addEventListener('click', ev => {
  if (ev.target.closest && ev.target.closest('[data-as="tipo"]')) setTimeout(() => { asColher(); fecharTudo(); folhaConfirma(); });
});

const ASSISTENTE_ACT = {
  asAbrir: () => { fecharTudo(); folhaAssistente(''); },
  asVoltar: () => { const t = AS.fala; fecharTudo(); folhaAssistente(t); },
  asLer: () => {
    const texto = formDados().fala.trim();
    if (!texto) return toast('Escreve ou fala o que é');
    AS = Object.assign(asEntender(texto), { fala: texto }); fecharTudo(); folhaConfirma();
  },
  asMic: () => { asEstado(''); asVoz.ouvir(); toast('Pode falar'); },
  asLigar: () => {
    fecharTudo();
    folha(`<h2>Brisa</h2><p class="as-estado sm mut"></p><div class="as-conv" data-act="asCortar"></div><div style="height:12px"></div><button class="btn danger full" data-act="asDesligar">Desligar</button>`);
    LIG = { r: null, espera: '', pulou: {}, mudo: 0, salvou: false };
    // fechou a folha ou saiu do app: o microfone desliga junto
    LIG.vigia = setInterval(() => { if (!asNaTela() || document.hidden) asDesligar(); }, 700);
    asDizer(asUm('Oi! Aqui é a Brisa. O que eu anoto?', 'E aí! Brisa na área, o que vai ser?'), asEscutar);
  },
  // tocou na conversa enquanto ela falava: corta a fala e já ouve
  asCortar: () => { if (LIG && $('.as-estado').textContent === 'Falando…') { asVoz.parar(); asEscutar(); } },
  asDesligar: () => asDesligar(),
  asFechar: () => { fecharTudo(); render(); },
  asSalvarForm: () => {
    asColher();
    const falta = asFalta(AS);
    if (falta.length) return toast('Falta ' + falta[0]);
    const onde = asSalvar(AS); fecharTudo(); location.hash = '#/' + onde; render(); toast('Salvo ✓');
  }
};
const ASSISTENTE_ON = {
  asCat: () => { asColher(); AS.sub = ''; fecharTudo(); folhaConfirma(); }
};
