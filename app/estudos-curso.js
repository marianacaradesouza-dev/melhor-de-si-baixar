'use strict';
/* Curso de Investimentos · textos das aulas
   Cartões:  t = explicação   x = exemplo   q = pergunta (a 1ª resposta é a certa; a tela embaralha)
   O 4º item de um t/x é um gráfico de barras opcional: [[rótulo, valor, texto]] */

const CURSO_SESSOES = [
  { n: 'A base', aulas: ['O que é investir', 'Inflação', 'Juros simples', 'Juros compostos', 'Orçamento', 'Dívidas e juros', 'Reserva de emergência', 'Liquidez', 'Risco e retorno', 'Desafio da sessão'] },
  { n: 'Renda fixa', aulas: ['O que é renda fixa', 'Tesouro Selic', 'Tesouro IPCA+', 'Tesouro Prefixado', 'CDB', 'LCI e LCA', 'Proteção do FGC', 'Prazo e liquidez', 'Imposto de renda', 'Comparar rendimentos', 'Desafio da sessão'] },
  { n: 'Ações, FIIs e ETFs', total: 12 }, { n: 'Montar sua carteira', total: 13 }, { n: 'Analisar empresas', total: 14 },
  { n: 'Mercados: Brasil, EUA e China', total: 15 }, { n: 'Economia', total: 16 }, { n: 'Impostos e custos', total: 17 },
  { n: 'Mente do investidor', total: 18 }, { n: 'Nível mestre', total: 19 }
];

const CURSO_AULAS = {};

/* sessões 2 em diante vêm em texto: "# nome da aula" e um cartão por linha, separado por |
   t|título|texto|rótulo=valor=texto;…   x|…   q|pergunta|certa|errada|errada|explicação */
function curso(s, texto) {
  const nomes = [];
  for (const linha of texto.split('\n')) {
    if (!linha.trim()) continue;
    if (linha[0] === '#') { nomes.push(linha.slice(1).trim()); CURSO_AULAS[s + '.' + nomes.length] = []; continue; }
    const p = linha.split('|');
    if (p[0] !== 'q' && p[3]) p[3] = p[3].split(';').map(b => { const [r, v, t] = b.split('='); return [r, +v, t]; });
    CURSO_AULAS[s + '.' + nomes.length].push(p);
  }
  CURSO_SESSOES[s - 1].aulas = nomes;
}

CURSO_AULAS['1.1'] = [
  ['t', 'O que é investir', 'Investir é colocar o seu dinheiro para <b>trabalhar</b>: você abre mão de usar agora para ter mais lá na frente.'],
  ['x', 'Guardar não é investir', 'A Ana deixou <b>R$ 100</b> numa gaveta. Um ano depois, a gaveta tem R$ 100.<br><br>A Bia colocou R$ 100 numa aplicação que rendeu 10% no ano. Um ano depois, ela tem <b>R$ 110</b>.', [['Ana (gaveta)', 100, 'R$ 100'], ['Bia (investiu)', 110, 'R$ 110']]],
  ['q', 'O João guarda dinheiro num pote em casa. Ele está investindo?', 'Não, o dinheiro fica parado', 'Sim, porque não está gastando', 'Sim, se o pote for grande', 'Guardar é o primeiro passo, mas investir é quando o dinheiro rende alguma coisa.'],
  ['t', 'O que dá pra ganhar', 'O que o dinheiro investido rende se chama <b>rendimento</b>.<br><br>Ele pode vir em forma de juros (você empresta e recebe mais) ou de participação (você vira sócia de um negócio e ganha com ele).'],
  ['x', 'Emprestar ou ser sócia', '<b>Emprestar:</b> você empresta R$ 1.000 para um banco e ele devolve com juros.<br><br><b>Ser sócia:</b> você compra um pedacinho de uma empresa. Se ela vai bem, seu pedaço vale mais. Se vai mal, vale menos.'],
  ['q', 'Comprar um pedacinho de uma empresa é…', 'Virar sócia dela', 'Emprestar dinheiro pra ela', 'Pagar uma conta dela', 'Quem compra uma parte da empresa é sócia: ganha quando vai bem e perde quando vai mal.'],
  ['t', 'Três perguntas antes de investir', '1. <b>Pra quê</b> é esse dinheiro?<br>2. <b>Quando</b> vou precisar dele?<br>3. <b>Quanto</b> aguento ver ele oscilar?<br><br>Essas três respostas decidem onde o dinheiro vai.'],
  ['q', 'O dinheiro é pra pagar a faculdade no mês que vem. O que mais importa?', 'Poder tirar rápido e sem surpresa', 'O maior rendimento possível', 'Deixar preso por 5 anos', 'Dinheiro com data curta precisa de segurança e de saque fácil.'],
  ['t', 'Começar pequeno vale', 'Não precisa de muito para começar. O que faz diferença é <b>a constância</b>: um pouco todo mês, por muito tempo.'],
  ['q', 'Quem tende a juntar mais depois de 1 ano?', 'Quem guarda R$ 100 todo mês', 'Quem guarda R$ 300 uma única vez', 'Quem espera sobrar muito pra começar', 'R$ 100 por mês dá R$ 1.200 no ano, sem contar o rendimento.']
];

CURSO_AULAS['1.2'] = [
  ['t', 'Inflação', 'Inflação é quando os preços sobem de forma geral. Com o mesmo dinheiro, você compra <b>menos</b>.'],
  ['x', 'No mercado', 'Uma cesta de compras custa <b>R$ 100</b> hoje. Com inflação de 5% no ano, a mesma cesta custa <b>R$ 105</b> daqui a um ano.', [['Hoje', 100, 'R$ 100'], ['1 ano depois', 105, 'R$ 105']]],
  ['q', 'Um lanche custa R$ 20. Se subir 10%, passa a custar…', 'R$ 22', 'R$ 30', 'R$ 20,10', '10% de 20 é 2. Então 20 + 2 = 22.'],
  ['t', 'O dinheiro parado encolhe', 'R$ 100 na gaveta continuam sendo R$ 100 na nota. Mas eles passam a <b>comprar menos</b>. É uma perda que não aparece no extrato.'],
  ['x', 'Ganho de verdade', 'Se sua aplicação rendeu <b>10%</b> e a inflação foi <b>5%</b>, o seu ganho de verdade (o <b>ganho real</b>) ficou perto de 5%.'],
  ['q', 'A aplicação rendeu 4% no ano e a inflação foi 6%. O que aconteceu?', 'Seu poder de compra caiu', 'Você ganhou 10% de verdade', 'Ficou tudo igual', 'O número na conta subiu, mas os preços subiram mais.'],
  ['t', 'IPCA', 'No Brasil, a inflação oficial é medida pelo <b>IPCA</b>, calculado pelo IBGE. Você vai ver esse nome em vários investimentos.'],
  ['q', 'O que é o IPCA?', 'O índice oficial de inflação do Brasil', 'Um tipo de cartão de crédito', 'O nome de um banco', 'O IPCA mede quanto os preços subiram. Ele é calculado pelo IBGE.'],
  ['t', 'O mínimo que você quer', 'Um investimento bom precisa, no mínimo, <b>ganhar da inflação</b>. Senão o dinheiro cresce no número e encolhe na vida real.'],
  ['q', 'Com inflação de 5%, qual rendimento aumenta seu poder de compra?', '8% no ano', '3% no ano', '0%, na gaveta', 'Só o que rende acima da inflação aumenta o que você consegue comprar.']
];

CURSO_AULAS['1.3'] = [
  ['t', 'Juros', 'Juros são o <b>aluguel do dinheiro</b>. Quem usa o dinheiro dos outros paga. Quem empresta recebe.'],
  ['t', 'Porcentagem rapidinha', '<b>10%</b> de um valor é ele dividido por 10.<br><b>1%</b> é ele dividido por 100.<br><br>10% de R$ 500 = R$ 50. E 2% de R$ 500 = R$ 10.'],
  ['q', 'Quanto é 2% de R$ 1.000?', 'R$ 20', 'R$ 2', 'R$ 200', '1% de 1.000 é 10. Então 2% é 20.'],
  ['t', 'Juros simples', 'Nos juros simples, o rendimento é calculado <b>sempre sobre o valor do começo</b>. Todo mês entra a mesma quantia.'],
  ['x', 'Mês a mês', 'R$ 1.000 a <b>2% ao mês</b>, em juros simples, rendem R$ 20 por mês.', [['Começo', 1000, 'R$ 1.000'], ['1º mês', 1020, 'R$ 1.020'], ['2º mês', 1040, 'R$ 1.040'], ['3º mês', 1060, 'R$ 1.060']]],
  ['q', 'R$ 1.000 a 2% ao mês, juros simples, por 5 meses. Quanto rende de juros?', 'R$ 100', 'R$ 20', 'R$ 500', 'São R$ 20 por mês, durante 5 meses: 20 × 5 = 100.'],
  ['t', 'A conta', '<b>Juros = valor × taxa × tempo</b><br><br>A taxa e o tempo precisam estar na mesma medida: taxa ao mês, tempo em meses.'],
  ['q', 'R$ 500 a 1% ao mês por 12 meses, juros simples. Total no final?', 'R$ 560', 'R$ 512', 'R$ 600', '1% de 500 é 5. Em 12 meses são 60. Total: 560.'],
  ['x', 'Onde aparece', 'Multa e juros por atraso de um boleto costumam ser calculados de forma simples, sobre o valor da conta.'],
  ['q', 'Nos juros simples, o juro do 3º mês é calculado sobre…', 'O valor do começo', 'O valor do mês anterior com juros', 'O dobro do valor inicial', 'Essa é a marca dos juros simples: a base não muda.']
];

CURSO_AULAS['1.4'] = [
  ['t', 'Juros compostos', 'São <b>juros sobre juros</b>: o que rendeu num mês entra na conta do mês seguinte.'],
  ['x', 'Bola de neve', 'R$ 100 rendendo <b>10% ao mês</b> (número só pra facilitar a conta).', [['Começo', 100, 'R$ 100'], ['Mês 1', 110, 'R$ 110'], ['Mês 2', 121, 'R$ 121'], ['Mês 3', 133.1, 'R$ 133,10']]],
  ['q', 'R$ 200 a juros compostos de 10% ao mês. Quanto tem depois de 2 meses?', 'R$ 242', 'R$ 240', 'R$ 220', 'No 2º mês os 10% são sobre R$ 220, e não sobre R$ 200: 220 + 22 = 242.'],
  ['t', 'O tempo é o motor', 'No começo a diferença parece pequena. Com o tempo, os juros dos juros crescem cada vez mais rápido.'],
  ['x', 'Simples × compostos', 'R$ 1.000 a 1% ao mês por <b>10 anos</b>:', [['Simples', 2200, 'R$ 2.200'], ['Compostos', 3300, '≈ R$ 3.300']]],
  ['q', 'Nos juros compostos, o que ajuda mais o dinheiro a crescer?', 'Deixar rendendo por muito tempo', 'Sacar os juros todo mês', 'Trocar de aplicação toda semana', 'Se você saca os juros, eles param de render. O tempo é o que faz a bola de neve.'],
  ['t', 'Regra do 72', 'Um atalho: divida <b>72</b> pela taxa e você tem mais ou menos o tempo para o dinheiro <b>dobrar</b>.<br><br>A 6% ao ano: 72 ÷ 6 = 12 anos.'],
  ['q', 'A 8% ao ano, em quantos anos o dinheiro dobra, mais ou menos?', '9 anos', '8 anos', '16 anos', '72 ÷ 8 = 9.'],
  ['x', 'O outro lado', 'Os juros compostos também trabalham <b>contra</b> você quando é uma dívida. Ela vira bola de neve do mesmo jeito.'],
  ['q', 'R$ 100 a 10% ao mês, compostos, depois de 3 meses:', 'R$ 133,10', 'R$ 130', 'R$ 121', '100 → 110 → 121 → 133,10.']
];

CURSO_AULAS['1.5'] = [
  ['t', 'Orçamento', 'Orçamento é saber <b>quanto entra</b>, <b>quanto sai</b> e <b>pra onde vai</b>. Sem isso, não sobra pra investir.'],
  ['x', 'A conta mais importante', 'Entrou R$ 3.000. Saiu R$ 2.700.<br><br><b>Sobrou R$ 300</b>: é daí que sai o investimento.', [['Entrou', 3000, 'R$ 3.000'], ['Saiu', 2700, 'R$ 2.700'], ['Sobrou', 300, 'R$ 300']]],
  ['q', 'Entraram R$ 2.500 e saíram R$ 2.650. O que aconteceu?', 'Faltaram R$ 150', 'Sobraram R$ 150', 'Ficou zerado', 'Saiu mais do que entrou: a diferença precisa sair de algum lugar.'],
  ['t', 'Fixo e variável', '<b>Gasto fixo</b> vem todo mês quase igual: aluguel, mensalidade, internet.<br><br><b>Gasto variável</b> muda: lanche, roupa, passeio.'],
  ['q', 'Qual destes é um gasto variável?', 'Pedir comida por aplicativo', 'Mensalidade da faculdade', 'Aluguel', 'O pedido muda de um mês pro outro e dá pra controlar mais fácil.'],
  ['t', 'Regra 50-30-20', 'Um ponto de partida:<br><br><b>50%</b> para o necessário<br><b>30%</b> para o que você quer<br><b>20%</b> para guardar, investir ou quitar dívidas<br><br>É um guia, não uma lei. Ajuste à sua vida.'],
  ['q', 'Com R$ 3.000 de renda, quanto seriam os 20%?', 'R$ 600', 'R$ 300', 'R$ 900', '10% é 300, então 20% é 600.'],
  ['x', 'Pague-se primeiro', 'Assim que o dinheiro cai, separe o valor de guardar <b>antes</b> de gastar. Se esperar sobrar no fim do mês, quase nunca sobra.'],
  ['q', 'Qual é a melhor hora de separar o dinheiro de investir?', 'Assim que o salário cai', 'No último dia do mês', 'Só quando sobrar muito', 'Separando primeiro, o resto do mês se ajusta ao que ficou.'],
  ['q', 'Pra que serve anotar os gastos?', 'Descobrir pra onde o dinheiro vai', 'Fazer o dinheiro render sozinho', 'Pagar menos imposto', 'Só dá pra mudar o que você enxerga. A aba Finanças do seu app faz isso.']
];

CURSO_AULAS['1.6'] = [
  ['t', 'Dívidas e juros', 'Dívida com juros altos cresce <b>mais rápido</b> do que quase qualquer investimento rende.'],
  ['x', 'Olha o tamanho', 'R$ 1.000 numa dívida a <b>12% ao mês</b>, sem pagar nada por 12 meses, passa de <b>R$ 3.800</b>.', [['Começo', 1000, 'R$ 1.000'], ['6 meses', 1974, '≈ R$ 1.974'], ['12 meses', 3896, '≈ R$ 3.896']]],
  ['q', 'Você tem uma dívida a 12% ao mês e R$ 500 sobrando. O que tende a compensar mais?', 'Abater a dívida', 'Aplicar a 1% ao mês', 'Guardar na gaveta', 'Cada real que abate a dívida deixa de custar 12% ao mês. Uma aplicação de 1% não alcança isso.'],
  ['t', 'Rotativo do cartão', 'Quando você paga <b>menos que o total</b> da fatura, o resto entra no rotativo, um dos créditos mais caros que existem.'],
  ['t', 'O teto', 'Desde 2024, no rotativo e no parcelamento da fatura, os juros e encargos somados não podem passar de <b>100% do valor original</b> da dívida. Ou seja: no máximo, ela dobra.'],
  ['q', 'Uma dívida de R$ 400 entrou no rotativo. Qual é o máximo que ela pode chegar, pela regra do teto?', 'R$ 800', 'R$ 440', 'Não existe limite', 'Os juros e encargos não passam do valor original: 400 + 400 = 800.'],
  ['t', 'Qual quitar primeiro', 'Comece pela dívida com o <b>juro mais alto</b>. E tente trocar dívida cara por uma mais barata, comparando o custo total (o <b>CET</b>).'],
  ['q', 'Você tem 3 dívidas. Qual quitar primeiro para pagar menos juros?', 'A de juro mais alto', 'A de parcela mais antiga', 'A de juro mais baixo', 'A de juro mais alto é a que cresce mais rápido.'],
  ['x', 'Parcelado sem juros', '"10x sem juros" não cobra juros, mas <b>ocupa a sua renda</b> por 10 meses. Várias comprinhas parceladas viram uma fatura pesada.'],
  ['q', 'Qual é a melhor forma de usar o cartão?', 'Pagar o total da fatura em dia', 'Pagar sempre o mínimo', 'Deixar pro mês seguinte', 'Pagando o total, você não entra no rotativo.']
];

CURSO_AULAS['1.7'] = [
  ['t', 'Reserva de emergência', 'É o dinheiro guardado para <b>imprevistos</b>: remédio, conserto, ficar sem renda. Ela evita que você caia numa dívida cara.'],
  ['q', 'Qual destes é um imprevisto de verdade?', 'O celular quebrar e você precisar dele', 'Uma promoção de tênis', 'O presente de Natal', 'Natal tem data marcada: dá pra planejar. Imprevisto é o que você não sabe quando vem.'],
  ['t', 'Quanto juntar', 'Uma referência comum é de <b>3 a 6 meses</b> do que você precisa pra viver. Quem tem renda que varia costuma juntar mais.'],
  ['x', 'A conta', 'Se o essencial custa <b>R$ 2.000</b> por mês:', [['3 meses', 6000, 'R$ 6.000'], ['6 meses', 12000, 'R$ 12.000']]],
  ['q', 'O essencial custa R$ 1.500 por mês. Uma reserva de 6 meses é de…', 'R$ 9.000', 'R$ 4.500', 'R$ 15.000', '1.500 × 6 = 9.000.'],
  ['t', 'Onde guardar', 'A reserva pede <b>pouco risco</b> e <b>saque rápido</b>. Exemplos que costumam ser usados: Tesouro Selic ou CDB com liquidez diária de banco sólido.'],
  ['q', 'Qual NÃO combina com reserva de emergência?', 'Ações de uma empresa', 'Tesouro Selic', 'CDB com liquidez diária', 'A ação pode estar em baixa justo no dia em que você precisar.'],
  ['x', 'Comece pela meta menor', 'R$ 12.000 assusta. Comece com <b>R$ 500</b>, depois 1 mês de gastos, depois 3. Cada degrau já protege.'],
  ['q', 'Usou a reserva num imprevisto. E agora?', 'Repor aos poucos', 'Deixar pra lá, já cumpriu o papel', 'Pegar empréstimo pra repor hoje', 'A reserva volta a ser prioridade até ficar cheia de novo.'],
  ['q', 'A reserva de emergência existe principalmente para…', 'Dar segurança', 'Render o máximo', 'Comprar o que está em promoção', 'O papel dela é estar lá quando precisar. Render é bônus.']
];

CURSO_AULAS['1.8'] = [
  ['t', 'Liquidez', 'Liquidez é a <b>facilidade de transformar em dinheiro na mão</b>, rápido e sem perder valor.'],
  ['x', 'Do mais líquido ao menos', '<b>1.</b> Dinheiro na conta<br><b>2.</b> CDB com liquidez diária<br><b>3.</b> Um carro<br><b>4.</b> Um terreno, que pode levar meses pra vender'],
  ['q', 'O que tem MENOS liquidez?', 'Um terreno', 'Dinheiro na conta', 'Um CDB com liquidez diária', 'Vender um terreno demora e às vezes obriga a baixar o preço.'],
  ['t', 'D+0, D+1…', 'É o prazo para o dinheiro cair depois que você pede o resgate. <b>D+0</b> é no mesmo dia. <b>D+1</b> é no dia útil seguinte.'],
  ['q', 'Resgate D+1 pedido na segunda-feira (dia útil). O dinheiro cai…', 'Na terça', 'Na própria segunda', 'Só na outra semana', 'D+1 é um dia útil depois do pedido.'],
  ['t', 'Carência e vencimento', 'Alguns investimentos só deixam tirar numa data: o <b>vencimento</b>. Outros têm <b>carência</b>, um tempo mínimo preso.'],
  ['q', 'Um CDB "só no vencimento, daqui a 3 anos" serve pra reserva de emergência?', 'Não, o dinheiro fica preso', 'Sim, se render mais', 'Sim, qualquer CDB serve', 'Reserva precisa sair na hora em que o problema aparece.'],
  ['x', 'A troca', 'Muitas vezes, quem aceita deixar o dinheiro <b>preso por mais tempo</b> recebe uma taxa maior. Você troca liquidez por rendimento.'],
  ['q', 'Por que um investimento preso por 3 anos pode pagar mais?', 'Porque você abre mão da liquidez', 'Porque é de graça pro banco', 'Porque nunca tem risco', 'O banco paga mais porque sabe que vai ficar com o dinheiro por mais tempo.'],
  ['q', 'Antes de investir, o que olhar sobre liquidez?', 'Quando posso tirar o dinheiro', 'A cor do aplicativo', 'Se o nome é bonito', 'Saber quando o dinheiro volta evita aperto.']
];

CURSO_AULAS['1.9'] = [
  ['t', 'Risco e retorno', '<b>Risco</b> é a chance de o resultado sair diferente do esperado. <b>Retorno</b> é o que você ganha.<br><br>Em geral, quem busca retorno maior aceita mais risco.'],
  ['x', 'Dois caminhos', '<b>A:</b> rende mais ou menos o combinado, sem grandes sustos.<br><br><b>B:</b> pode subir 30% ou cair 30%.<br><br>O B pode dar mais, e também pode tirar.'],
  ['q', 'Alguém promete "ganho alto, garantido e sem risco". O que isso parece?', 'Golpe', 'A melhor chance do ano', 'Um investimento comum', 'Ganho alto e garantido ao mesmo tempo não existe. Desconfie.'],
  ['t', 'Renda fixa e variável', '<b>Renda fixa:</b> a regra do rendimento é combinada antes.<br><br><b>Renda variável:</b> o preço muda o tempo todo, como nas ações.'],
  ['q', 'Ações são…', 'Renda variável', 'Renda fixa', 'Uma poupança', 'O preço da ação sobe e desce conforme o mercado.'],
  ['t', 'Diversificar', 'Não coloque tudo num lugar só. Se um vai mal, os outros seguram.'],
  ['x', 'Proteção do FGC', 'Em produtos como poupança, CDB, LCI e LCA, o <b>FGC</b> cobre até <b>R$ 250 mil por CPF em cada instituição</b> (ou grupo), com limite de R$ 1 milhão a cada 4 anos. Ações não têm essa cobertura.'],
  ['q', 'Qual destes NÃO tem a garantia do FGC?', 'Ações', 'CDB', 'Poupança', 'Ação é sociedade numa empresa: não há garantia de devolver o valor.'],
  ['t', 'Seu perfil', '<b>Conservador</b> prefere segurança. <b>Moderado</b> aceita um pouco de oscilação. <b>Arrojado</b> aguenta altos e baixos por mais retorno.<br><br>Nenhum é melhor: é o que combina com você e com o prazo.'],
  ['q', 'Dinheiro que você vai usar em 2 meses deveria correr…', 'Pouco risco', 'Muito risco', 'O risco que estiver na moda', 'Sem tempo para recuperar uma queda, o melhor é não arriscar.']
];

CURSO_AULAS['1.10'] = [
  ['t', 'Desafio da sessão', 'Hora de juntar tudo que você viu: <b>10 perguntas</b>.<br><br>Errou? Tudo bem: a pergunta vai para a Revisão.'],
  ['q', 'Investir é…', 'Colocar o dinheiro pra render', 'Guardar numa gaveta', 'Gastar em coisa cara', 'No investimento o dinheiro trabalha pra você.'],
  ['q', 'A aplicação rendeu 7% e a inflação foi 7%. Seu poder de compra…', 'Ficou praticamente igual', 'Dobrou', 'Subiu 14%', 'O que você ganhou, os preços levaram.'],
  ['q', 'R$ 1.000 a 1% ao mês, juros simples, por 6 meses. Total?', 'R$ 1.060', 'R$ 1.006', 'R$ 1.600', 'São R$ 10 por mês, 6 vezes.'],
  ['q', 'R$ 1.000 a 10% ao ano, compostos, depois de 2 anos:', 'R$ 1.210', 'R$ 1.200', 'R$ 1.100', '1.000 → 1.100 → 1.210.'],
  ['q', 'Na regra 50-30-20, os 50% são para…', 'O necessário', 'Passeios', 'Investir', 'Metade para o que você precisa pra viver.'],
  ['q', 'Qual dívida costuma ser das mais caras?', 'Rotativo do cartão', 'Uma conta paga em dia', '"10x sem juros" pago em dia', 'O rotativo tem juros muito altos.'],
  ['q', 'A reserva de emergência pede…', 'Pouco risco e saque rápido', 'Muito risco e prazo longo', 'Só ações', 'Ela precisa estar disponível quando o imprevisto chegar.'],
  ['q', 'Liquidez é…', 'A facilidade de virar dinheiro', 'O quanto rende por ano', 'O imposto do investimento', 'Quanto mais fácil e rápido virar dinheiro, mais líquido.'],
  ['q', 'Diversificar serve para…', 'Não depender de um lugar só', 'Garantir lucro', 'Pagar menos fatura', 'Diversificar reduz o estrago quando uma parte vai mal.'],
  ['q', 'O FGC cobre, por CPF e por instituição, até…', 'R$ 250 mil', 'R$ 1 mil', 'Qualquer valor', 'São R$ 250 mil por instituição, com limite de R$ 1 milhão a cada 4 anos.']
];
