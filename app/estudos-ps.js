'use strict';
/* Curso de Primeiros Socorros · textos das aulas
   Mesmo formato dos cartões do outro curso:  t = explicação   x = exemplo   q = pergunta (a 1ª resposta é a certa)
   As sessões são numeradas a partir de 101, pra o progresso não se misturar com o de Investimentos.
   Fontes: diretrizes 2025 da American Heart Association (RCP e engasgo), diretrizes de primeiros socorros
   AHA/Cruz Vermelha 2024, Ministério da Saúde/SAMU 192, Corpo de Bombeiros, Sobrasa e Disque-Intoxicação (Anvisa). */

const PS_SESSOES = [
  { n: 'Antes de tudo', aulas: [] }, { n: 'Coração e respiração', aulas: [] }, { n: 'Engasgo', aulas: [] },
  { n: 'Ferimentos e queimaduras', aulas: [] }, { n: 'Mal súbito', aulas: [] }, { n: 'Acidentes', aulas: [] },
  { n: 'Intensivão', aulas: [] }, { n: 'Voltando pra casa', aulas: [] } // 108 é o final da história, não tem aula
];

function socorro(s, texto) {
  const nomes = [];
  for (const linha of texto.split('\n')) {
    if (!linha.trim()) continue;
    if (linha[0] === '#') { nomes.push(linha.slice(1).trim()); CURSO_AULAS[s + '.' + nomes.length] = []; continue; }
    CURSO_AULAS[s + '.' + nomes.length].push(linha.split('|'));
  }
  PS_SESSOES[s - 101].aulas = nomes;
}

socorro(101, `
# Sua segurança primeiro
t|Quem socorre não pode virar vítima|Antes de chegar perto, olhe em volta: <b>carros, fio solto, fogo, fumaça, gás, água, desabamento ou agressor</b>.<br><br>Se o local não estiver seguro, peça ajuda e espere de longe.|anim=seguro
t|Proteja-se|Evite tocar em sangue e outros líquidos do corpo. Use luva ou uma sacola plástica limpa, e lave as mãos depois.
q|Você vê uma pessoa caída perto de um fio elétrico solto. O que faz primeiro?|Fica longe e liga para o 193|Corre e puxa a pessoa pelo braço|Joga água para acordar|Se você encostar, vira a segunda vítima. Primeiro a energia precisa ser desligada.
# Ligar para o socorro
t|Três números para decorar|<b>192</b>: SAMU (mal súbito, infarto, AVC, desmaio, acidentes).<br><b>193</b>: Bombeiros (fogo, resgate, afogamento, pessoa presa).<br><b>190</b>: Polícia Militar.<br><br>A ligação é de graça.
t|O que falar na ligação|<b>Onde</b> é (endereço e um ponto de referência), <b>o que</b> aconteceu, <b>quantas</b> pessoas estão feridas e se a pessoa <b>responde</b> e <b>respira</b>.|anim=ligar
t|Não desligue|Coloque no viva-voz e siga o que o atendente disser. Ele ensina o que fazer enquanto a ambulância não chega.
q|Numa parada cardíaca em casa, qual número chama ambulância?|192 (SAMU)|190|180|O SAMU atende pelo 192. Os Bombeiros (193) também socorrem.
q|Depois de passar o endereço, você deve…|Continuar na linha e seguir as orientações|Desligar e esperar na rua|Ligar para outra pessoa|O atendente pode precisar de mais informações e guiar os primeiros socorros.
# Avaliar a pessoa
t|Ela responde?|Toque firme nos ombros e chame alto: <b>"Você está me ouvindo?"</b>|anim=responde
t|Ela respira?|Olhe o peito por até <b>10 segundos</b>. Respiração estranha, como <b>roncos ou suspiros soltos</b>, não é respiração normal.|anim=respira
x|O que fazer com cada resposta|Não responde e não respira direito: ligue 192 e comece as compressões.<br>Não responde, mas respira normal: deite de lado e vigie.<br>Responde: pergunte o que houve e fique junto.
q|A pessoa não responde e só dá suspiros soltos. Isso quer dizer…|Pode ser parada cardíaca: ligar e começar compressões|Ela está dormindo pesado|É só esperar ela acordar|Suspiros soltos (respiração agônica) são sinal de parada. Não espere.
# Posição de recuperação
t|Deitar de lado|Para quem está <b>desacordado ou muito sonolento, mas respirando normal</b>. Assim não engasga com saliva ou vômito.<br><br>1. Braço de perto em ângulo reto.<br>2. Costas da mão de longe na bochecha.<br>3. Dobre o joelho de longe.<br>4. Puxe pelo joelho e role pra você.|anim=lado
t|Quando NÃO virar|Se houve <b>queda, batida ou acidente</b> e pode ter machucado o pescoço, as costas ou o quadril, <b>não mexa</b>: deixe como está e chame o socorro.
q|Para que serve deitar a pessoa de lado?|Para ela não se engasgar|Para ela acordar mais rápido|Para baixar a febre|De lado, o vômito e a saliva saem da boca em vez de ir para o pulmão.
`);

socorro(102, `
# Reconhecer a parada
t|O coração parou de bombear|A pessoa <b>cai, não responde</b> e <b>não respira</b> (ou só dá suspiros). Cada minuto sem compressão diminui muito a chance de viver.|anim=parada
t|A ordem certa|1. O local está seguro?<br>2. Chame a pessoa e veja se respira.<br>3. Ligue <b>192</b> no viva-voz e peça um <b>desfibrilador (DEA)</b>.<br>4. Comece as compressões.
q|O que aumenta muito a chance de sobreviver?|Começar as compressões logo|Dar água com açúcar|Esperar a ambulância sem mexer|Receber RCP rápido pode dobrar ou triplicar a chance de viver.
# RCP no adulto
t|Onde pôr as mãos|Pessoa de costas em chão firme. Uma mão sobre a outra no <b>meio do peito</b>, na metade de baixo do osso. Braços esticados.|anim=rcp
t|Força e ritmo|Afunde de <b>5 a 6 cm</b>, de <b>100 a 120 vezes por minuto</b> (ritmo de "Stayin' Alive"). Deixe o peito voltar todo entre uma e outra.
t|Treine o ritmo|Aperte o botão no compasso das compressões: <b>100 a 120 por minuto</b>. É mais rápido do que parece.|anim=treino
t|E o boca a boca?|Se você <b>não fez curso</b> ou não quer soprar: faça <b>só compressões</b>, sem parar. Se sabe: <b>30 compressões e 2 sopros</b>.|anim=sopro
t|Quando parar|Só quando o socorro assumir, o DEA mandar, a pessoa voltar a respirar, o local ficar perigoso ou você não aguentar mais. Com duas pessoas, <b>troquem a cada 2 minutos</b>.
q|Qual é o ritmo das compressões?|100 a 120 por minuto|40 a 60 por minuto|Uma a cada 5 segundos|Mais lento não leva sangue ao cérebro; rápido demais fica raso.
q|Você nunca fez curso. O que fazer numa parada de adulto?|Compressões contínuas no meio do peito|Nada, pode machucar|Só boca a boca|Só compressões já salva. O pior é não fazer nada.
# O desfibrilador (DEA)
t|O aparelho que dá o choque|O <b>DEA</b> fica em shoppings, estações, academias e outros lugares cheios. <b>Ele fala o que fazer</b>.
t|Como usar|1. Ligue.<br>2. Cole as pás no peito seco, como mostra o desenho.<br>3. Ninguém encosta enquanto ele analisa ou dá o choque.<br>4. Volte logo às compressões quando ele mandar.|anim=dea
q|Na hora do choque, o que todos devem fazer?|Não encostar na pessoa|Segurar os braços dela|Continuar apertando o peito|Quem encosta pode levar o choque e atrapalhar o aparelho.
# RCP em criança e bebê
t|O ar é muito importante|Em criança, a parada costuma começar pela <b>falta de ar</b>. Se souber, faça <b>30 compressões e 2 sopros</b>. Se não souber, faça as compressões.
t|Criança (1 ano até a puberdade)|Uma ou duas mãos no meio do peito, afundando <b>cerca de 5 cm</b> (um terço do peito), no mesmo ritmo de 100 a 120.|anim=crianca
t|Bebê (menos de 1 ano)|Use a <b>base de uma mão</b> ou os <b>dois polegares</b> com as mãos abraçando o peito. Afunde <b>cerca de 4 cm</b>. Nos sopros, cubra boca e nariz e sopre de leve.|anim=bebercp
q|No bebê, a força das compressões afunda cerca de…|4 cm|1 cm|8 cm|Cerca de um terço da altura do peito.
`);

socorro(103, `
# Engasgo leve ou grave
t|Tossindo forte|Se a pessoa <b>tosse, fala ou chora</b>, o ar está passando. <b>Incentive a tossir</b> e não bata nem aperte. Fique de olho.
t|Grave|<b>Não consegue falar, tossir nem respirar</b>, leva as mãos ao pescoço, fica roxa. Aí é agir na hora e pedir para alguém ligar 192 ou 193.|anim=sinal
q|A pessoa engasgou mas está tossindo forte. O que fazer?|Incentivar a tossir e vigiar|Fazer a manobra na barriga|Dar água e pão para empurrar|A tosse é o jeito mais eficaz de desengasgar. Comida ou água podem piorar.
# Adulto e criança
t|Mudou em 2025|Agora a orientação é <b>alternar: 5 tapas nas costas e 5 apertos na barriga</b>, até sair o objeto ou a pessoa desmaiar.
t|Os 5 tapas|Fique ao lado, incline a pessoa para a frente e bata com a <b>base da mão</b> entre as omoplatas.|anim=tapas
t|Os 5 apertos|Por trás, punho fechado <b>logo acima do umbigo</b>, a outra mão por cima. Puxe <b>para dentro e para cima</b>. Na criança, ajoelhe para ficar na altura dela.|anim=barriga
q|Qual a sequência para um adulto engasgado que não respira?|5 tapas nas costas, depois 5 apertos na barriga|Só tapas na cabeça|Deitar e dar água|Comece pelos tapas e vá alternando até resolver.
# Bebê
t|Nunca aperte a barriga de bebê|Pode machucar os órgãos. Também <b>não coloque o dedo na boca às cegas</b>.
t|5 tapas|Bebê de <b>bruços no seu antebraço</b>, cabeça mais baixa que o corpo, segurando o queixo. 5 tapas entre as omoplatas com a base da mão.|anim=bebetapas
t|5 compressões no peito|Vire de <b>barriga para cima</b> e aperte 5 vezes o <b>meio do peito</b> com a base de uma mão. Alterne até sair ou o bebê ficar mole.|anim=bebepeito
q|No bebê engasgado, o que substitui o aperto na barriga?|Compressões no peito|Sacudir o bebê|Virar de cabeça para baixo pelos pés|Tapas nas costas e compressões no peito, alternando.
# Quando complica
t|A pessoa desmaiou|Deite no chão, ligue <b>192</b> e <b>comece a RCP</b>. Ao abrir a boca, só tire o objeto se <b>enxergar</b> ele.
t|Grávida ou muito obesa|No lugar da barriga, faça os apertos <b>no meio do peito</b>.|anim=gravida
t|Sozinho e engasgado|Ligue 192 ou 193 e deixe a linha aberta. Force a barriga, logo acima do umbigo, contra o <b>encosto de uma cadeira</b> ou com o próprio punho.|anim=cadeira
q|A pessoa engasgada perdeu os sentidos. E agora?|Deitar, ligar 192 e começar a RCP|Continuar a manobra em pé|Esperar ela acordar|As compressões ajudam a expulsar o objeto e mantêm o sangue circulando.
`);

socorro(104, `
# Sangramento forte
t|Aperte em cima|Com um pano limpo, faça <b>pressão firme e sem parar</b> em cima do ferimento. Ligue 192 ou 193.|anim=sangue
t|Não fique olhando|Se o pano encharcar, coloque outro <b>por cima</b>, sem tirar o primeiro. Não passe pó de café, pasta ou remédio.
q|O pano encharcou de sangue. O que fazer?|Colocar outro por cima e seguir apertando|Tirar tudo e lavar|Soltar para ver se parou|Tirar o pano arranca o coágulo que está se formando.
# Torniquete e objeto encravado
t|Torniquete é o último recurso|Só em <b>braço ou perna</b>, com sangramento que ameaça a vida e não para com pressão. Coloque <b>5 a 7 cm acima</b> do ferimento (não em cima de junta), aperte até parar, <b>anote a hora</b> e não afrouxe.|anim=torniquete
t|Faca, ferro ou vidro cravado|<b>Não retire.</b> Apoie o objeto para não mexer, pressione em volta e chame o socorro.|anim=encravado
q|Há um ferro cravado na perna. O certo é…|Não tirar e imobilizar em volta|Puxar rápido|Empurrar para estancar|O objeto pode estar segurando o sangramento.
# Queimaduras
t|Água corrente fria|Deixe em <b>água corrente por 10 a 20 minutos</b>. Não use gelo. Tire anel, relógio e roupa solta antes de inchar.|anim=agua
t|O que não passar|<b>Pasta de dente, manteiga, óleo, pó de café, clara de ovo</b>. Não estoure bolhas e não puxe roupa grudada.
t|Quando ir ao hospital|Maior que a palma da mão; no rosto, mãos, pés, genitais ou juntas; funda (branca ou preta); por <b>eletricidade ou produto químico</b>; em criança pequena ou idoso.
q|Queimou a mão na panela. Primeiro passo?|Água corrente fria por vários minutos|Passar pasta de dente|Colocar gelo direto|A água tira o calor e limita o dano. Gelo machuca mais a pele.
# Quedas, fraturas e cabeça
t|Não coloque no lugar|Deixe o membro <b>como está</b>, apoie e imobilize sem forçar. Gelo <b>enrolado em pano</b> ajuda na dor e no inchaço.|anim=fratura
t|Pescoço e coluna|Depois de queda alta ou batida forte, ou com dor no pescoço ou formigamento: <b>não mexa</b> e chame o socorro.|anim=coluna
t|Pancada na cabeça|Ligue 192 se houver <b>desmaio, vômito, confusão, sono fora do normal</b>, dor que piora ou convulsão.
q|A pessoa caiu e sente formigamento nas pernas. Você deve…|Não mexer e chamar o socorro|Ajudar a levantar e andar|Massagear as costas|Pode ser lesão na coluna. Mexer pode piorar muito.
# Sangramento no nariz
t|Cabeça para a frente|Sente a pessoa, incline <b>um pouco para a frente</b> e aperte a <b>parte mole do nariz</b> por 10 a 15 minutos.|anim=nariz
t|Quando procurar ajuda|Se não parar em 15 minutos, se vier depois de pancada na cabeça ou se for muito sangue.
q|No nariz sangrando, a cabeça fica…|Um pouco para a frente|Para trás|Deitada sem apoio|Para trás, o sangue desce pela garganta e pode engasgar.
`);

socorro(105, `
# Infarto
t|Sinais|<b>Dor ou aperto no peito</b> que pode ir para braço, pescoço, queixo ou costas; suor frio, falta de ar, enjoo. Em mulheres, idosos e diabéticos pode vir mais discreto.|anim=infarto
t|O que fazer|Ligue <b>192</b> na hora. Deixe a pessoa <b>sentada e calma</b>, sem andar nem dirigir. Não dê remédio por conta própria: pergunte ao atendente, porque tem gente que não pode tomar.
q|Alguém está com aperto no peito e suor frio. Você…|Liga 192 e deixa a pessoa em repouso|Manda caminhar para passar|Espera até amanhã|No infarto, cada minuto poupa músculo do coração.
# AVC
t|Lembre de SAMU|<b>S</b>orria: a boca entorta?<br><b>A</b>brace: um braço cai?<br><b>M</b>ensagem ou música: a fala enrola?<br><b>U</b>rgente: ligue <b>192</b>.|anim=avc
t|Anote a hora|Guarde <b>a hora em que começou</b>: ela decide o tratamento. Não dê comida, água nem remédio. Ligue mesmo que o sinal passe.
q|A fala enrolou de repente e um braço caiu, mas melhorou em 5 minutos. E agora?|Ligar 192 mesmo assim|Esperar acontecer de novo|Dar um remédio e deitar|Sinais que passam podem ser aviso de um AVC maior.
# Desmaio
t|Sentiu que vai desmaiar|Sente ou deite logo, num lugar seguro. Cruzar e apertar as pernas ajuda.
t|Já desmaiou|Deite de costas, veja se respira e, se não houve queda forte, <b>levante um pouco as pernas</b>. Afrouxe a roupa. Não jogue água nem faça cheirar álcool.|anim=desmaio
t|Quando ligar 192|Se não melhorar em 1 ou 2 minutos, se houver dor no peito, se se machucou ou se não respira normal.
q|Quando dar água a quem desmaiou?|Só quando estiver bem acordado|Enquanto está desacordado|Jogando no rosto|Desacordado pode engasgar.
# Convulsão
t|Proteja, não segure|Afaste objetos, apoie a cabeça e <b>marque o tempo</b>. <b>Não coloque nada na boca</b> (a língua não "enrola" para dentro) e não segure os movimentos.|anim=convulsao
t|Depois que parar|Vire de lado e fique junto até ela voltar ao normal.
t|Ligue 192 se|Durar <b>mais de 5 minutos</b>, for a primeira vez, repetir, houver machucado, dificuldade para respirar, for dentro d'água ou em grávida.
q|O que colocar na boca de quem está convulsionando?|Nada|Uma colher|Um pano|Objetos quebram dentes e podem sufocar.
# Açúcar baixo (diabetes)
t|Sinais|Tremor, suor, fraqueza, confusão, comportamento estranho, numa pessoa com diabetes.
t|O que fazer|Se está <b>acordada e consegue engolir</b>, dê açúcar ou suco. Se não melhorar em 10 minutos, não conseguir engolir ou convulsionar, ligue <b>192</b>.|anim=acucar
q|A pessoa com diabetes está desacordada. Você…|Não põe nada na boca e liga 192|Coloca açúcar na boca|Dá suco deitada|Quem não está acordado pode engasgar.
# Calor demais e alergia grave
t|Insolação|Pele quente, confusão, tontura ou desmaio no calor. É emergência: ligue <b>192</b>, leve para a sombra e <b>resfrie o corpo com muita água</b> na hora.|anim=calor
t|Alergia grave|Rosto ou garganta inchando, falta de ar, chiado, desmaio. Ligue <b>192</b>. Se a pessoa tem <b>caneta de adrenalina</b>, ajude a usar imediatamente.|anim=adrenalina
q|Depois de comer camarão, a garganta incha e falta ar. Isso é…|Emergência: ligar 192 na hora|Coisa de esperar passar|Só dar água|A garganta pode fechar em minutos.
`);

socorro(106, `
# Choque elétrico
t|Desligue antes de tocar|Desligue o <b>disjuntor</b> ou tire da tomada. Se não der, afaste o fio só em instalação de casa, com algo <b>seco que não conduz</b> (cabo de vassoura de madeira).|anim=choque
t|Fio de rua|Fio de poste é alta tensão: <b>não chegue perto</b>. Ligue 193 e a companhia de energia.
t|Depois|Veja se respira; se não, RCP. Todo choque forte precisa de médico, mesmo sem marca grande.
q|Primeira atitude num choque em casa?|Desligar a energia|Puxar a pessoa pela mão|Jogar água|Com a energia ligada, a corrente passa para você.
# Afogamento
t|Não entre na água|Sem treinamento, você pode afundar junto. <b>Jogue algo que boie</b> (garrafa vazia, boia, prancha) e ligue <b>193</b>.|anim=boia
t|Fora da água|Se não respira, o <b>ar faz muita diferença</b>: se souber, faça 30 compressões e 2 sopros. Se não, faça compressões.
t|Vá ao médico|Quem se afogou e tem tosse, falta de ar, espuma na boca ou sono precisa de avaliação, mesmo que pareça bem.
q|Você não sabe salvamento e vê alguém se afogando. O melhor é…|Jogar algo que boie e ligar 193|Pular atrás|Esperar a pessoa sair|Muitas vítimas são pessoas que entraram para ajudar.
# Intoxicação e envenenamento
t|Não provoque vômito|Também não dê leite. Guarde a <b>embalagem</b> do que foi ingerido.|anim=veneno
t|Para quem ligar|<b>Disque-Intoxicação: 0800 722 6001</b>, 24 horas. Se a pessoa estiver mal ou a ligação não completar (não atende em todos os estados), ligue <b>192</b>.
t|Na pele ou nos olhos|Lave com <b>muita água corrente</b> por vários minutos e tire a roupa contaminada.|anim=olho
q|A criança engoliu produto de limpeza. O certo é…|Não fazer vomitar e ligar para o 0800 722 6001 ou 192|Dar leite|Fazer vomitar com o dedo|O vômito queima a garganta de novo e pode ir para o pulmão.
# Cobra, escorpião e mordida
t|Picada|Lave com <b>água e sabão</b>, mantenha a pessoa calma e parada, tire anéis e vá <b>logo ao hospital</b>. Se der para fotografar o animal sem risco, ajuda.|anim=picada
t|O que NÃO fazer|<b>Não faça torniquete, não corte, não chupe</b> e não ponha gelo ou receitas caseiras.
t|Mordida de cachorro ou gato|Lave bem com água e sabão e procure um posto de saúde para ver a vacina contra raiva e tétano.
q|Picada de cobra: o que fazer?|Lavar, manter parado e ir ao hospital|Fazer torniquete|Cortar e chupar o veneno|Só o soro trata o veneno. Torniquete e cortes pioram.
# Acidente de trânsito
t|Primeiro sinalize|Pare em lugar seguro, ligue o pisca-alerta e sinalize para ninguém bater de novo. Ligue <b>192</b> ou <b>193</b>.|anim=transito
t|Não arranque a vítima|Só mova se houver <b>perigo imediato</b> (fogo, outro carro). <b>Não tire o capacete</b> do motociclista, a não ser que ele não consiga respirar.|anim=capacete
q|Motociclista caído, consciente e de capacete. Você…|Deixa o capacete e pede para não se mexer|Tira o capacete para ele respirar melhor|Senta ele na calçada|Tirar o capacete pode machucar o pescoço.
`);

// o intensivão da sala de cirurgia: 1 ou 2 perguntas novas sobre cada aula, na ordem do curso
socorro(107, `
# Intensivão
t|Hora da cirurgia|Chegou na maca! Agora é o <b>intensivão</b>: perguntas sobre tudo que você viu, do começo ao fim.<br><br>Errou? A pergunta vai pra Revisão e você tenta de novo.
q|Você chega num acidente e sente cheiro forte de gás. O que faz?|Se afasta e liga para o 193|Acende a luz para enxergar melhor|Entra correndo para puxar a pessoa|Local inseguro: peça ajuda e espere de longe. Uma faísca pode causar explosão.
q|Um carro pegando fogo com gente presa. Qual número?|193 (Bombeiros)|190 (Polícia)|0800 722 6001|Fogo, resgate e pessoa presa são com os Bombeiros.
q|Por quanto tempo, no máximo, olhar se a pessoa respira?|Até 10 segundos|1 minuto|5 minutos|Mais que isso atrasa o socorro de quem precisa de compressão.
q|Caiu de uma escada alta, está desacordado e respirando normal. Você…|Não mexe, chama o socorro e vigia a respiração|Vira de lado como sempre|Senta a pessoa encostada na parede|Depois de queda forte pode haver lesão na coluna.
q|Qual é a ordem certa numa parada?|Ver se o local é seguro, chamar a pessoa, ligar 192 e comprimir|Comprimir e só depois ver se o local é seguro|Dar água, esperar e então ligar|Primeiro a sua segurança; depois avaliar, pedir socorro e começar.
q|Quanto o peito do adulto deve afundar?|De 5 a 6 cm|De 1 a 2 cm|10 cm|Raso não leva sangue; fundo demais machuca.
q|Você está cansando e chegou alguém que sabe RCP. O certo é…|Revezar a cada 2 minutos, quase sem parar|Seguir sozinho até não aguentar|Parar e esperar a ambulância|A força cai depois de uns minutos; a troca mantém a compressão boa.
q|O DEA chegou. Primeira coisa a fazer?|Ligar o aparelho e seguir o que ele fala|Colar as pás por cima da roupa|Parar tudo e esperar um médico|Ele fala o passo a passo, e as pás vão no peito nu e seco.
q|Numa criança, quanto afundar o peito?|Cerca de 5 cm (um terço do peito)|Cerca de 1 cm|O mais fundo que der|A medida é cerca de um terço da altura do peito.
q|Como soprar num bebê?|Cobrindo boca e nariz, de leve|Só no nariz, com força|Só na boca, enchendo as bochechas|O rosto é pequeno: cubra os dois e sopre de leve.
q|Qual destes é sinal de engasgo grave?|Não conseguir falar nem tossir|Tossir alto e reclamar|Chorar forte|Sem voz e sem tosse, o ar não está passando.
q|Onde fica o punho no aperto na barriga?|Logo acima do umbigo|Em cima das costelas|Abaixo do umbigo|Puxe para dentro e para cima.
q|Bebê engasgado: como segurar para os tapas?|De bruços no antebraço, cabeça mais baixa que o corpo|Sentado, bem reto|De barriga para cima, cabeça alta|A cabeça mais baixa ajuda o objeto a sair.
q|Engasgou e está sem ninguém por perto. O que dá para fazer?|Ligar 192 ou 193 e forçar a barriga no encosto de uma cadeira|Deitar e esperar passar|Beber bastante água|Deixe a linha aberta enquanto tenta.
q|Corte fundo no braço, sangrando muito. Primeira ação?|Pano limpo e pressão firme, sem parar|Passar pó de café|Lavar por 20 minutos|A pressão é o que estanca. Ligue 192 ou 193.
q|Onde colocar o torniquete?|5 a 7 cm acima do ferimento, fora da junta|Em cima do ferimento|Em cima do joelho ou do cotovelo|Só em braço ou perna, e anote a hora.
q|Apareceu bolha na queimadura. O certo é…|Não estourar nem passar nada por conta própria|Estourar e passar manteiga|Esfregar gelo em cima|A bolha protege a pele de infecção.
q|Bateu a cabeça, depois vomitou e ficou confuso. O que fazer?|Ligar 192|Deixar dormir e ver amanhã|Dar um remédio para dor|São sinais de alerta de lesão na cabeça.
q|Por quanto tempo apertar o nariz que está sangrando?|10 a 15 minutos, sem soltar|10 segundos|1 hora|Soltar toda hora atrapalha o sangue a coagular.
q|Com sinais de infarto, a pessoa quer ir dirigindo ao hospital. Você…|Não deixa: faz sentar, acalma e liga 192|Deixa, porque é mais rápido|Manda ir andando|Esforço piora o infarto e ela pode apagar ao volante.
q|Na suspeita de AVC, o que é muito importante anotar?|A hora em que os sinais começaram|O que a pessoa comeu|O peso dela|A hora decide qual tratamento ainda dá para fazer.
q|Desmaiou sem queda forte e está respirando. Você pode…|Levantar um pouco as pernas e afrouxar a roupa|Fazer cheirar álcool|Jogar água no rosto|Com as pernas um pouco altas o sangue volta melhor para a cabeça.
q|A convulsão já passou de 5 minutos. O que fazer?|Ligar 192|Colocar um pano na boca|Segurar os braços com força|Convulsão longa é emergência.
q|Pessoa com diabetes, acordada, tremendo e suando. O que dar?|Açúcar ou suco|Nada, é só esperar|Um remédio de pressão|Se não melhorar em 10 minutos, ligue 192.
q|Pele quente e confusão num dia muito quente. O que fazer?|Ligar 192, levar para a sombra e resfriar com muita água|Cobrir com um cobertor|Deixar dormir|Insolação é emergência.
q|Alergia grave, e a pessoa tem caneta de adrenalina. Você…|Ajuda a usar na hora e liga 192|Guarda para o caso de piorar|Dá só um copo de água|A adrenalina é para usar imediatamente.
q|Um fio de poste caiu em cima de alguém. Você…|Fica longe e liga 193|Afasta o fio com um cabo de vassoura|Puxa a pessoa pelo pé|É alta tensão: não chegue perto.
q|Tiraram da água alguém que não respira. O que faz muita diferença?|O ar: sopros e compressões, se você souber|Virar de cabeça para baixo para sair a água|Esperar tossir sozinho|No afogamento falta ar. Se não souber soprar, faça compressões.
q|Caiu produto químico no olho. Primeira coisa?|Lavar com muita água corrente por vários minutos|Esfregar bem|Pingar colírio e esperar|A água dilui e tira o produto.
q|Um cachorro mordeu a mão de alguém. O que fazer?|Lavar com água e sabão e ir ao posto ver a vacina|Passar pasta de dente|Fazer torniquete|Raiva e tétano têm prevenção: procure o posto.
q|Você chega num acidente de carro. Antes de socorrer…|Para em lugar seguro, liga o pisca-alerta e sinaliza|Tira todo mundo do carro depressa|Para no meio da pista|Sinalizar evita um segundo acidente.
`);
