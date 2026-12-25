// Bar em Casa · rastreio da página de vendas
// Manda para /api/rastro o que o visitante faz: até onde rolou, em que parte está, cliques,
// vídeo, troca de aba e saída. O painel (/painel/) mostra isso ao vivo e guarda o histórico.
// Não coleta nada digitado nem dado pessoal.
// Para não contar as suas próprias visitas, abra a página uma vez com ?equipe=1 (e ?equipe=0 para voltar a contar).
import { SECOES, PLANOS, nomeSecao } from './secoes.js';

const ENDPOINT = '/api/rastro';
const A_CADA = 5000;      // manda o que acumulou a cada 5 s
const PULSO = 15000;      // e um "ainda estou aqui" a cada 15 s com a aba aberta
const MARCOS = [25, 50, 75, 90, 100];

const agora = () => Date.now();
const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : `${agora().toString(36)}-${Math.random().toString(36).slice(2, 12)}`);

function guardado(storage, chave, criar) {
  try {
    let v = storage.getItem(chave);
    const existia = Boolean(v);
    if (!v) { v = criar(); storage.setItem(chave, v); }
    return [v, existia];
  } catch { return [criar(), false]; }
}

const [sid] = guardado(sessionStorage, 'bar:sid', novoId);
const [inicioGuardado] = guardado(sessionStorage, 'bar:inicio', () => String(Date.now()));
const [, voltou] = guardado(localStorage, 'bar:vid', novoId);
let desligado = false;
try {
  const equipe = new URLSearchParams(location.search).get('equipe');
  if (equipe === '1') localStorage.setItem('bar:equipe', '1');
  if (equipe === '0') localStorage.removeItem('bar:equipe');
  desligado = localStorage.getItem('bar:equipe') === '1';
} catch { /* sem localStorage */ }

// ---------- quem é (sem dado pessoal) ----------
const ua = navigator.userAgent;
const dispositivo = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'celular' : 'computador';
const so = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : 'outro';
const navegador = /Instagram/i.test(ua) ? 'Instagram' : /FBAN|FBAV|FB_IAB/i.test(ua) ? 'Facebook' : /SamsungBrowser/i.test(ua) ? 'Samsung' : /Edg\//i.test(ua) ? 'Edge'
  : /Firefox|FxiOS/i.test(ua) ? 'Firefox' : /Chrome|CriOS/i.test(ua) ? 'Chrome' : /Safari/i.test(ua) ? 'Safari' : 'outro';
const q = new URLSearchParams(location.search);
const utm = {
  source: q.get('utm_source') || (q.has('fbclid') ? 'facebook' : ''),
  medium: q.get('utm_medium') || '',
  campaign: q.get('utm_campaign') || '',
  content: q.get('utm_content') || '',
  term: q.get('utm_term') || '',
};
let ref = '';
try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* sem referência */ }

// ---------- estado da visita ----------
const resumo = {
  inicio: Number(inicioGuardado) || agora(), pagina: location.pathname, pct: 0, pctMax: 0, secao: '', secaoMax: '', secoes: [],
  tempo: 0, cliques: 0, checkout: false, video: { play: false, max: 0 },
  plano: '',
  aba: document.visibilityState === 'hidden' ? 'oculta' : 'visivel', saiu: false, volta: voltou,
  dispositivo, so, navegador, tela: `${screen.width}x${screen.height}`, ref, utm,
};
// se a página foi recarregada na mesma aba, continua a visita de onde estava
let recarregou = false;
try {
  const antes = JSON.parse(sessionStorage.getItem('bar:resumo') || 'null');
  if (antes) {
    recarregou = true;
    for (const k of ['pct', 'pctMax', 'secaoMax', 'secoes', 'tempo', 'cliques', 'checkout', 'video', 'plano']) if (antes[k] !== undefined) resumo[k] = antes[k];
  }
} catch { /* sem sessionStorage */ }
let indoPagar = false;
let fila = [];
let mudou = true;
let ultimoEnvio = 0;
let visivelDesde = resumo.aba === 'visivel' ? agora() : 0;
const marcosFeitos = new Set(MARCOS.filter((m) => resumo.pctMax >= m));

function evento(tipo, txt, pct) {
  const e = { t: agora(), tipo };
  if (txt) { e.txt = txt; if (tipo !== 'rolou') resumo.acao = txt; }
  if (Number.isFinite(pct)) e.pct = Math.round(pct);
  fila.push(e);
  if (fila.length > 200) fila = fila.slice(-200);
  mudou = true;
}

function tempoAtivo() {
  return Math.round(resumo.tempo + (visivelDesde ? (agora() - visivelDesde) / 1000 : 0));
}

function enviar(saindo = false) {
  if (desligado) return;
  const atual = { ...resumo, tempo: tempoAtivo() };
  try { sessionStorage.setItem('bar:resumo', JSON.stringify(atual)); } catch { /* cheio ou bloqueado */ }
  const corpo = JSON.stringify({ sid, resumo: atual, eventos: fila });
  fila = [];
  mudou = false;
  ultimoEnvio = agora();
  if (saindo && navigator.sendBeacon) {
    if (navigator.sendBeacon(ENDPOINT, new Blob([corpo], { type: 'text/plain' }))) return;
  }
  fetch(ENDPOINT, { method: 'POST', body: corpo, keepalive: true, headers: { 'Content-Type': 'text/plain' } })
    .then((r) => { if (r.status === 503 || r.status === 404) desligado = true; })
    .catch(() => { /* sem rede: tenta no próximo envio */ });
}

// ---------- rolagem e parte da página ----------
const partes = SECOES.map((s) => ({ ...s, el: document.querySelector(s.sel) })).filter((s) => s.el);
const nomeDe = nomeSecao;

function medir() {
  const doc = document.documentElement;
  const alto = Math.max(doc.scrollHeight, document.body.scrollHeight);
  const pct = alto > 0 ? Math.min(100, ((scrollY + innerHeight) / alto) * 100) : 100;
  resumo.pct = Math.round(pct);
  if (resumo.pct > resumo.pctMax) resumo.pctMax = resumo.pct;
  for (const m of MARCOS) if (pct >= m - 0.5 && !marcosFeitos.has(m)) { marcosFeitos.add(m); evento('rolou', `Rolou até ${m}%`, m); }

  // a parte que está no meio da tela (no fim da página, a última que aparece)
  const meio = innerHeight * 0.5;
  let atual = partes.find((p) => { const r = p.el.getBoundingClientRect(); return r.top <= meio && r.bottom > meio; });
  if (scrollY + innerHeight >= alto - 4) atual = [...partes].reverse().find((p) => p.el.getBoundingClientRect().top < innerHeight) || atual;
  if (atual && atual.id !== resumo.secao) {
    resumo.secao = atual.id;
    if (!resumo.secoes.includes(atual.id)) resumo.secoes.push(atual.id);
    const i = partes.indexOf(atual);
    if (i > partes.findIndex((p) => p.id === resumo.secaoMax)) resumo.secaoMax = atual.id;
    evento('secao', atual.nome, resumo.pct);
  }
  mudou = true;
}

let agendado = false;
addEventListener('scroll', () => {
  if (agendado) return;
  agendado = true;
  requestAnimationFrame(() => { agendado = false; medir(); });
}, { passive: true });
addEventListener('resize', medir, { passive: true });

// ---------- cliques ----------
const texto = (el) => (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);

document.addEventListener('click', (e) => {
  resumo.cliques++;
  mudou = true;
  const alvo = e.target instanceof Element ? e.target : null;
  if (!alvo) return;
  const onde = nomeDe(resumo.secao);

  const comprar = alvo.closest('[data-checkout]');
  if (comprar) {
    const plano = comprar.dataset.checkout;
    if (!comprar.getAttribute('href')?.startsWith('http')) { evento('clique', `Tocou em comprar sem link: ${PLANOS[plano] || plano}`); return; }
    indoPagar = true;
    resumo.checkout = true;
    resumo.plano = plano;
    evento('clique', `${PLANOS[plano] || plano}: foi para o pagamento`);
    enviar(true); // vai sair da página: manda já
    return;
  }
  const verPlanos = alvo.closest('a[href="#planos"]');
  if (verPlanos) { evento('clique', `${texto(verPlanos)} · ${verPlanos.closest('.sticky') ? 'barra fixa' : onde}`); return; }
  const drink = alvo.closest('#tabs [data-id]');
  if (drink) { evento('clique', `Escolheu o drink: ${texto(drink)}`); return; }
  const arte = alvo.closest('.arte');
  if (arte) { evento('clique', `Ampliou a receita: ${arte.dataset.id}`); return; }
  if (alvo.closest('.foto')) { evento('clique', 'Ampliou uma foto do material impresso'); return; }
  const passo = alvo.closest('.como-passos button');
  if (passo) { evento('clique', `Como funciona: ${texto(passo.querySelector('b') || passo)}`); return; }
  const pergunta = alvo.closest('summary');
  if (pergunta) {
    const aberta = !pergunta.parentElement?.open; // o clique ainda vai abrir
    if (aberta) evento('clique', `Abriu pergunta: ${texto(pergunta)}`);
    return;
  }
  const link = alvo.closest('a, button');
  if (link && !alvo.closest('video')) evento('clique', `Clicou: ${texto(link) || link.getAttribute('aria-label') || 'botão'}`);
}, { capture: true });

// ---------- vídeo ----------
// A VSL toca sozinha, muda e em loop. Só conta como assistida depois que a pessoa toca e liga o som.
const video = document.getElementById('vsl');
if (video) {
  const pctVideo = () => (video.duration ? (video.currentTime / video.duration) * 100 : 0);
  const marcosVideo = new Set([25, 50, 75].filter((m) => resumo.video.max >= m));
  let comSom = false;
  const ligouSom = () => {
    if (comSom || video.muted) return;
    comSom = true;
    resumo.video.play = true;
    evento('video', 'Ligou o som do vídeo', 0);
  };
  video.addEventListener('volumechange', ligouSom);
  ligouSom();
  video.addEventListener('play', () => { if (comSom) evento('video', `Voltou a tocar o vídeo (${Math.round(pctVideo())}%)`, pctVideo()); });
  video.addEventListener('pause', () => { if (comSom && !video.ended) evento('video', `Pausou o vídeo em ${Math.round(pctVideo())}%`, pctVideo()); });
  video.addEventListener('ended', () => { if (!comSom) return; resumo.video.max = 100; evento('video', 'Assistiu o vídeo até o fim', 100); });
  video.addEventListener('timeupdate', () => {
    if (!comSom) return;
    const p = pctVideo();
    if (p > resumo.video.max) { resumo.video.max = Math.round(p); mudou = true; }
    for (const m of [25, 50, 75]) if (p >= m && !marcosVideo.has(m)) { marcosVideo.add(m); evento('video', `Vídeo em ${m}%`, m); }
  });
}

// ---------- aba e saída ----------
function pararRelogio() {
  if (visivelDesde) { resumo.tempo += (agora() - visivelDesde) / 1000; visivelDesde = 0; }
}
function voltar(txt) {
  if (!visivelDesde) visivelDesde = agora();
  indoPagar = false;
  resumo.aba = 'visivel';
  resumo.saiu = false;
  evento('voltou', txt);
  enviar();
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    pararRelogio();
    if (indoPagar || resumo.saiu) return; // está indo para o pagamento, não trocando de aba
    resumo.aba = 'oculta';
    evento('aba', 'Saiu da aba (trocou de app ou de aba)');
    enviar(true);
  } else if (!resumo.saiu) voltar('Voltou para a página');
});
addEventListener('pagehide', () => {
  if (resumo.saiu) return;
  pararRelogio();
  resumo.saiu = true;
  if (indoPagar) evento('saiu', 'Saiu para o pagamento (Cakto)');
  else evento('saiu', `Saiu da página em: ${nomeDe(resumo.secao)}`, resumo.pct);
  enviar(true);
});
// o botão Voltar do celular reabre a página sem recarregar
addEventListener('pageshow', (e) => {
  if (e.persisted) voltar(resumo.checkout ? 'Voltou do pagamento para a página' : 'Voltou para a página');
});

// ---------- começo ----------
const origem = utm.source ? `${utm.source}${utm.campaign ? ` · ${utm.campaign}` : ''}` : ref || 'acesso direto';
evento('entrou', recarregou ? (resumo.checkout ? 'Voltou do pagamento para a página' : 'Recarregou a página') : `Entrou na página (${origem})`);
medir();
enviar();

setInterval(() => {
  if (document.visibilityState === 'hidden') return;
  if (fila.length || (mudou && agora() - ultimoEnvio >= A_CADA) || agora() - ultimoEnvio >= PULSO) enviar();
}, A_CADA);
