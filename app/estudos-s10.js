'use strict';
curso(10, `
# Retorno real de verdade
t|O que sobra|<b>Retorno real</b> é o ganho depois do imposto <b>e</b> da inflação.
t|A conta certa|Não é só subtrair: <b>(1 + retorno líquido) ÷ (1 + inflação) − 1</b>.
x|Passo a passo|12% bruto, IR de 15% = 10,2% líquido. Inflação de 5%: real de cerca de <b>4,95%</b>.|Bruto=12=12%;Líquido=10.2=10,2%;Real=4.95=4,95%
q|Líquido de 10% e inflação de 10%: retorno real?|0%|20%|10%|1,10 ÷ 1,10 = 1.
q|10% bruto com IR de 20% é quanto líquido?|8%|12%|9,8%|10 × 0,8.
t|Juro nominal engana|Juro alto com inflação alta pode render menos, de verdade, que juro baixo com inflação baixa.
x|Dois países|A: 12% de juros e 10% de inflação. B: 5% e 1%. B rende mais no real.|Real em A=1.8=cerca de 1,8%;Real em B=4=cerca de 4%
q|Onde o dinheiro cresce mais de verdade: juros 15% com inflação 14%, ou juros 6% com inflação 2%?|No segundo|No primeiro|Igual|Cerca de 0,9% contra 3,9%.
t|Planeje em valores de hoje|Metas longas devem considerar que o preço da coisa sobe.
x|O sonho daqui a 10 anos|Algo de R$ 10.000 com 5% de inflação ao ano custará cerca de R$ 16.300.|Hoje=10000=R$ 10.000;Em 10 anos=16289=R$ 16.289
q|Para metas longas, o ideal é…|Considerar a inflação|Ignorar os preços|Usar só o bruto|O alvo se mexe.

# Retorno total e CAGR
t|Retorno total|Valorização <b>mais</b> tudo o que o ativo pagou.
x|Somando|De 100 para 108, pagando 4: retorno total de <b>12%</b>.|Valorização=8=8%;Proventos=4=4%
q|Comprou a 50, vale 52 e pagou 3. Retorno total?|10%|4%|6%|5 sobre 50.
t|CAGR|A <b>taxa anual composta</b>: quanto teria rendido por ano, em média composta.
x|Dois anos|De 1.000 para 1.210 em 2 anos: CAGR de <b>10%</b>, não 10,5%.|Início=1000=1.000;Ano 1=1100=1.100;Ano 2=1210=1.210
q|De 100 para 144 em 2 anos: CAGR?|20%|22%|44%|1,2 × 1,2 = 1,44.
t|Média simples engana|+50% e depois −50% dá média zero, mas o dinheiro cai 25%.
x|A armadilha|100 → 150 → 75.|Início=100=100;Depois de +50%=150=150;Depois de −50%=75=75
q|+100% e depois −50%: resultado?|Volta ao início|+50%|+25%|100 → 200 → 100.
t|Compare no mesmo período|Retorno acumulado sem o prazo não diz nada.
q|"Rendeu 60%" é bom?|Depende em quanto tempo e contra o quê|Sempre ótimo|Sempre ruim|Falta contexto.

# Volatilidade medida
t|Desvio padrão|A volatilidade costuma ser medida pelo <b>desvio padrão</b> dos retornos: quanto eles se afastam da média.
x|Dois ativos|A: rende 9%, 10%, 11%. B: −10%, 10%, 30%. Mesma média, sustos bem diferentes.|Média de A=10=10%;Média de B=10=10%
q|Qual é mais volátil: retornos de 4, 5, 6 ou de −15, 5, 25?|O segundo|O primeiro|Iguais|Se espalha mais.
t|Anualizada|Normalmente mostrada ao ano. Ações costumam ter bem mais que renda fixa curta.
q|Qual costuma ter a menor volatilidade?|Tesouro Selic|Uma ação|Um ETF de ações|Quase não oscila.
t|Não é o único risco|Calote, falta de liquidez e fraude não aparecem no desvio até acontecerem.
q|Baixa volatilidade garante baixo risco?|Não|Sim|Só em FII|Há riscos escondidos.
t|Preço raro|Ativo pouco negociado parece calmo só porque quase não tem preço novo.
q|Um ativo sem negócios pode parecer estável porque…|O preço não é atualizado|Não tem risco|Tem FGC|A calma é aparente.
t|Use para dosar|Saber o quanto balança ajuda a escolher o peso de cada um.
q|Ativo mais volátil, em geral, pede…|Peso menor para quem tolera pouco|Peso total|Nenhum estudo|Ajuste da dose.

# Drawdown
t|Do topo ao fundo|<b>Drawdown</b> é a queda desde o maior valor até o ponto mais baixo seguinte.
x|Medindo|Topo de 200, fundo de 130: drawdown de <b>35%</b>.|Topo=200=200;Fundo=130=130
q|De 80 para 60: drawdown?|25%|20%|33%|20 sobre 80.
t|A recuperação|Para voltar ao topo, o ganho necessário é <b>queda ÷ (1 − queda)</b>.
x|Tabela|Cair 10% pede 11%. Cair 30% pede 43%. Cair 50% pede 100%.|Após −10%=11=+11%;Após −30%=43=+43%;Após −50%=100=+100%
q|Caiu 60%. Precisa subir…|150%|60%|40%|40 → 100 é +150%.
t|Tempo de recuperação|Importa tanto quanto a queda: pode levar anos.
q|Além da queda, vale olhar…|Quanto tempo levou para voltar|A cor da linha|O ticker|Paciência exigida.
t|Seu limite|Saber o pior drawdown histórico ajuda a ver se você aguentaria.
q|Histórico de queda de 50% significa que…|Pode acontecer de novo|Nunca mais cai|Vai cair 50% amanhã|É possibilidade.

# Índice de Sharpe
t|Retorno por risco|<b>Sharpe = (retorno − taxa livre de risco) ÷ volatilidade</b>.
t|Lendo|Quanto maior, mais prêmio por cada unidade de balanço.
x|Calculando|Retorno 16%, livre de risco 10%, volatilidade 12%: Sharpe <b>0,5</b>.|Prêmio=6=6;Volatilidade=12=12
q|Retorno 14%, livre de risco 10%, volatilidade 8%. Sharpe?|0,5|2|1,75|4 ÷ 8.
t|Comparando fundos|Mais retorno nem sempre é melhor se veio com muito mais risco.
x|Quem foi melhor|A: prêmio 8 com volatilidade 20 (0,4). B: prêmio 6 com volatilidade 10 (0,6). B foi mais eficiente.|Sharpe A=0.4=0,4;Sharpe B=0.6=0,6
q|Sharpe negativo quer dizer que…|Rendeu menos que o livre de risco|Não teve risco|Dobrou|Correu risco à toa.
t|Limites|Usa o passado e trata alta e queda como o mesmo "risco".
q|Um Sharpe alto no passado…|Não garante o futuro|Garante o futuro|Elimina perdas|É retrovisor.
q|A taxa livre de risco no Brasil costuma ser a…|Selic ou CDI|Variação da bolsa|Inflação dos EUA|Referência segura.

# Correlação a fundo
t|O efeito carteira|Juntando ativos que não andam juntos, o risco do conjunto pode ser <b>menor que a média</b> dos riscos.
x|Compensando|Ano 1: A +20, B 0. Ano 2: A 0, B +20. Metade em cada: +10 nos dois anos, sem solavanco.|Ano 1=10=+10%;Ano 2=10=+10%
q|Metade em cada: A +30 e B −10. Carteira?|+10%|+20%|+40%|(30 − 10) ÷ 2.
t|Almoço quase grátis|Por isso dizem que a diversificação é o único "almoço grátis" das finanças.
q|A diversificação pode…|Reduzir risco sem reduzir tanto o retorno|Garantir lucro|Acabar com impostos|Esse é o benefício.
t|Correlação muda|O que era 0,2 pode virar 0,8 numa crise.
q|Confiar numa correlação fixa é…|Arriscado|Seguro|Obrigatório|Ela varia.
t|Fontes diferentes|Procure motores diferentes de retorno: juros, inflação, lucros, moeda.
q|Qual combinação traz motores mais diferentes?|Tesouro IPCA+, ações e dólar|Três bancos|Dois ETFs do mesmo índice|Cada um reage a algo.
q|Dois ETFs que replicam o mesmo índice…|Quase não diversificam entre si|Diversificam muito|Têm correlação −1|São a mesma cesta.

# Fluxo de caixa descontado
t|Dinheiro no tempo|R$ 100 hoje valem mais que R$ 100 daqui a um ano.
x|Trazendo a valor presente|A 10% ao ano, R$ 110 daqui a um ano valem <b>R$ 100</b> hoje.|Futuro=110=R$ 110;Hoje=100=R$ 100
q|A 10% ao ano, R$ 121 daqui a 2 anos valem hoje|R$ 100|R$ 101|R$ 121|121 ÷ 1,21.
t|O método|Estimar o caixa que a empresa vai gerar e <b>descontar</b> cada ano por uma taxa.
t|A taxa de desconto|Reflete juros e risco. Quanto maior, menor o valor hoje.
q|Juros maiores, no fluxo descontado, fazem o valor presente…|Cair|Subir|Não mudar|Dividir por mais.
t|Valor terminal|Depois dos anos projetados, estima-se o "resto da vida" da empresa. Ele costuma ser grande parte do total.
x|Sensível|Mudar o crescimento em 1 ponto pode mudar muito o preço justo.
q|O ponto fraco do método é…|Depender muito das premissas|Não usar caixa|Ignorar o tempo|Lixo entra, lixo sai.
t|Use faixas|Faça cenário ruim, base e bom.
q|A melhor forma de apresentar o valor é…|Uma faixa com cenários|Um número exato e certo|Sem premissas|Há incerteza.

# Múltiplos com contexto
t|Atalhos|P/L, P/VP e <b>EV/EBITDA</b> são atalhos para comparar.
t|EV|<b>Valor da firma</b> = valor de mercado + dívida líquida. É o preço da empresa inteira.
x|Calculando|Mercado 800, dívida líquida 200, EBITDA 100: EV/EBITDA <b>10</b>.|Mercado=800=800;Dívida líquida=200=200;EV=1000=1.000
q|Mercado 500, dívida líquida 100, EBITDA 100. EV/EBITDA?|6|5|4|600 ÷ 100.
t|Por que incluir a dívida|Duas empresas com o mesmo preço em bolsa podem ter dívidas muito diferentes.
q|EV leva em conta…|A dívida líquida|Só o preço da ação|O FGC|Quem compra assume a dívida.
t|Contra o próprio passado|Veja se o múltiplo atual está acima ou abaixo da média histórica, e por quê.
t|Ciclo|Em empresas cíclicas, P/L baixo no pico do lucro engana.
q|Numa mineradora no auge do preço do minério, um P/L baixo pode…|Esconder que o lucro vai cair|Garantir barganha|Não significar nada nunca|Lucro de pico.
q|Múltiplo serve para…|Comparar e levantar perguntas|Dar o preço exato|Substituir a análise|É ponto de partida.

# Duration e marcação a mercado
t|Sensibilidade|<b>Duration</b> mede, em anos, quanto o preço de um título reage aos juros.
t|Regra prática|Variação do preço ≈ <b>duration × variação dos juros</b>, com sinal contrário.
x|Calculando|Duration 8 e juros sobem 1 ponto: preço cai cerca de <b>8%</b>.|Duration=8=8;Queda aproximada=8=8%
q|Duration 5 e juros caem 1 ponto. Preço…|Sobe cerca de 5%|Cai cerca de 5%|Não muda|Sinal contrário.
t|Prazo longo, mais emoção|Títulos longos têm duration maior.
q|Qual oscila mais com os juros?|IPCA+ de 2045|Tesouro Selic|IPCA+ que vence ano que vem|Maior duration.
t|Cupons encurtam|Pagar juros no caminho reduz a duration.
q|Entre iguais, o que paga juros semestrais tem duration…|Menor|Maior|Igual a zero|Parte volta antes.
t|Oportunidade e risco|Dá para ganhar vendendo quando os juros caem, mas também perder.
q|Comprar título longo esperando vender com lucro é…|Uma aposta nos juros|Renda garantida|Sem risco|Depende do mercado.

# A curva de juros
t|Taxa por prazo|A <b>curva</b> mostra quanto o mercado cobra para cada prazo.
t|Formas|<b>Inclinada para cima</b>: longo paga mais. <b>Invertida</b>: curto paga mais que longo.
x|Lendo|1 ano a 12% e 5 anos a 10%: o mercado espera juros <b>menores</b> à frente.|1 ano=12=12%;5 anos=10=10%
q|Curta pagando mais que a longa é curva…|Invertida|Normal|Plana|O contrário do usual.
t|Expectativa e prêmio|A taxa longa mistura o que se espera dos juros e um prêmio pela incerteza.
q|A taxa longa alta pode refletir…|Receio fiscal e de inflação|Certeza de queda|Ausência de risco|Quem empresta cobra.
t|Prefixado x Selic|O prefixado só vence a Selic se os juros ficarem, na média, abaixo da taxa que você travou.
x|A escolha|Travou 11%. Se a Selic média for 9%, ganhou. Se for 13%, perdeu a oportunidade.|Travado=11=11%;Cenário baixo=9=9%;Cenário alto=13=13%
q|Travou 12% e a Selic média foi 10%. O prefixado…|Foi melhor|Foi pior|Empatou|Recebeu acima.
q|Escolher prazo pela curva sem olhar seu objetivo é…|Um erro|O ideal|Obrigatório|O objetivo vem primeiro.

# Fatores de retorno
t|O que são|<b>Fatores</b> são características que, historicamente, explicaram parte dos retornos.
t|Os conhecidos|<b>Valor</b> (barato), <b>tamanho</b> (menores), <b>qualidade</b> (lucrativas), <b>momentum</b> (quem vinha subindo).
q|Comprar empresas baratas pelos fundamentos é o fator…|Valor|Momentum|Tamanho|Value.
q|Preferir quem vem subindo é o fator…|Momentum|Valor|Qualidade|Tendência.
x|Não funciona sempre|Um fator pode ficar vários anos perdendo para o mercado.
q|Um fator com bom histórico…|Pode passar anos ruim|Ganha todo mês|É garantido|Exige paciência.
t|Qualidade|ROE alto, pouca dívida e lucro estável.
q|ROE alto e dívida baixa são marcas do fator…|Qualidade|Tamanho|Momentum|Empresas sólidas.
t|Acesso|Alguns ETFs seguem índices por fator. Olhe custo e liquidez.
q|Antes de um ETF de fator, confira…|Taxa e liquidez|Só o nome|A logomarca|Custo importa.

# Gestão ativa e passiva
t|Duas filosofias|<b>Passiva</b> copia o índice. <b>Ativa</b> tenta superá-lo.
t|A aritmética|Somando todos, os investidores são o mercado. Depois de custos, a média dos ativos fica abaixo dele.
x|Depois da taxa|Mercado 10%. Ativo médio 10% bruto, menos 2% de taxa: <b>8%</b>.|Passivo=9.8=cerca de 9,8%;Ativo médio=8=8%
q|Por que a média da gestão ativa tende a perder após custos?|Paga mais taxas sobre o mesmo mercado|Não pode comprar ações|Paga mais FGC|É aritmética.
t|Pesquisas|Relatórios mostram que, em prazos longos, a maioria dos fundos ativos fica abaixo do índice.
q|Em prazos longos, a maioria dos fundos ativos…|Perde para o índice|Ganha com folga|Empata exato|Há exceções, difíceis de prever.
t|Núcleo e satélite|Base passiva e barata, com uma parte menor para escolhas próprias.
x|Exemplo|80% em índices, 20% em escolhas suas.|Núcleo=80=80%;Satélite=20=20%
q|Na estratégia núcleo e satélite, o núcleo costuma ser…|Passivo e barato|Day trade|Uma ação só|A base estável.
q|Escolher ação por conta própria exige…|Tempo, estudo e humildade|Só sorte|Um print|E uma régua.

# Rebalanceamento avançado
t|Por calendário ou por faixa|<b>Calendário</b>: em datas fixas. <b>Faixa</b>: quando sai do limite.
t|Faixa relativa|Em vez de "5 pontos", usar uma fração do alvo, como 25% dele.
x|Relativa|Alvo 8% com folga de 25%: ajusta abaixo de 6% ou acima de 10%.|Mínimo=6=6%;Alvo=8=8%;Máximo=10=10%
q|Alvo 20% com folga relativa de 25%: limites?|15% e 25%|19% e 21%|0% e 45%|25% de 20 é 5.
t|Imposto e custo|Antes de vender, veja o imposto e tente resolver com aportes.
q|O primeiro recurso para rebalancear é…|Direcionar aportes|Vender tudo|Alavancar|Evita custo.
t|Isenção útil|Em ações, vendas até R$ 20 mil no mês ajudam a ajustar sem IR.
q|Vender R$ 12 mil em ações com lucro no mês, operação comum, gera IR?|Não|Sim, 15%|Sim, 20%|Dentro da isenção.
t|Contra o instinto|Rebalancear é comprar o que caiu. Por isso precisa de regra.
q|Por que ter regra escrita para rebalancear?|Porque dá vontade de fazer o contrário|Porque a lei exige|Para pagar mais|Disciplina.

# Proteção e derivativos
t|Seguro tem preço|<b>Hedge</b> é reduzir um risco, e costuma custar algo.
t|Opções|Dão o <b>direito</b> de comprar ou vender a um preço até uma data.
x|Seguro de carteira|Uma opção de venda (put) funciona como um seguro: paga-se o prêmio para limitar a queda.|Prêmio pago=3=3;Proteção a partir de=90=90
q|Uma put dá o direito de…|Vender a um preço combinado|Comprar imóvel|Receber dividendo|Protege da queda.
q|Uma call dá o direito de…|Comprar a um preço combinado|Vender|Isenção|É a opção de compra.
t|Risco enorme|Quem <b>vende</b> opções sem cobertura pode perder muito mais do que recebeu.
q|Vender opção descoberta pode…|Gerar perda muito grande|Só dar lucro|Não ter risco|Obrigação pesada.
t|Contrato futuro|Acordo de preço para uma data, com ajustes diários e alavancagem.
q|Futuros são…|Alavancados e arriscados|Renda fixa|Cobertos pelo FGC|Exigem margem.
q|Para a maioria, a proteção mais simples é…|Alocação e reserva adequadas|Opções complexas|Alavancagem|Menos é mais.

# Alavancagem
t|Dinheiro dos outros|Operar com mais do que você tem.
x|Os dois lados|Com R$ 100 seus e R$ 100 emprestados: ativo cai 30%, você perde <b>60%</b> do seu.|Queda do ativo=30=−30%;Sua perda=60=−60%
q|Alavancada 2 vezes, ativo cai 20%. Você perde…|40%|20%|10%|2 × 20.
t|Zerada|Se a perda encosta no seu capital, a corretora encerra a posição, no pior momento.
q|Alavancada 4 vezes, uma queda de quanto zera seu capital?|25%|40%|4%|4 × 25 = 100.
t|Custo|O empréstimo cobra juros mesmo quando nada acontece.
q|Além do risco, a alavancagem tem…|Custo de juros|Isenção|FGC em dobro|Dinheiro emprestado custa.
t|Disfarçada|Alguns ETFs e produtos já vêm alavancados. Leia antes.
q|Um produto "3x" significa que…|Os movimentos diários são ampliados|Rende o triplo garantido|Tem risco menor|Amplia os dois lados.
q|Para construir patrimônio com calma, alavancagem…|Não é necessária|É obrigatória|É sempre boa|Aporte e tempo bastam.

# Independência financeira
t|A ideia|Quando a renda dos investimentos cobre seu custo de vida, trabalhar vira escolha.
t|Regra dos 4%|Um estudo americano sugere retirar cerca de 4% ao ano. Dá um alvo de <b>25 vezes o gasto anual</b>. É referência, não garantia.
x|Fazendo a conta|Gasto de R$ 2.000 por mês = R$ 24.000 ao ano. Alvo: <b>R$ 600.000</b>.|Gasto anual=24=R$ 24 mil;Alvo=600=R$ 600 mil
q|Gasto anual de R$ 36.000: alvo pela regra|R$ 900.000|R$ 144.000|R$ 360.000|25 × 36.000.
t|Gastar menos acelera|Cortar gasto reduz o alvo e aumenta o aporte.
q|Reduzir R$ 100 de gasto mensal reduz o alvo em…|R$ 30.000|R$ 2.500|R$ 1.200|100 × 12 × 25.
t|Ressalvas|O estudo usou o mercado dos EUA e prazo de 30 anos. No Brasil, juros, inflação e impostos diferem.
q|A regra dos 4% deve ser vista como…|Uma referência a ajustar|Uma lei|Uma garantia|Use margem.
t|Ordem dos retornos|Quedas logo no começo das retiradas machucam mais.
q|Para se proteger disso, ajuda…|Ter alguns anos em ativos seguros|Retirar mais|Alavancar|Não vender na baixa.

# Proteger o patrimônio
t|Seguros|Seguro de vida e de renda protegem o plano de quem depende de você.
t|Sucessão|Na herança há o <b>ITCMD</b>, imposto estadual, além de custos de inventário.
q|O imposto estadual sobre herança e doação é o…|ITCMD|IOF|IPVA|Varia por estado.
x|VGBL e beneficiários|Previdência permite indicar beneficiários e costuma agilizar o acesso.
q|Uma ferramenta que permite indicar quem recebe é…|Previdência|Day trade|ETF|Com beneficiários.
t|Segurança digital|Senha forte, segundo fator e desconfiança de ligações pedindo código.
q|Ligam "do banco" pedindo seu código. Você…|Desliga e procura o canal oficial|Informa rápido|Manda por mensagem|É golpe comum.
t|Documentos|Deixe alguém de confiança saber onde estão seus investimentos.
q|Organizar uma lista de onde está o dinheiro ajuda…|Sua família numa emergência|A pagar mais imposto|A bolsa a subir|Evita perdas.
q|Antes de estruturas complexas, o melhor é…|Orientação profissional|Copiar da internet|Improvisar|Cada caso é um.

# Sua política de investimento
t|O documento mestre|Junta tudo: objetivos, riscos, alocação, critérios e revisão. Grandes investidores têm o seu.
t|Critérios de compra|O que precisa ser verdade para você comprar algo?
x|Exemplo|"Empresa: lucro em 5 anos, dívida até 3x, preço com margem de 20%."|Anos de lucro=5=5;Dívida máxima=3=3×;Margem=20=20%
q|Um critério de compra deve ser…|Claro e definido antes|Inventado depois|Segredo do fórum|Evita desculpa.
t|Critérios de venda|A tese quebrou, o objetivo chegou ou o peso passou do limite.
q|Bom motivo para vender é…|A tese deixou de valer|Caiu hoje|Alguém comentou|Razão, não susto.
t|Régua|Escolha com o que vai comparar sua carteira: CDI, IPCA mais uma taxa, índices.
q|Uma régua justa para carteira mista é…|Uma combinação de índices|Só o dólar|O print de um amigo|Parecida com a carteira.
t|Você é a investidora|Agora você sabe fazer perguntas, ler números e controlar impulsos. Continue estudando.
q|O que mais separa um grande investidor?|Disciplina por muitos anos|Acertar sempre|Operar muito|Tempo e método.

# Desafio final
t|O altar 🏛️|Última prova: 10 perguntas do curso inteiro. Você chegou até aqui.
q|Juros 10% líquidos e inflação 5%: real aproximado|4,8%|15%|2%|1,10 ÷ 1,05.
q|De 100 para 121 em 2 anos: CAGR|10%|21%|10,5%|1,1 × 1,1.
q|Cair 50% exige subir|100%|50%|75%|Base menor.
q|Sharpe mede|Retorno por unidade de risco|Imposto|Liquidez|Prêmio ÷ volatilidade.
q|Duration alta significa|Mais sensível aos juros|Menos risco|Vence amanhã|Preço balança mais.
q|Reserva de emergência pede|Segurança e liquidez|Alavancagem|Opções|A base.
q|FGC cobre Tesouro Direto?|Não, o garantidor é o governo|Sim|Só IPCA+|Garantia federal.
q|Lucro comum em ações acima da isenção paga|15%|20%|22,5%|Renda variável.
q|Ganho alto, garantido e rápido|É golpe|É ETF|É Tesouro|Sempre.
q|Gasto anual de R$ 40.000, regra dos 4%|R$ 1.000.000|R$ 160.000|R$ 400.000|25 vezes.
`);
