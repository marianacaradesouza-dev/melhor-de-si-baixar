// Só existe dentro do app de Android: liga as telas aos widgets, aos pop-ups e à digital.
(() => {
  const A = window.MSApp; if (!A) return;
  let ultimo = null, conta = '', fora = true, vez = -1, copiado = null;
  // manda os dados pros widgets (ficam só neste celular)
  const mandar = () => {
    if (CONTAS.liberada()) {
      const c = JSON.stringify(CONTAS.paraNativo());
      if (c !== conta) { conta = c; A.conta(c); }
      // copiar tudo a cada 4 segundos engasgava a tela: só quando alguma coisa foi gravada
      if (ultimo !== null && vez === salvouVez && copiado === DB.t) return;
      vez = salvouVez; copiado = DB.t;
      const j = JSON.stringify({ dados: DB.t });
      if (j !== ultimo) { ultimo = j; A.dados(j); }
    } else if (ultimo !== '') { ultimo = ''; conta = ''; A.limpar(); }
  };
  // recebe o que foi marcado nos widgets
  const receber = () => {
    if (!CONTAS.liberada()) return;
    const ops = JSON.parse(A.fila() || '[]'); if (!ops.length) return;
    for (const o of ops) {
      const row = { ...o.row };
      if (o.delta) { const a = acha(o.t, keyOf(o.t, row)); row.quantidade_l = Math.round((num(a && a.quantidade_l) + o.delta) * 100) / 100; }
      put(o.t, row);
    }
    A.filaFeita(); redesenhar();
  };
  // ao voltar, primeiro busca o que os widgets já enviaram com o app fechado
  window.MSVoltou = async () => { await sync(); fora = false; conta = ''; ultimo = null; receber(); relLer(true); mandar(); };
  // o botão "Mandar pro app novo" do app antigo abre este app com um link: a tela de trazer aparece sozinha
  window.MSChegou = () => { const t = A.pendente ? A.pendente() : ''; if (t) CONTAS.receber(t); else CONTAS.retomar(); };
  // backup: quem abre e lê o arquivo é o Android
  ACT.ctArquivo = () => A.abrirArquivo();
  window.MSArquivoLendo = () => CONTAS.lendoArquivo();
  window.MSArquivo = () => { const t = A.arquivo ? A.arquivo() : ''; if (t) CONTAS.restaurar(t); };
  window.MSSaiu = () => { mandar(); fora = true; };
  window.MSDigital = titulo => new Promise(ok => { window.MSDigitalFoi = ok; A.digital(titulo); });
  ACT.msWidgets = () => { mandar(); A.widgets(); };
  ACT.baixarBackup = () => A.salvarArquivo(`MS-backup-${today()}.json`, JSON.stringify({ app: 'M.S', versao: 1, gerado: new Date().toISOString(), dados: DB.t }, null, 1));
  window.MSVoltou();
  window.MSChegou();
  window.MSArquivo();
  setInterval(() => { if (!fora) { receber(); mandar(); CONTAS.retomar(); } }, 4000);
  setInterval(() => { if (!fora) relLer(); }, 5 * 60000);
})();
