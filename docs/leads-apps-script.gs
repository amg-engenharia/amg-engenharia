/**
 * AMG - Recebimento de leads do site
 * Planilha: "AMG_Site_Leads_LandingPages_2026-12" (conta Google da AMG)
 * Publicar como: Implantar > Nova implantação > App da Web
 *   Executar como: Eu | Quem pode acessar: Qualquer pessoa
 * Primeira vez: execute a função configurarInicial (cria as propriedades abaixo)
 * e depois testarEnvio (grava uma linha de teste e envia o e-mail de aviso).
 * Propriedades do script (Configurações do projeto > Propriedades do script):
 *   TOKEN        = senha gerada pelo script; a mesma vai na variável LEADS_WEBHOOK_TOKEN da Vercel
 *   EMAIL_AVISO  = mkt@amgengenharia.eng.br
 *   PLANILHA_ID  = ID da planilha de leads (só se o script não estiver vinculado à planilha)
 */

var ABA = 'Leads';
var CABECALHO = ['Data/hora', 'Página', 'Código', 'Nome', 'Empresa', 'WhatsApp', 'E-mail',
  'Assunto', 'Mensagem', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid',
  'Status', 'Responsável', 'Observações'];

function doPost(e) {
  try {
    var dados = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    if (!dados.token || dados.token !== props.getProperty('TOKEN')) {
      return resposta({ ok: false, error: 'unauthorized' });
    }

    var idPlanilha = props.getProperty('PLANILHA_ID');
    var planilha = idPlanilha ? SpreadsheetApp.openById(idPlanilha) : SpreadsheetApp.getActiveSpreadsheet();
    var aba = planilha.getSheetByName(ABA) || planilha.insertSheet(ABA);
    if (aba.getLastRow() === 0) {
      aba.appendRow(CABECALHO);
      aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
      aba.setFrozenRows(1);
    }

    var agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm');
    aba.appendRow([agora, dados.pagina, dados.ref, dados.nome, dados.empresa, texto(dados.telefone),
      dados.email, dados.assunto, dados.mensagem, dados.utm_source, dados.utm_medium,
      dados.utm_campaign, dados.utm_term, dados.gclid, 'Novo', '', '']);

    var destino = props.getProperty('EMAIL_AVISO');
    if (destino) {
      var corpo = [
        'Novo contato pelo site da AMG', '',
        'Página: ' + (dados.pagina || '') + ' (' + (dados.ref || '') + ')',
        'Nome: ' + (dados.nome || ''),
        'Empresa: ' + (dados.empresa || ''),
        'WhatsApp: ' + (dados.telefone || ''),
        'E-mail: ' + (dados.email || ''),
        'Assunto: ' + (dados.assunto || ''),
        'Mensagem: ' + (dados.mensagem || ''), '',
        'Origem: ' + ([dados.utm_source, dados.utm_medium, dados.utm_campaign].filter(String).join(' / ') || 'não identificada'),
        '', 'Planilha: ' + planilha.getUrl()
      ].join('\n');
      var opcoes = {
        to: destino,
        subject: 'Novo lead do site - ' + (dados.ref || '') + ' - ' + (dados.nome || ''),
        body: corpo
      };
      if (dados.email) opcoes.replyTo = dados.email;
      MailApp.sendEmail(opcoes);
    }
    return resposta({ ok: true });
  } catch (err) {
    return resposta({ ok: false, error: String(err) });
  }
}

function texto(valor) {
  // Evita que o telefone vire número ou fórmula na planilha
  return valor ? "'" + valor : '';
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function configurarInicial() {
  var props = PropertiesService.getScriptProperties();
  props.setProperty('EMAIL_AVISO', 'mkt@amgengenharia.eng.br');
  props.setProperty('PLANILHA_ID', 'COLE_AQUI_O_ID_DA_PLANILHA');
  if (!props.getProperty('TOKEN')) {
    props.setProperty('TOKEN', Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8));
  }
  Logger.log('Pronto. O TOKEN está em Configurações do projeto > Propriedades do script.');
}

function testarEnvio() {
  var token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  var saida = doPost({ postData: { contents: JSON.stringify({
    token: token, pagina: '/teste', ref: 'TESTE', nome: 'Teste do formulário (pode apagar)',
    empresa: 'AMG', telefone: '(47) 99970-0333', assunto: 'Teste de configuração',
    mensagem: 'Linha de teste criada pelo script.'
  }) } });
  Logger.log(saida.getContent());
}
