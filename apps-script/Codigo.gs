/**
 * Plataforma MAR · registro de aulas assistidas
 *
 * Como instalar
 * 1. Crie uma planilha Google com duas abas:
 *    "Participantes" com o cabeçalho  id | nome | ativo
 *    (uma linha por participante; em "ativo" use "sim" ou "não")
 *    A aba "Registros" é criada sozinha no primeiro registro.
 *    Cada entrada com nome é uma linha. Cada vez que um vídeo é aberto é UMA linha
 *    (visualizacaoId), atualizada até o fim: em andamento, parcial ou concluída.
 * 2. Na planilha, abra Extensões > Apps Script, apague o conteúdo e cole este arquivo.
 * 3. Clique em Implantar > Nova implantação > tipo "App da Web".
 *    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
 * 4. Copie o endereço que termina em /exec e cole em registro.endpoint no conteudo.js.
 */

const ABA_PART = 'Participantes';
const ABA_REG = 'Registros';
const COLUNAS = [
  'tipo', 'status', 'visualizacaoId', 'revisao', 'participanteId', 'participanteNome', 'nomeDigitado',
  'modulo', 'moduloTitulo', 'aula', 'aulaTitulo', 'chave', 'videoId',
  'inicioVideo', 'ultimaAtualizacao', 'duracaoVideoSeg', 'segundosAssistidos', 'percentualAssistido',
  'segundosNaoAssistidos', 'trechosAssistidos', 'percentualSomandoAberturas', 'trechosSomandoAberturas',
  'concluidaSomandoAberturas', 'chegouAoFim', 'pausas', 'saltos', 'velocidadeMaxima',
  'linhaDoTempo', 'tempoNaPaginaSeg',
  'dataHoraLocal', 'dataHoraISO', 'fuso', 'localizacao', 'latitude', 'longitude', 'precisaoMetros',
  'userAgent', 'plataforma', 'idioma', 'tela', 'janela', 'toque', 'conexao', 'pagina', 'sessao'
];

function doPost(e) {
  let r;
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.acao === 'verificar') r = verificar(d.nome);
    else if (d.acao === 'registrar') r = registrar(d);
    else r = { ok: false, erro: 'ação desconhecida' };
  } catch (err) {
    r = { ok: false, erro: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

function planilha() { return SpreadsheetApp.getActiveSpreadsheet(); }

function norm(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function buscarParticipante(campo, valor) {
  const v = planilha().getSheetByName(ABA_PART).getDataRange().getValues();
  for (let i = 1; i < v.length; i++) {
    const id = String(v[i][0]), nome = String(v[i][1]), ativo = norm(v[i][2] || 'sim');
    if (ativo === 'nao') continue;
    if ((campo === 'nome' && norm(nome) === norm(valor)) || (campo === 'id' && id === String(valor))) return { id: id, nome: nome };
  }
  return null;
}

function verificar(nome) {
  const p = buscarParticipante('nome', nome);
  if (!p) return { ok: false };
  return { ok: true, id: p.id, nome: p.nome, feitas: concluidas(p.id), parciais: parciais(p.id) };
}

function concluidas(id) {
  const aba = planilha().getSheetByName(ABA_REG);
  if (!aba || aba.getLastRow() < 2) return [];
  const v = aba.getDataRange().getValues(), h = v[0];
  const iS = h.indexOf('status'), iP = h.indexOf('participanteId'), iC = h.indexOf('chave'), iR = h.indexOf('atualizadoEm');
  const m = {};
  for (let i = 1; i < v.length; i++) {
    if (v[i][iS] === 'concluída' && String(v[i][iP]) === id && !m[v[i][iC]]) m[v[i][iC]] = new Date(v[i][iR]).toISOString();
  }
  return Object.keys(m).map(function (k) { return { chave: k, quando: m[k] }; });
}

// trechos já vistos de cada aula, somando todas as vezes que a participante abriu o vídeo
function parciais(id) {
  const aba = planilha().getSheetByName(ABA_REG);
  if (!aba || aba.getLastRow() < 2) return [];
  const v = aba.getDataRange().getValues(), h = v[0];
  const iP = h.indexOf('participanteId'), iC = h.indexOf('chave'), iTr = h.indexOf('trechosAssistidos'), iTp = h.indexOf('tipo');
  const m = {};
  for (let i = 1; i < v.length; i++) {
    if (v[i][iTp] !== 'visualizacao' || String(v[i][iP]) !== id || !v[i][iTr]) continue;
    m[v[i][iC]] = (m[v[i][iC]] ? m[v[i][iC]] + ', ' : '') + v[i][iTr];
  }
  return Object.keys(m).map(function (k) { return { chave: k, trechos: m[k] }; });
}

function registrar(d) {
  if (!buscarParticipante('id', d.participanteId)) return { ok: false, erro: 'participante não encontrada' };
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let aba = planilha().getSheetByName(ABA_REG);
    if (!aba) aba = planilha().insertSheet(ABA_REG);
    if (aba.getLastRow() === 0) { aba.appendRow(['recebidoEm', 'atualizadoEm'].concat(COLUNAS)); aba.setFrozenRows(1); }
    const agora = new Date();
    const valores = COLUNAS.map(function (c) { return d[c] === undefined ? '' : d[c]; });
    // mesma visualização: atualiza a linha existente em vez de criar outra
    let linha = 0;
    if (d.visualizacaoId && aba.getLastRow() > 1) {
      const col = COLUNAS.indexOf('visualizacaoId') + 3;
      const achou = aba.getRange(2, col, aba.getLastRow() - 1, 1).createTextFinder(String(d.visualizacaoId)).matchEntireCell(true).findNext();
      if (achou) linha = achou.getRow();
    }
    if (linha) aba.getRange(linha, 2, 1, valores.length + 1).setValues([[agora].concat(valores)]);
    else aba.appendRow([agora, agora].concat(valores));
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}
