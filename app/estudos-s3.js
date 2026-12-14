'use strict';
curso(3, `
# O que é uma ação
t|Um pedacinho de empresa|Uma <b>ação</b> é uma fração de uma empresa. Quem compra vira <b>sócia</b>: ganha junto quando vai bem e perde quando vai mal.
x|A pizza|Uma empresa dividida em 1.000 ações. Com 10 ações você é dona de 1% dela.|Suas ações=10=10 (1%);As demais=990=990
q|Comprando uma ação, você…|Vira sócia da empresa|Empresta dinheiro à empresa|Compra um produto dela|Empréstimo é renda fixa; ação é sociedade.
t|Por que a empresa vende pedaços|Para levantar dinheiro e crescer sem fazer dívida. A primeira venda ao público se chama <b>IPO</b>.
q|O que é um IPO?|A estreia da empresa na bolsa|Um imposto sobre ações|O pagamento de dividendos|É a oferta pública inicial.
t|Dois jeitos de ganhar|<b>Valorização</b>: vender mais caro do que comprou.<br><b>Proventos</b>: a parte do lucro que a empresa distribui.
x|Somando os dois|Comprou a R$ 20, está a R$ 23 e recebeu R$ 1 de dividendo: ganho de R$ 4, ou <b>20%</b>.|Preço pago=20=R$ 20;Valorização=3=R$ 3;Dividendo=1=R$ 1
q|Pagou R$ 50, a ação foi a R$ 55 e pagou R$ 2,50. Ganho total?|15%|10%|5%|(5 + 2,50) ÷ 50.
t|Sem promessa|Não existe rendimento combinado. A ação pode cair muito, e a empresa pode até quebrar. Por isso é <b>renda variável</b>.
q|Qual frase é verdadeira sobre ações?|O retorno não é garantido|O FGC devolve se cair|Rendem sempre mais que a Selic|Sem garantia: o sócio assume o risco.

# Tipos de ação
t|ON e PN|<b>ON</b> (ordinária) dá direito a voto. <b>PN</b> (preferencial) costuma ter prioridade nos dividendos e, em geral, não vota.
x|Lendo o final do código|Terminou em <b>3</b>: ON. Em <b>4</b>, <b>5</b> ou <b>6</b>: PN. Exemplo de formato: ABCD3 e ABCD4.
q|Uma ação com código terminado em 3 costuma ser…|ON, com voto|PN, sem voto|Um fundo imobiliário|3 indica ordinária.
t|Units|Uma <b>unit</b> é um pacote com mais de um tipo de ação, negociado como um só, geralmente terminado em <b>11</b>.
q|O que é uma unit?|Um pacote de ações negociado junto|Uma ação que não pode vender|Um título do governo|Mistura, por exemplo, ON e PN.
t|Tag along|Se o controle da empresa for vendido, o <b>tag along</b> dá ao minoritário o direito de vender também. Para ON, a lei garante no mínimo <b>80%</b> do preço pago ao controlador.
x|Na venda do controle|O comprador paga R$ 10 por ação ao dono. Com tag along de 80%, você pode vender por pelo menos <b>R$ 8</b>.|Controlador=10=R$ 10;Mínimo para você=8=R$ 8
q|Para que serve o tag along?|Proteger o pequeno sócio na venda do controle|Dar desconto no imposto|Garantir dividendo mensal|É uma proteção ao minoritário.
t|Novo Mercado|É o nível de governança mais exigente da bolsa: só ações ON e tag along de 100%.
q|No Novo Mercado, as empresas têm…|Somente ações com voto|Somente ações sem voto|Nenhuma regra extra|Todos os sócios votam.

# A bolsa e os códigos
t|O que é a B3|A <b>B3</b> é a bolsa do Brasil, em São Paulo. É lá que compradores e vendedores se encontram, pelo sistema eletrônico.
t|O código|Cada ativo tem um código (<b>ticker</b>): quatro letras e um número. É ele que você digita na corretora.
q|O que é um ticker?|O código do ativo na bolsa|A taxa da corretora|O imposto da venda|É o "nome curto" para negociar.
t|Lote e fracionário|O <b>lote padrão</b> costuma ter 100 ações. No <b>fracionário</b> (código com F no fim) dá para comprar de 1 em 1.
x|Começando pequeno|Ação a R$ 30: o lote de 100 custa R$ 3.000. No fracionário, 1 ação custa R$ 30.|Lote de 100=3000=R$ 3.000;1 ação=30=R$ 30
q|Para comprar só 3 ações, você usa…|O mercado fracionário|O lote padrão|O Tesouro Direto|O código termina em F.
t|A corretora|Você não compra direto na bolsa: usa uma <b>corretora</b>. Suas ações ficam registradas no seu CPF na B3, não "dentro" da corretora.
q|Se a corretora fechar, suas ações…|Continuam registradas no seu CPF|Somem|Passam para o FGC|A custódia é da B3, em seu nome.
x|Liquidação|Na bolsa, o dinheiro e a ação trocam de dono em <b>D+2</b>: vendeu na segunda, o dinheiro fica disponível na quarta.
q|Vendeu na terça. Quando o dinheiro liquida (sem feriado)?|Quinta|Terça|Sexta|Dois dias úteis.

# Como o preço se mexe
t|Oferta e procura|O preço é o ponto onde alguém aceita comprar e alguém aceita vender. Mais gente querendo comprar: sobe. Mais querendo vender: cai.
q|Muita gente querendo vender e pouca querendo comprar. O preço…|Tende a cair|Tende a subir|Trava|O vendedor precisa aceitar menos.
t|O que está no preço|O mercado paga pelo <b>futuro</b> esperado. Notícia boa que já era esperada pode não mexer em nada.
x|"Subiu no boato"|Todos esperavam lucro 20% maior. Veio 10%: o lucro cresceu, mas a ação <b>cai</b>, porque frustrou.|Esperado=20=+20%;Veio=10=+10%
q|Lucro cresceu, mas menos que o esperado. O que pode acontecer?|A ação cair|A ação subir na certa|A empresa sair da bolsa|O preço compara com a expectativa.
t|Juros e ações|Juros altos deixam a renda fixa mais atraente e o crédito mais caro. Em geral, pesa sobre as ações.
q|Quando os juros sobem muito, as ações tendem a…|Sofrer mais pressão|Disparar sempre|Não sentir nada|Há uma alternativa segura rendendo mais.
t|Valor de mercado|<b>Preço × quantidade de ações</b>. É assim que se compara o tamanho das empresas, não pelo preço de uma ação.
x|Preço não é tamanho|Empresa A: R$ 5 × 1 bilhão de ações = R$ 5 bi. Empresa B: R$ 100 × 10 milhões = R$ 1 bi.|Empresa A=5=R$ 5 bi;Empresa B=1=R$ 1 bi
q|Uma ação de R$ 100 é de uma empresa maior que uma de R$ 5?|Não dá para saber só pelo preço|Sim, sempre|Não, é sempre menor|Precisa multiplicar pela quantidade.

# Dividendos e JCP
t|Parte do lucro|<b>Dividendo</b> é a fatia do lucro paga aos sócios, direto na conta da corretora.
t|JCP|<b>Juros sobre Capital Próprio</b> é outro jeito de pagar o sócio. A diferença para você: o JCP chega com <b>17,5% de IR</b> já descontado (regra de 2026).
x|JCP líquido|JCP de R$ 100: entram R$ 82,50.|Bruto=100=R$ 100;IR 17,5%=17.5=R$ 17,50;Líquido=82.5=R$ 82,50
q|Recebeu JCP de R$ 200. Quanto cai na conta?|R$ 165|R$ 200|R$ 170|200 − 17,5%.
t|Dividendo e imposto|Desde 2026, há retenção de 10% só quando <b>uma mesma empresa</b> paga mais de R$ 50 mil no mês à mesma pessoa. Abaixo disso, não há retenção.
q|Dividendo de R$ 300 de uma empresa tem retenção?|Não|Sim, 10%|Sim, 17,5%|Só acima de R$ 50 mil no mês da mesma empresa.
t|Data com|Só recebe quem tem a ação na <b>data com</b>. No dia seguinte (data ex), o preço costuma descontar o valor pago.
x|Não é dinheiro grátis|Ação a R$ 20 paga R$ 1. Na data ex, tende a abrir perto de <b>R$ 19</b>.|Antes=20=R$ 20;Depois=19=R$ 19
q|Comprar um dia antes só para pegar o dividendo…|Não garante lucro, o preço ajusta|É lucro certo|É proibido|O valor sai do preço.
q|Reinvestir os dividendos ajuda porque…|Aumenta o número de ações que rendem|Zera os impostos|Impede o preço de cair|São os juros compostos das ações.

# Como comprar na prática
t|Passo a passo|Abrir conta numa corretora, transferir o dinheiro, buscar o código, escolher quantidade e preço e <b>enviar a ordem</b>.
t|Perfil primeiro|A corretora faz um questionário (<b>suitability</b>) para saber quanto risco combina com você. Responda com sinceridade.
q|Para que serve o questionário de perfil?|Ver quanto risco combina com você|Aprovar crédito|Calcular seu imposto|Protege de produtos que não servem.
t|Ordem a mercado e limitada|<b>A mercado</b>: executa na hora, pelo preço que houver.<br><b>Limitada</b>: só executa no preço que você definir, ou melhor.
x|A ordem limitada|Ação a R$ 15,20. Você coloca compra limitada a R$ 15,00: só compra se cair até lá.|Preço atual=15.2=R$ 15,20;Seu limite=15=R$ 15,00
q|Quer pagar no máximo R$ 10. Qual ordem usar?|Limitada a R$ 10|A mercado|Nenhuma, não dá|A limitada respeita o seu teto.
t|Liquidez da ação|Ação muito negociada é fácil de vender. Ação pouco negociada pode obrigar você a aceitar um preço ruim.
q|O risco de uma ação com pouca negociação é…|Não achar comprador a bom preço|Pagar mais FGC|Vencer e sumir|É o risco de liquidez.
t|Custos|Muitas corretoras zeram a corretagem, mas há taxas pequenas da bolsa em cada operação. Confira a tabela da sua.
q|Antes de enviar a ordem, vale conferir…|Código, quantidade e preço|A cor do gráfico|O horário do almoço|Erro de digitação custa caro.

# O que é FII
t|Fundo imobiliário|O <b>FII</b> junta dinheiro de muita gente para investir em imóveis ou em papéis ligados a imóveis. Você compra <b>cotas</b> na bolsa.
x|Dona de um pedaço de galpão|Com o preço de poucas cotas você passa a receber parte do aluguel de prédios, galpões ou shoppings.
q|Comprando cota de FII, você tem…|Uma fração de um fundo imobiliário|Um imóvel inteiro no seu nome|Um empréstimo ao banco|Você é cotista.
t|Rendimento mensal|A maioria paga todo mês. Por lei, o fundo distribui pelo menos <b>95% do lucro</b> de caixa de cada semestre.
t|Isenção|Para pessoa física, o rendimento distribuído é <b>isento de IR</b> quando o fundo cumpre as regras (negociado em bolsa, com 100 cotistas ou mais, entre outras).
x|A renda|100 cotas pagando R$ 0,80 cada: <b>R$ 80 no mês</b>.|Cotas=100=100;Renda do mês=80=R$ 80
q|200 cotas pagando R$ 0,90 rendem no mês…|R$ 180|R$ 90|R$ 290|200 × 0,90.
t|Venda com lucro|Vender a cota mais cara paga <b>20% sobre o lucro</b>, sem isenção por valor.
q|O lucro na venda de cota de FII paga…|20%|Nada até R$ 20 mil|22,5%|A isenção de R$ 20 mil é só para ações.
q|O rendimento do FII é garantido?|Não, pode mudar todo mês|Sim, é fixo em contrato|Sim, pelo FGC|Depende de aluguel, vacância e juros.

# Tipos de FII
t|Tijolo|<b>FII de tijolo</b> é dono de imóveis de verdade: galpões, lajes, shoppings. Ganha com aluguel.
t|Papel|<b>FII de papel</b> investe em títulos do setor, como CRI. Ganha com juros.
q|Um fundo que compra CRI é de…|Papel|Tijolo|Ações|São títulos, não prédios.
t|FoF e híbridos|<b>FoF</b> compra cotas de outros FIIs. <b>Híbrido</b> mistura estratégias.
x|Vacância|Galpão com 10 espaços e 2 vazios: vacância de <b>20%</b>. Menos aluguel entrando.|Alugados=8=8;Vazios=2=2
q|Vacância alta significa…|Muito imóvel sem inquilino|Muito imposto|Muita liquidez|Imóvel vazio não paga aluguel.
t|O que olhar|Qualidade e localização dos imóveis, quantos inquilinos, prazo dos contratos, vacância e quem administra.
q|Um fundo com um único inquilino…|Concentra muito risco|É o mais seguro|Não paga rendimento|Se ele sair, a renda some.
t|Papel e inflação|Muitos CRI seguem IPCA ou CDI. Com inflação ou juros baixos, o rendimento desses fundos costuma diminuir.
q|Juros caindo muito, um FII de papel atrelado ao CDI tende a…|Pagar menos|Pagar mais|Não mudar|O papel acompanha o índice.

# P/VP e rendimento do FII
t|Valor patrimonial|É quanto valem os bens do fundo divididos pelas cotas. O <b>preço</b> é o que o mercado paga na bolsa.
t|P/VP|<b>Preço ÷ valor patrimonial</b>. Abaixo de 1: a cota está com desconto. Acima de 1: com ágio.
x|Fazendo a conta|Cota a R$ 90, patrimônio de R$ 100 por cota: P/VP = <b>0,90</b>.|Preço=90=R$ 90;Patrimônio=100=R$ 100
q|Cota a R$ 110 e valor patrimonial R$ 100. P/VP?|1,10|0,90|10|110 ÷ 100.
t|Desconto nem sempre é oferta|P/VP baixo pode ser chance, mas também sinal de problema: imóvel ruim, calote ou dívida.
q|P/VP muito abaixo de 1 pede…|Investigar o motivo|Comprar sem olhar|Vender na hora|O mercado pode estar vendo um risco.
t|Dividend yield|É o rendimento dividido pelo preço. Mostra quanto a cota paga em relação ao que custa.
x|O yield do mês|Cota a R$ 100 pagando R$ 0,80: <b>0,8% no mês</b>.|Preço=100=R$ 100;Rendimento=0.8=R$ 0,80
q|Cota de R$ 50 paga R$ 0,50. Yield mensal?|1%|0,5%|10%|0,50 ÷ 50.
q|Um yield altíssimo de repente pode ser…|Um pagamento que não vai se repetir|Garantia de renda para sempre|Prova de que não há risco|Venda de imóvel, por exemplo, infla um mês.

# O que é ETF
t|Uma cesta pronta|<b>ETF</b> é um fundo negociado na bolsa que copia um índice. Uma cota já dá várias empresas.
x|Uma compra, muitas empresas|Um ETF que segue o <b>Ibovespa</b> te dá um pouco de cada empresa do índice. Há ETFs do <b>S&P 500</b> (EUA) negociados na própria B3.
q|A principal vantagem do ETF é…|Diversificar com uma compra|Garantir o lucro|Ter FGC|Várias empresas numa cota.
t|Gestão passiva|Ele não tenta adivinhar a melhor ação: <b>segue o índice</b>. Por isso a taxa costuma ser baixa.
q|ETF de índice tenta…|Acompanhar o índice|Vencer o índice todo mês|Fugir do índice|É gestão passiva.
t|Taxa de administração|Vem descontada no preço, ao longo do ano. Compare antes de escolher entre dois ETFs do mesmo índice.
x|A taxa pesa|R$ 10.000 com taxa de 0,3% custam R$ 30 no ano; com 2%, R$ 200.|Taxa 0,3%=30=R$ 30;Taxa 2%=200=R$ 200
q|Entre dois ETFs iguais, tende a ser melhor o de…|Taxa menor e boa liquidez|Nome mais bonito|Cota mais cara|Custo e facilidade de venda decidem.
t|Imposto do ETF de ações|<b>15% sobre o lucro</b> na venda, sem a isenção de R$ 20 mil.
q|Vendeu ETF de ações com lucro, só R$ 3 mil no mês. Paga IR?|Sim, 15% do lucro|Não, está isento|Sim, 22,5% de tudo|ETF não tem a isenção das ações.

# Riscos da renda variável
t|Volatilidade|É o sobe e desce. Quanto maior, mais o valor balança no caminho.
t|A matemática da queda|Depois de cair, precisa subir mais para voltar.
x|Caiu 50%|R$ 100 caem 50% e viram R$ 50. Para voltar a R$ 100, precisa subir <b>100%</b>.|Antes=100=R$ 100;Depois da queda=50=R$ 50
q|Caiu 20%. Quanto precisa subir para voltar?|25%|20%|40%|80 × 1,25 = 100.
t|Risco da empresa|Uma empresa só pode ter fraude, dívida ou perder mercado. Diversificar reduz esse risco.
q|Diversificar ajuda principalmente contra…|Problema de uma empresa específica|Crise no mundo todo|Imposto|Crise geral atinge quase tudo junto.
t|Horizonte|Dinheiro que você vai usar logo não deve ficar em ações: a queda pode vir bem na hora.
q|Dinheiro da matrícula do mês que vem deve ir para…|Renda fixa com liquidez|Ações|FII|Prazo curto não combina com volatilidade.
t|Alavancagem|Operar com mais dinheiro do que se tem multiplica ganhos <b>e perdas</b>. Para quem está começando, fique longe.
q|Alavancagem…|Aumenta o ganho e a perda possíveis|Só aumenta o ganho|Elimina o risco|Dá para perder mais do que colocou.

# Desafio da sessão
t|Hora do desafio|10 perguntas sobre ações, FIIs e ETFs. 💪
q|Ação é…|Fração de uma empresa|Empréstimo ao governo|Seguro|Você é sócia.
q|Código terminado em 4 costuma ser|PN|ON|ETF|4 indica preferencial.
q|Quem tem a ação na data com…|Tem direito ao provento|Paga mais imposto|Não pode vender|Depois vem a data ex.
q|JCP de R$ 100 líquido (2026)|R$ 82,50|R$ 100|R$ 85|17,5% retidos.
q|Rendimento de FII para pessoa física, cumpridas as regras|É isento|Paga 15%|Paga 22,5%|A venda com lucro é que paga.
q|Venda de cota de FII com lucro paga|20%|15%|0%|Sem isenção.
q|P/VP de 0,8 indica|Preço abaixo do patrimônio|Preço acima do patrimônio|Fundo sem imóveis|80% do valor patrimonial.
q|ETF serve para|Comprar uma cesta de uma vez|Ter renda garantida|Fugir de impostos|Segue um índice.
q|Caiu 50%, precisa subir|100%|50%|75%|A base ficou menor.
q|Ordem que respeita o preço máximo|Limitada|A mercado|Automática|Você define o teto.
`);
