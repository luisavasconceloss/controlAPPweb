/* Control - Lógica da Aplicação */
const CATS_OUT = [
  ["🍽️", "Alimentação"], ["🚌", "Transporte"], ["🏠", "Moradia"],
  ["🛒", "Mercado"], ["💊", "Saúde"], ["🎮", "Lazer"],
  ["📚", "Estudos"], ["🧾", "Contas"], ["📅", "Pagamentos agendados"],
  ["📦", "Outros"]
];
const CATS_IN = [
  ["💼", "Salário"], ["💸", "Extra"], ["🎁", "Presente"], ["📦", "Outros"]
];
const CATS_SV = [["🐷", "Reserva"], ["📈", "Investimento"]];
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const AUTO_CAT_RULES = {
  out: [
    ["Pagamentos agendados", ["agendado", "agendada", "agendar", "programado", "programada", "debito automatico", "débito automático", "vencimento"]],
    ["Transporte", ["uber", "99", "taxi", "táxi", "onibus", "ônibus", "metro", "metrô", "gasolina", "combustivel", "combustível", "etanol", "alcool", "álcool", "estacionamento", "pedagio", "pedágio", "passagem", "brt", "vlt", "moto", "carro", "oficina", "pneu", "seguro auto", "ipva", "licenciamento", "mecanico", "mecânico"]],
    ["Alimentação", ["almoco", "almoço", "jantar", "janta", "lanche", "ifood", "rappi", "cafe", "café", "pizza", "hamburguer", "hambúrguer", "sushi", "acai", "açaí", "sorvete", "padaria", "restaurante", "marmita", "comida", "salgado", "pastel", "coxinha", "bebida", "refrigerante", "suco", "docinho", "chocolate", "bolo"]],
    ["Mercado", ["mercado", "supermercado", "atacadao", "atacadão", "feira", "acougue", "açougue", "hortifruti", "verdura", "fruta", "pao", "pão", "leite", "arroz", "feijao", "feijão", "compras do mes", "compras do mês", "dispensa", "despensa"]],
    ["Saúde", ["farmacia", "farmácia", "remedio", "remédio", "medicamento", "medico", "médico", "consulta", "dentista", "exame", "hospital", "clinica", "clínica", "psicologo", "psicólogo", "terapia", "academia", "treino", "pilates", "suplemento", "whey", "vitamina", "oculos", "óculos", "plano de saude", "plano de saúde", "unimed", "hapvida"]],
    ["Contas", ["luz", "energia", "celpe", "neoenergia", "agua", "água", "compesa", "internet", "internete", "wifi", "fibra", "celular", "telefone", "vivo", "claro", "tim", "oi", "plano", "fatura", "boleto", "cartao", "cartão", "seguro", "imposto", "iptu", "taxa", "assinatura", "netflix", "spotify", "icloud", "prime", "disney", "hbo", "max", "globoplay", "youtube", "chatgpt", "google one", "streaming", "melimais"]],
    ["Moradia", ["aluguel", "condominio", "condomínio", "gas", "gás", "reforma", "moveis", "móveis", "eletro", "limpeza", "faxina", "casa", "apartamento", "manutencao", "manutenção", "diarista"]],
    ["Estudos", ["curso", "faculdade", "escola", "livro", "apostila", "caderno", "caneta", "material", "mensalidade", "ingles", "inglês", "pos", "pós", "ead", "uninter", "estacio", "estácio", "anhanguera", "workshop", "evento", "seminario", "seminário"]],
    ["Lazer", ["cinema", "filme", "jogo", "game", "steam", "psn", "xbox", "show", "ingresso", "bar", "cerveja", "viagem", "hotel", "pousada", "praia", "parque", "passeio", "rolê", "role", "festa", "presente"]]
  ],
  in: [
    ["Salário", ["salario", "salário", "pagamento", "holerite", "adiantamento", "vale", "bolsa", "estagio", "estágio", "13", "decimo", "décimo", "ferias", "férias"]],
    ["Extra", ["extra", "freela", "freelance", "bico", "venda", "comissao", "comissão", "lucro", "servico", "serviço", "pix recebido", "reembolso", "cashback", "dividendo", "rendimento"]],
    ["Presente", ["presente", "aniversario", "aniversário", "mimo", "mesada", "doacao", "doação"]]
  ],
  sv: [
    ["Investimento", ["investimento", "tesouro", "selic", "cdb", "lci", "lca", "acao", "ação", "acoes", "ações", "fii", "fundo", "cripto", "bitcoin", "corretora", "nuinvest", "rico", "xp", "inter invest"]],
    ["Reserva", ["reserva", "caixinha", "cofrinho", "poupanca", "poupança", "emergencia", "emergência", "guardar"]]
  ],
  rs: [
    ["Investimento", ["investimento", "tesouro", "selic", "cdb", "lci", "lca", "acao", "ação", "fii", "fundo", "corretora"]],
    ["Reserva", ["reserva", "caixinha", "cofrinho", "poupanca", "poupança", "emergencia", "emergência"]]
  ]
};

const ICONS = {
  "Alimentação": ["#F97316", '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'],
  "Transporte": ["#0EA5E9", '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>'],
  "Moradia": ["#8B5CF6", '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
  "Mercado": ["#10B981", '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>'],
  "Saúde": ["#EF4444", '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>'],
  "Lazer": ["#EC4899", '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258A4 4 0 0 0 17.32 5z"/>'],
  "Estudos": ["#6366F1", '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'],
  "Contas": ["#64748B", '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>'],
  "Pagamentos agendados": ["#F59E0B", '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/>'],
  "Outros": ["#94A3B8", '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.29 7 8.71 5 8.71-5"/>'],
  "Salário": ["#10B981", '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>'],
  "Extra": ["#F59E0B", '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>'],
  "Presente": ["#EC4899", '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>'],
  "Reserva": ["#D946EF", '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>'],
  "Investimento": ["#22C55E", '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'],
  "Cartao": ["#7C3AED", '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/><line x1="6" x2="10" y1="15" y2="15"/>'],
  "Avista": ["#0EA5E9", '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>']
};

let items = [], tipo = "out", editId = null, editCardId = null, filtroTipo = "all", buscaLancTxt = "";
let catManual = false;
let ref = new Date(); ref.setDate(1);
let notasMes = null, metaMensal = 0, fixos = [], gerado = {}, cartoes = [];
let ajTab = "resumo", mpAno = 0, toastTimer = null, faturaCardId = null;

const $ = id => document.getElementById(id);
const root = document.documentElement;
const catsOf = t => t === "in" ? CATS_IN : (t === "sv" || t === "rs") ? CATS_SV : CATS_OUT;
const defaultCatOf = t => {
  const lista = catsOf(t);
  return lista.some(c => c[1] === "Outros") ? "Outros" : lista[0][1];
};
const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const pad = n => String(n).padStart(2, "0");
const hoje = () => { const d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
const mkey = () => ref.getFullYear() + "-" + pad(ref.getMonth() + 1);
const num2 = s => parseFloat(String(s).replace(/\./g, "").replace(",", "."));
const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
const icon = (t, c) => {
  const [k, p] = ICONS[c] || ICONS.Outros;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
};

/* Verifica se o lançamento conta no saldo até a data de hoje (Presente ou Pagamentos agendados para data futura só contam na data) */
function isItemAtivoNoSaldo(item, hojeStr = hoje()) {
  if (!item || !item.data) return true;
  if (item.tipo === "in" && item.cat === "Presente" && item.data > hojeStr) return false;
  if (item.tipo === "out" && item.cat === "Pagamentos agendados" && item.data > hojeStr) return false;
  return true;
}

/* Totais globais de Reserva e Investimento (todas as datas, para refletir imediatamente guardar e resgatar) */
function getTotaisGuardados() {
  const svAll = items.filter(i => i.tipo === "sv");
  const rsAll = items.filter(i => i.tipo === "rs");
  const soma = a => a.reduce((s, i) => s + i.valor, 0);
  const tot = Math.max(0, Math.round((soma(svAll) - soma(rsAll)) * 100) / 100);
  const sub = c => Math.max(0, Math.round((soma(svAll.filter(i => i.cat === c)) - soma(rsAll.filter(i => i.cat === c))) * 100) / 100);
  return { total: tot, reserva: sub("Reserva"), investimento: sub("Investimento") };
}

function detectarCategoriaAuto(texto, tipoAtual) {
  const n = norm(texto);
  if (!n) return defaultCatOf(tipoAtual);
  const rules = AUTO_CAT_RULES[tipoAtual] || [];
  for (const [catNome, palavras] of rules) {
    for (const p of palavras) {
      const pn = norm(p);
      if (pn.length <= 3) {
        const re = new RegExp(`(^|\\s|[.,;!?()-])${pn}($|\\s|[.,;!?()-])`, "i");
        if (re.test(n)) return catNome;
      } else if (n.includes(pn)) {
        return catNome;
      }
    }
  }
  return defaultCatOf(tipoAtual);
}

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

try {
  items = JSON.parse(localStorage.getItem("gastos") || "[]");
  const rawMeta = localStorage.getItem("metaMensal");
  if (rawMeta !== null) {
    metaMensal = Math.max(0, parseFloat(rawMeta) || 0);
  } else {
    const oldMetas = JSON.parse(localStorage.getItem("metas") || "{}");
    const vals = Object.values(oldMetas).map(Number).filter(v => v > 0);
    metaMensal = vals.length ? vals.reduce((a, b) => a + b, 0) : 0;
  }
  fixos = JSON.parse(localStorage.getItem("fixos") || "[]");
  gerado = JSON.parse(localStorage.getItem("gerado") || "{}");
  cartoes = JSON.parse(localStorage.getItem("cartoes") || "[]");
} catch (e) { items = []; cartoes = []; }

const salvarLocal = () => {
  try {
    localStorage.setItem("gastos", JSON.stringify(items));
    localStorage.setItem("metaMensal", String(metaMensal || 0));
    localStorage.setItem("fixos", JSON.stringify(fixos));
    localStorage.setItem("gerado", JSON.stringify(gerado));
    localStorage.setItem("cartoes", JSON.stringify(cartoes));
  } catch (e) {}
};
const save = () => {
  salvarLocal();
  try { localStorage.setItem("t_local", String(Date.now())); } catch (e) {}
};

function estadoBackup() {
  const notas = {};
  let notasLivres = "";
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("notas:")) notas[k] = localStorage.getItem(k);
    }
    notasLivres = localStorage.getItem("notas_livres") || "";
  } catch (e) {}
  return { v: 2, t: +localStorage.getItem("t_local") || Date.now(), items, metaMensal, fixos, gerado, cartoes, notas, notasLivres };
}

function aplicarBackup(r) {
  items = r.items || [];
  if (typeof r.metaMensal === "number") {
    metaMensal = Math.max(0, r.metaMensal);
  } else if (r.metas && typeof r.metas === "object") {
    const vals = Object.values(r.metas).map(Number).filter(v => v > 0);
    metaMensal = vals.length ? vals.reduce((a, b) => a + b, 0) : 0;
  } else {
    metaMensal = 0;
  }
  fixos = r.fixos || [];
  gerado = r.gerado || {};
  cartoes = r.cartoes || [];
  try {
    Object.entries(r.notas || {}).forEach(([k, v]) => localStorage.setItem(k, v));
    if (typeof r.notasLivres === "string") {
      localStorage.setItem("notas_livres", r.notasLivres);
      if ($("notasLivres")) $("notasLivres").value = r.notasLivres;
    }
    localStorage.setItem("t_local", String(r.t || Date.now()));
  } catch (e) {}
  salvarLocal();
  notasMes = null;
  render();
}

function cardById(id) {
  return cartoes.find(c => c.id === id) || null;
}

function dateOnCardDay(key, dia) {
  const p = key.split("-").map(Number);
  const maxD = new Date(p[0], p[1], 0).getDate();
  return key + "-" + pad(Math.min(Math.max(1, +dia || 10), maxD));
}

function formatarLinhaNota(item, parcTagOverride) {
  if (!item) return "";
  const cObj = item.cardId ? cardById(item.cardId) : null;
  const valorFmt = item.valor.toFixed(2).replace(".", ",");
  const parcTag = parcTagOverride !== undefined ? parcTagOverride : (item.parc ? ` (${item.parc})` : "");
  const sufixoCartao = cObj ? ` (${cObj.nome})` : "";
  if (item.tipo === "in") {
    const isExtra = item.cat === "Extra";
    const titulo = item.desc || (isExtra ? "Extra" : item.cat);
    const tagExtra = isExtra && norm(titulo) !== "extra" ? " + extra" : "";
    return `+ ${titulo}${tagExtra} — R$ ${valorFmt}`;
  }
  if (item.tipo === "sv") {
    const titulo = item.desc || item.cat;
    return `Guardado: ${titulo} — R$ ${valorFmt}`;
  }
  if (item.tipo === "rs") {
    const titulo = item.desc || item.cat;
    return `Resgate: ${titulo} — R$ ${valorFmt}`;
  }
  const titulo = item.desc || item.cat;
  return `${titulo}${parcTag}${sufixoCartao} — R$ ${valorFmt}`;
}

function espelharNoBlocoDeNotas(mesKey, linha) {
  if (!mesKey || !linha) return;
  try {
    const atual = (notasMes === mesKey)
      ? ta.value
      : (localStorage.getItem("notas:" + mesKey) || "");
    const novo = atual.trim() ? `${atual.trimEnd()}\n${linha}` : linha;
    localStorage.setItem("notas:" + mesKey, novo);
    if (notasMes === mesKey) {
      ta.value = novo;
      renderNotasHighlight();
      renderBuscaNotas();
    }
  } catch (e) {}
}

function removerLinhaDoBlocoDeNotas(item) {
  if (!item || !item.data) return;
  const mesKey = item.data.slice(0, 7);
  const esperado = formatarLinhaNota(item).trim();
  const valorFmt = item.valor.toFixed(2).replace(".", ",");
  const titulo = (item.desc || item.cat || "").trim();
  try {
    const atual = (notasMes === mesKey)
      ? ta.value
      : (localStorage.getItem("notas:" + mesKey) || "");
    if (!atual) return;
    const linhas = atual.split("\n");
    let idx = linhas.findIndex(l => l.trim() === esperado);
    if (idx === -1 && titulo) {
      idx = linhas.findIndex(l => l.includes(titulo) && l.includes(`R$ ${valorFmt}`));
    }
    if (idx === -1) {
      idx = linhas.findIndex(l => l.includes(`R$ ${valorFmt}`));
    }
    if (idx > -1) {
      linhas.splice(idx, 1);
      const novo = linhas.join("\n");
      localStorage.setItem("notas:" + mesKey, novo);
      if (notasMes === mesKey) {
        ta.value = novo;
        renderNotasHighlight();
        renderBuscaNotas();
      }
    }
  } catch (e) {}
}

function materializar(key) {
  const g = gerado[key] || (gerado[key] = []);
  let mud = false;
  fixos.forEach(f => {
    if (f.inicio <= key && (!f.fim || key <= f.fim) && !g.includes(f.id)) {
      const p = key.split("-").map(Number);
      const dd = new Date(p[0], p[1], 0).getDate();
      items.push({
        id: Date.now() + Math.floor(Math.random() * 1e6),
        tipo: f.tipo || "out",
        valor: f.valor,
        desc: f.desc,
        cat: f.cat,
        data: key + "-" + pad(Math.min(f.dia, dd)),
        fid: f.id
      });
      g.push(f.id);
      mud = true;
    }
  });
  if (mud) save();
}

/* Minimizar / expandir seções da tela inicial */
function getSecCollapsedMap() {
  try {
    const raw = JSON.parse(localStorage.getItem("secs_collapsed") || "{}");
    if (raw && typeof raw === "object") return raw;
  } catch (e) {}
  return {};
}

function aplicarEstadoSecoes() {
  const map = getSecCollapsedMap();
  try {
    if (map.cartoes === undefined && localStorage.getItem("cartoes_collapsed") === "1") {
      map.cartoes = true;
    }
  } catch (e) {}
  document.querySelectorAll(".sec-wrap[data-sec]").forEach(wrap => {
    const key = wrap.dataset.sec;
    const btn = wrap.querySelector(".sec-toggle");
    const collapsed = !!map[key];
    wrap.classList.toggle("collapsed", collapsed);
    if (btn) btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  });
}

function toggleSecao(wrap) {
  if (!wrap) return;
  const key = wrap.dataset.sec;
  const btn = wrap.querySelector(".sec-toggle");
  const collapsed = wrap.classList.toggle("collapsed");
  if (btn) btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  const map = getSecCollapsedMap();
  map[key] = collapsed;
  try {
    localStorage.setItem("secs_collapsed", JSON.stringify(map));
    if (key === "cartoes") localStorage.setItem("cartoes_collapsed", collapsed ? "1" : "0");
  } catch (e) {}
}

document.querySelectorAll(".sec-wrap[data-sec] .sec-toggle").forEach(btn => {
  const wrap = btn.closest(".sec-wrap");
  btn.onclick = e => {
    if (e.target.closest("#toggleNotasMode")) return;
    toggleSecao(wrap);
  };
  btn.onkeydown = e => {
    if (e.target.closest("#toggleNotasMode")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSecao(wrap);
    }
  };
});

/* Cálculo de faturas de cada cartão no mês em exibição */
function faturaMesKey(dataStr, card) {
  const baseKey = dataStr.slice(0, 7);
  if (!card || !card.diaFech) return baseKey;
  const fech = Math.min(31, Math.max(1, +card.diaFech || 0));
  if (!fech) return baseKey;
  const diaCompra = +dataStr.slice(8, 10);
  if (diaCompra >= fech) {
    const p = baseKey.split("-").map(Number);
    const d = new Date(p[0], p[1], 1);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1);
  }
  return baseKey;
}

function faturaPagamentoItem(cardId, key) {
  return items.find(i => i.tipo === "out" && i.faturaCardId === cardId && i.faturaMes === key) || null;
}

function dadosFaturaCartao(card, key) {
  const lancs = items.filter(i => i.tipo === "out" && i.data.startsWith(key) && i.cardId === card.id && !i.faturaCardId);
  const total = Math.round(lancs.reduce((s, i) => s + i.valor, 0) * 100) / 100;
  const pagItem = faturaPagamentoItem(card.id, key);
  const paga = !!pagItem;

  const hojeStr = hoje();
  const mesAtualStr = hojeStr.slice(0, 7);
  const diaHoje = +hojeStr.slice(8, 10);
  const venc = Math.min(31, Math.max(1, +card.diaVenc || 10));
  const fech = card.diaFech ? Math.min(31, Math.max(1, +card.diaFech || 0)) : 0;

  let badgeTxt = `Vence dia ${venc}`;
  let badgeCls = "";
  if (paga) {
    const dtPag = pagItem.data ? pagItem.data.slice(8, 10) + "/" + pagItem.data.slice(5, 7) : "";
    badgeTxt = dtPag ? `Fatura paga em ${dtPag}` : "Fatura paga";
    badgeCls = "paid";
  } else if (key < mesAtualStr) {
    badgeTxt = "Mês encerrado · não paga";
    badgeCls = "warn";
  } else if (key === mesAtualStr) {
    const diff = venc - diaHoje;
    const fechada = fech > 0 && diaHoje >= fech && diaHoje <= venc;
    if (diff < 0) {
      badgeTxt = `Venceu dia ${venc}`;
      badgeCls = "due";
    } else if (diff === 0) {
      badgeTxt = "Vence hoje!";
      badgeCls = "due";
    } else if (diff <= 5) {
      badgeTxt = `${fechada ? "Fechada · f" : "F"}alta${diff > 1 ? "m" : ""} ${diff} dia${diff > 1 ? "s" : ""}`;
      badgeCls = "warn";
    } else if (fechada) {
      badgeTxt = `Fechada · vence dia ${venc}`;
      badgeCls = "warn";
    } else if (fech > 0 && fech - diaHoje === 1) {
      badgeTxt = `Fecha amanhã · vence dia ${venc}`;
      badgeCls = "warn";
    } else {
      badgeTxt = `Aberta · vence dia ${venc}`;
      badgeCls = "";
    }
  } else {
    badgeTxt = `Fatura futura · dia ${venc}`;
    badgeCls = "";
  }

  return { lancs, total, badgeTxt, badgeCls, venc, fech, paga, pagItem };
}

function pagarFaturaCartao(cardId, key) {
  const card = cardById(cardId);
  if (!card) return;
  const d = dadosFaturaCartao(card, key);
  if (d.total <= 0) {
    showToast("Nenhuma compra na fatura deste mês");
    return;
  }
  const hojeStr = hoje();
  const dataPag = hojeStr.startsWith(key) ? hojeStr : dateOnCardDay(key, card.diaVenc);
  const existente = faturaPagamentoItem(card.id, key);
  if (existente) {
    existente.valor = d.total;
    existente.data = dataPag;
    existente.desc = `Fatura ${card.nome}`;
  } else {
    items.push({
      id: Date.now() + Math.floor(Math.random() * 1e4),
      tipo: "out",
      valor: d.total,
      desc: `Fatura ${card.nome}`,
      cat: "Contas",
      data: dataPag,
      faturaCardId: card.id,
      faturaMes: key
    });
    const valorFmt = d.total.toFixed(2).replace(".", ",");
    espelharNoBlocoDeNotas(key, `Fatura ${card.nome} paga — R$ ${valorFmt}`);
  }
  save();
  render();
  if ($("dlgAj") && $("dlgAj").open) renderAj();
  if ($("dlgFatura") && $("dlgFatura").open && faturaCardId === card.id) abrirFaturaModal(card.id);
  showToast(`Fatura ${card.nome} (${brl(d.total)}) descontada do saldo`);
}

function desfazerPagamentoFatura(cardId, key) {
  const card = cardById(cardId);
  const pagItem = faturaPagamentoItem(cardId, key);
  if (pagItem) removerLinhaDoBlocoDeNotas(pagItem);
  items = items.filter(i => !(i.tipo === "out" && i.faturaCardId === cardId && i.faturaMes === key));
  save();
  render();
  if ($("dlgAj") && $("dlgAj").open) renderAj();
  if ($("dlgFatura") && $("dlgFatura").open && faturaCardId === card.id) abrirFaturaModal(card.id);
  showToast(card ? `Pagamento da fatura ${card.nome} desfeito` : "Pagamento desfeito");
}

function abrirFaturaModal(cardId) {
  const card = cardById(cardId);
  if (!card) return;
  faturaCardId = cardId;
  const key = mkey();
  const d = dadosFaturaCartao(card, key);
  const mesNome = ref.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  let rowsHtml = "";
  if (d.lancs.length) {
    rowsHtml = `<div class="pm-t" style="margin-bottom:6px">Compras na fatura</div><div class="fat-list">` + d.lancs.map(i => `
      <div class="fat-row">
        <div><b>${esc(i.desc || i.cat)}${i.parc ? ` <em class="pc">${i.parc}</em>` : ""}</b><small>${i.cat} · ${i.data.split("-").reverse().join("/")}</small></div>
        <b class="num">${brl(i.valor)}</b>
      </div>`).join("") + `</div>`;
  } else {
    rowsHtml = `<div class="empty" style="padding:20px 12px;margin-bottom:10px">Nenhuma compra neste cartão em ${mesNome}.<br><small>Toque em <b>+ Adicionar</b> e selecione o cartão <b>${esc(card.nome)}</b> ao registrar um gasto.</small></div>`;
  }

  const fatActionBtn = d.total > 0
    ? (d.paga
        ? `<button type="button" class="save" id="btnDesfazerFatura" data-card="${card.id}" style="background:var(--soft);color:var(--ink);margin-top:4px">Desfazer pagamento da fatura</button>`
        : `<button type="button" class="save" id="btnPagarFatura" data-card="${card.id}" style="margin-top:4px">Pagar fatura (${brl(d.total)})</button>`)
    : "";

  $("faturaBody").innerHTML = `
    <div class="fat-head"><h3>${esc(card.nome)}</h3><span class="res-badge">${d.fech ? `Fecha ${d.fech} · ` : ""}Vence dia ${d.venc}</span></div>
    <div class="fat-box">
      <div><small>Total da fatura (${mesNome})</small><div class="num">${brl(d.total)}</div></div>
      <span class="cc-badge ${d.badgeCls}">${d.badgeTxt}</span>
    </div>
    ${rowsHtml}
    ${fatActionBtn}`;
  $("dlgFatura").showModal();
}

function reservaHTML() {
  const key = mkey();
  const mes = items.filter(i => i.data.startsWith(key));
  const soma = a => a.reduce((s, i) => s + i.valor, 0);
  const g = getTotaisGuardados();
  const mesNet = soma(mes.filter(i => i.tipo === "sv")) - soma(mes.filter(i => i.tipo === "rs"));
  const movsMes = mes
    .filter(i => i.tipo === "sv" || i.tipo === "rs")
    .sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);
  const movsHtml = movsMes.length
    ? `<div style="margin-top:14px"><div style="font-size:13px;font-weight:600;color:var(--mute);margin-bottom:8px">Movimentações em ${ref.toLocaleDateString("pt-BR", { month: "long" })}</div>`
      + movsMes.map(i => {
          const isRs = i.tipo === "rs";
          const dt = i.data.slice(8, 10) + "/" + i.data.slice(5, 7);
          return `<div class="aj-card" style="margin-bottom:8px">
            <div class="aj-card-l">
              <div class="aj-ico">${icon(i.tipo, i.cat)}</div>
              <div><b>${esc(i.desc || i.cat)}</b><small>${i.cat} · ${dt} · ${isRs ? "resgate" : "guardado"}</small></div>
            </div>
            <b class="num ${isRs ? "out" : "in"}">${isRs ? "− " : "+ "}${brl(i.valor)}</b>
          </div>`;
        }).join("") + `</div>`
    : `<div class="nl" style="margin-top:14px">Nenhuma movimentação de reserva ou investimento neste mês.</div>`;

  return `<p class="aj-p">Acompanhe seu patrimônio acumulado, guarde valores na reserva ou investimentos e faça resgates quando precisar.</p>
    <div class="rs-top">
      <div><small>Total guardado</small><div class="rs-big num">${brl(g.total)}</div></div>
      <div class="rs-acts">
        <button type="button" class="rs-btn sec" id="resgatar">Resgatar</button>
        <button type="button" class="rs-btn" id="guardar">+ Guardar</button>
      </div>
    </div>
    <div class="rs-row">
      <div><span>Neste mês</span><b class="num">${brl(mesNet)}</b></div>
      <div><span>Reserva</span><b class="num">${brl(g.reserva)}</b></div>
      <div><span>Investimento</span><b class="num">${brl(g.investimento)}</b></div>
    </div>
    ${movsHtml}`;
}

function render() {
  const key = mkey();
  const hojeStr = hoje();
  materializar(key);
  $("mes").textContent = ref.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  if (notasMes !== key) {
    notasMes = key;
    let nv = null;
    try {
      nv = localStorage.getItem("notas:" + key);
      if (nv === null && key === hojeStr.slice(0, 7)) nv = localStorage.getItem("notas");
    } catch (e) {}
    ta.value = nv || "";
    renderNotasHighlight();
    if ($("buscaNotas")) renderBuscaNotas();
  }

  let valoresOcultos = false;
  try { valoresOcultos = localStorage.getItem("hero_oculto") === "1"; } catch (e) {}

  const mes = items.filter(i => i.data.startsWith(key)).sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);
  const ent = mes
    .filter(i => isItemAtivoNoSaldo(i, hojeStr) && i.tipo === "in")
    .reduce((s, i) => s + i.valor, 0);
  const sai = mes
    .filter(i => isItemAtivoNoSaldo(i, hojeStr) && i.tipo === "out" && !i.cardId)
    .reduce((s, i) => s + i.valor, 0);
  const hiddenDotsHtml = '<span class="hidden-val" aria-label="Valor oculto">R$ <span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></span>';
  const hiddenDotsSmHtml = '<span class="hidden-val sm" aria-label="Valor oculto">R$ <span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></span>';
  $("ent").innerHTML = valoresOcultos ? hiddenDotsSmHtml : brl(ent);
  $("sai").innerHTML = valoresOcultos ? hiddenDotsSmHtml : brl(sai);
  $("saldo").innerHTML = valoresOcultos ? hiddenDotsHtml : brl(ent - sai);

  if ($("toggleEye")) {
    $("toggleEye").setAttribute("aria-pressed", valoresOcultos ? "true" : "false");
    $("toggleEye").setAttribute("aria-label", valoresOcultos ? "Mostrar valores" : "Ocultar valores");
    $("toggleEye").title = valoresOcultos ? "Mostrar valores" : "Ocultar valores";
    if ($("eyeIconOpen")) $("eyeIconOpen").style.display = valoresOcultos ? "none" : "";
    if ($("eyeIconClosed")) $("eyeIconClosed").style.display = valoresOcultos ? "" : "none";
  }

  const hmBox = $("heroMeta");
  if (hmBox) {
    if (metaMensal > 0) {
      const pctMeta = sai / metaMensal;
      const bar = $("heroMetaBar");
      hmBox.style.display = "block";
      $("heroMetaTxt").innerHTML = valoresOcultos ? `${hiddenDotsSmHtml} de ${hiddenDotsSmHtml}` : `${brl(sai)} de ${brl(metaMensal)}`;
      bar.style.width = `${Math.min(100, Math.round(pctMeta * 100))}%`;
      bar.className = pctMeta > 1 ? "over" : pctMeta >= 0.8 ? "warn" : "";
      $("heroMetaSub").textContent = valoresOcultos
        ? `Meta mensal (${Math.round(pctMeta * 100)}% usado)`
        : (pctMeta > 1
          ? `Passou ${brl(sai - metaMensal)} da meta`
          : `Ainda pode gastar ${brl(metaMensal - sai)} (${Math.round(pctMeta * 100)}%)`);
    } else {
      hmBox.style.display = "none";
    }
  }

  if ($("dlgAj") && $("dlgAj").open && (ajTab === "reserva" || ajTab === "resumo" || ajTab === "cartoes")) {
    renderAj();
  }

  /* Categorias e gráfico Donut */
  const por = {};
  const gastosReaisMes = mes.filter(i => i.tipo === "out" && !i.faturaCardId);
  const totalGastosReais = gastosReaisMes.reduce((s, i) => s + i.valor, 0);
  gastosReaisMes.forEach(i => por[i.cat] = (por[i.cat] || 0) + i.valor);
  const nomes = Object.keys(por).filter(c => por[c] > 0).sort((a, b) => por[b] - por[a]);

  let donutHtml = "";
  if (totalGastosReais > 0) {
    const gastosCats = Object.entries(por).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    let off = 0, segs = "", legs = "";
    gastosCats.forEach(([c, v], idx) => {
      const pct = (v / totalGastosReais) * 100;
      const cor = (ICONS[c] || ICONS.Outros)[0];
      segs += `<circle cx="18" cy="18" r="14" fill="none" stroke="${cor}" stroke-width="5.2" stroke-dasharray="${pct.toFixed(2)} ${(100 - pct).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" pathLength="100"/>`;
      off += pct;
      if (idx < 4) legs += `<div><span><i style="background:${cor}"></i>${c}</span><b>${Math.round(pct)}%</b></div>`;
    });
    donutHtml = `<div class="donut-wrap"><svg class="donut-svg" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="none" stroke="var(--soft)" stroke-width="5.2"/>${segs}</svg><div class="donut-leg">${legs}</div></div>`;
  }

  $("cats").innerHTML = nomes.length
    ? donutHtml + nomes.map(c => {
        const v = por[c] || 0, pct = totalGastosReais ? v / totalGastosReais : 0;
        return `<div class='cat'><div class='l'><span>${icon("out", c)} ${c}</span><b class='num'>${brl(v)}</b></div><div class='bar'><i style='width:${Math.min(100, Math.round(pct * 100))}%;background:var(--out)'></i></div></div>`;
      }).join("")
    : `<div style="color:var(--mute);text-align:center">Nenhum gasto neste mês ainda.</div>`;

  /* Lista de lançamentos com filtro por tipo e busca */
  const qLanc = buscaLancTxt.trim().toLowerCase();
  const vis = mes.filter(i => {
    if (filtroTipo === "sv" && i.tipo !== "sv" && i.tipo !== "rs") return false;
    if (filtroTipo !== "all" && filtroTipo !== "sv" && i.tipo !== filtroTipo) return false;
    if (qLanc) {
      const cObj = i.cardId ? cardById(i.cardId) : null;
      const hay = ((i.desc || "") + " " + i.cat + " " + (i.parc || "") + " " + (cObj ? cObj.nome : "")).toLowerCase();
      if (!hay.includes(qLanc)) return false;
    }
    return true;
  });

  if (!vis.length) {
    $("lista").innerHTML = `<div class="empty">${mes.length ? "Nenhum lançamento encontrado com esse filtro." : "Nada por aqui.<br>Toque em “Adicionar” para registrar o primeiro."}</div>`;
    return;
  }

  let html = "", last = "";
  vis.forEach(i => {
    if (i.data !== last) {
      last = i.data;
      const d = new Date(i.data + "T12:00:00");
      html += `<div class="day">${d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "short" })}</div>`;
    }
    const isCardCompra = i.tipo === "out" && !!i.cardId;
    const isFaturaPag = i.tipo === "out" && !!i.faturaCardId;
    const itemAgendado = !isItemAtivoNoSaldo(i, hojeStr);
    const fatPagaStatus = isCardCompra ? !!faturaPagamentoItem(i.cardId, i.data.slice(0, 7)) : false;
    const cls = (i.tipo === "rs" || isCardCompra) ? "cc-pend" : i.tipo;
    const pref = i.tipo === "in" ? "+ " : (i.tipo === "sv" || i.tipo === "rs" || isCardCompra) ? "" : "− ";
    const cObj = i.cardId ? cardById(i.cardId) : null;
    const dtCurta = i.data ? i.data.slice(8, 10) + "/" + i.data.slice(5, 7) : "";
    const tagCartao = cObj
      ? ` <em class="pc">${esc(cObj.nome)}</em> <em class="pc ${fatPagaStatus ? "fatura-paga" : "fatura-pend"}">${fatPagaStatus ? "fatura paga" : "na fatura"}</em>`
      : (isFaturaPag ? ` <em class="pc fatura-paga">fatura paga</em>` : "");
    const tagAgendado = itemAgendado ? ` <em class="pc agendado">${i.tipo === "in" ? "entra" : "sai"} dia ${dtCurta}</em>` : "";
    html += `<div class="item${itemAgendado ? " agendado" : ""}" data-edit="${i.id}"><div class="ico">${icon(i.tipo, isFaturaPag ? "Cartao" : i.cat)}</div><div class="t"><b>${esc(i.desc || i.cat)}${tagCartao}${tagAgendado}${i.parc ? ` <em class="pc">${i.parc}</em>` : ""}${i.fid ? ` <em class="pc">fixo</em>` : ""}${i.tipo === "rs" ? ` <em class="pc">resgate</em>` : ""}${i.tipo === "sv" ? ` <em class="pc">guardado</em>` : ""}</b><span>${isFaturaPag ? "Pagamento total da fatura" : i.cat}${cObj ? ` · venc. dia ${cObj.diaVenc}` : ""}</span></div><div class="val num ${cls}">${pref}${brl(i.valor)}</div><button class="del" data-id="${i.id}" aria-label="Apagar">×</button></div>`;
  });
  $("lista").innerHTML = html;
}

$("faturaFechar").onclick = () => $("dlgFatura").close();
$("faturaBody").onclick = e => {
  const payBtn = e.target.closest("#btnPagarFatura");
  if (payBtn) {
    pagarFaturaCartao(payBtn.dataset.card, mkey());
    return;
  }
  const undoBtn = e.target.closest("#btnDesfazerFatura");
  if (undoBtn) {
    desfazerPagamentoFatura(undoBtn.dataset.card, mkey());
  }
};

/* Modal de lançamento */
function selectCat(name, isManual = false) {
  if (isManual) catManual = true;
  $("cat").value = name;
  $("catVal").innerHTML = `${icon(tipo, name).replace("<svg ", '<svg class="ic" ')}<span>${esc(name)}</span>`;
  document.querySelectorAll("#catMenu .cat-opt").forEach(b => b.classList.toggle("on", b.dataset.v === name));
  atualizarAmostraResgate();
}

function selectCartao(cardId) {
  if (!$("cartaoSel")) return;
  $("cartaoSel").value = cardId || "";
  const cObj = cardId ? cardById(cardId) : null;
  if (cObj) {
    $("cartaoVal").innerHTML = `${icon("out", "Cartao").replace("<svg ", '<svg class="ic" ')}<span>${esc(cObj.nome)} · vence dia ${cObj.diaVenc}</span>`;
  } else {
    $("cartaoVal").innerHTML = `${icon("out", "Avista").replace("<svg ", '<svg class="ic" ')}<span>À vista / Pix / Débito</span>`;
  }
  document.querySelectorAll("#cartaoMenu .cat-opt").forEach(b => b.classList.toggle("on", b.dataset.v === (cardId || "")));
  hint();
}

function popularSelectCartoes(selectedId) {
  const box = $("cartaoSelectBox");
  const menu = $("cartaoMenu");
  if (!box || !menu) return;
  if (tipo !== "out") {
    box.style.display = "none";
    $("cartaoSel").value = "";
    menu.innerHTML = "";
    return;
  }
  box.style.display = "";
  const chkSvg = `<svg class="chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const addCardItem = `<button type="button" class="cat-opt" data-v="__novo__" role="option"><span class="co-l">${icon("out", "Cartao").replace("<svg ", '<svg class="ic" ')}<span>+ Cadastrar novo cartão...</span></span></button>`;
  menu.innerHTML = `<button type="button" class="cat-opt" data-v="" role="option"><span class="co-l">${icon("out", "Avista").replace("<svg ", '<svg class="ic" ')}<span>À vista / Pix / Débito</span></span>${chkSvg}</button>`
    + cartoes.map(c => `<button type="button" class="cat-opt" data-v="${c.id}" role="option"><span class="co-l">${icon("out", "Cartao").replace("<svg ", '<svg class="ic" ')}<span>${esc(c.nome)} · vence dia ${c.diaVenc}</span></span>${chkSvg}</button>`).join("")
    + addCardItem;
  selectCartao(selectedId || "");
  $("cartaoDd").classList.remove("open");
  $("cartaoBtn").setAttribute("aria-expanded", "false");
}

function atualizarAmostraResgate() {
  const box = $("rsAvailBox");
  if (!box) return;
  if (tipo !== "rs") {
    box.style.display = "none";
    return;
  }
  box.style.display = "";
  const g = getTotaisGuardados();
  const catAtual = $("cat") ? $("cat").value : "Reserva";
  const dispCat = catAtual === "Investimento" ? g.investimento : g.reserva;
  const v = parseFloat(($("valor").value || "").replace(/\./g, "").replace(",", ".")) || 0;

  $("rsAvailVal").textContent = `${brl(g.total)} (${catAtual}: ${brl(dispCat)})`;
  const subEl = $("rsAvailSub");
  if (v > 0) {
    const restTotal = Math.max(0, Math.round((g.total - v) * 100) / 100);
    const restCat = Math.max(0, Math.round((dispCat - v) * 100) / 100);
    if (v > dispCat) {
      subEl.className = "rs-avail-sub warn";
      subEl.textContent = `Atenção: valor maior que o disponível em ${catAtual} (${brl(dispCat)}). Restará ${brl(restTotal)} no total.`;
    } else {
      subEl.className = "rs-avail-sub";
      subEl.textContent = `Após resgatar ${brl(v)}: restará ${brl(restCat)} em ${catAtual} · Total guardado: ${brl(restTotal)}`;
    }
  } else {
    subEl.className = "rs-avail-sub";
    subEl.textContent = `Reserva: ${brl(g.reserva)} · Investimento: ${brl(g.investimento)}`;
  }
}

function setTipo(t) {
  tipo = t;
  catManual = false;
  $("tGasto").classList.toggle("on", t === "out");
  $("tEntrada").classList.toggle("on", t === "in");
  $("tGuardar").classList.toggle("on", t === "sv");
  $("tResgatar").classList.toggle("on", t === "rs");
  const list = catsOf(t);
  $("catMenu").innerHTML = list.map(c => `<button type="button" class="cat-opt" data-v="${c[1]}" role="option"><span class="co-l">${icon(t, c[1]).replace("<svg ", '<svg class="ic" ')}<span>${c[1]}</span></span><svg class="chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>`).join("");
  const autoCat = detectarCategoriaAuto($("desc").value, t);
  selectCat(autoCat || defaultCatOf(t), false);
  $("catDd").classList.remove("open");
  $("catBtn").setAttribute("aria-expanded", "false");
  $("parcBox").style.display = t === "out" ? "" : "none";
  if ($("parcLbl")) {
    $("parcLbl").textContent = editId ? "Parcelas (altere para corrigir o parcelamento)" : "Parcelas (deixe vazio se for à vista)";
  }
  popularSelectCartoes($("cartaoSel") ? $("cartaoSel").value : "");
  $("descLbl").textContent = t === "sv" ? "Onde foi investido/guardado?" : t === "rs" ? "De onde foi resgatado?" : "O que foi?";
  $("desc").placeholder = t === "sv" ? "Ex.: Caixinha Nubank, Tesouro Selic, CDB" : t === "rs" ? "Ex.: Resgate emergência, Caixinha" : "Ex.: almoço, uber, salário";
  atualizarAmostraResgate();
}

$("catBtn").onclick = e => {
  e.stopPropagation();
  if ($("cartaoDd")) {
    $("cartaoDd").classList.remove("open");
    $("cartaoBtn").setAttribute("aria-expanded", "false");
  }
  const o = $("catDd").classList.toggle("open");
  $("catBtn").setAttribute("aria-expanded", o ? "true" : "false");
};
$("catMenu").onclick = e => {
  const b = e.target.closest(".cat-opt");
  if (!b) return;
  selectCat(b.dataset.v, true);
  $("catDd").classList.remove("open");
  $("catBtn").setAttribute("aria-expanded", "false");
};

if ($("cartaoBtn")) {
  $("cartaoBtn").onclick = e => {
    e.stopPropagation();
    $("catDd").classList.remove("open");
    $("catBtn").setAttribute("aria-expanded", "false");
    const o = $("cartaoDd").classList.toggle("open");
    $("cartaoBtn").setAttribute("aria-expanded", o ? "true" : "false");
  };
}
if ($("cartaoMenu")) {
  $("cartaoMenu").onclick = e => {
    const b = e.target.closest(".cat-opt");
    if (!b) return;
    $("cartaoDd").classList.remove("open");
    $("cartaoBtn").setAttribute("aria-expanded", "false");
    if (b.dataset.v === "__novo__") {
      abrirQuickCardModal();
      return;
    }
    selectCartao(b.dataset.v);
  };
}

/* Cadastro rápido de cartão sem perder os dados da compra em preenchimento */
function abrirQuickCardModal() {
  if (!$("dlgQuickCard")) return;
  $("qcNome").value = "";
  $("qcFech").value = "";
  $("qcVenc").value = "10";
  $("qcNome").style.borderColor = "";
  $("dlgQuickCard").showModal();
  setTimeout(() => $("qcNome").focus(), 50);
}

if ($("qcCancelar")) {
  $("qcCancelar").onclick = () => $("dlgQuickCard").close();
}

if ($("qcSalvar")) {
  $("qcSalvar").onclick = () => {
    const nome = ($("qcNome").value || "").trim();
    const rawFech = parseInt($("qcFech")?.value, 10);
    const diaFech = rawFech >= 1 && rawFech <= 31 ? rawFech : 0;
    const diaVenc = Math.min(31, Math.max(1, parseInt($("qcVenc").value, 10) || 10));
    if (!nome) {
      $("qcNome").style.borderColor = "var(--out)";
      $("qcNome").focus();
      return;
    }
    const novoCard = { id: "c" + Date.now(), nome, diaVenc, ...(diaFech ? { diaFech } : {}) };
    cartoes.push(novoCard);
    save();
    $("dlgQuickCard").close();
    popularSelectCartoes(novoCard.id);
    showToast(`Cartão ${nome} cadastrado e selecionado`);
  };
}

$("dlg").addEventListener("click", e => {
  if (!e.target.closest("#catDd")) {
    $("catDd").classList.remove("open");
    $("catBtn").setAttribute("aria-expanded", "false");
  }
  if (!e.target.closest("#cartaoDd") && $("cartaoDd")) {
    $("cartaoDd").classList.remove("open");
    $("cartaoBtn").setAttribute("aria-expanded", "false");
  }
});

$("desc").oninput = () => {
  if (catManual) return;
  const sug = detectarCategoriaAuto($("desc").value, tipo);
  if (sug && sug !== $("cat").value) {
    selectCat(sug, false);
  }
};

function parseParcelas() {
  const raw = ($("parc").value || "").replace(/\D/g, "");
  if (!raw) return 1;
  const n = parseInt(raw, 10);
  return n >= 1 ? n : 1;
}

function getGrupoParcelas(item) {
  if (!item || !item.parc || !String(item.parc).includes("/")) return null;
  const [idxStr, totStr] = String(item.parc).split("/");
  const idx = parseInt(idxStr, 10);
  const tot = parseInt(totStr, 10);
  if (!(idx >= 1 && tot > 1)) return null;
  const baseGid = item.gid || (item.id - (idx - 1));
  const grupo = items
    .filter(x => x.tipo === item.tipo && x.parc && String(x.parc).endsWith("/" + tot) && ((x.gid && x.gid === baseGid) || (!x.gid && x.id >= baseGid && x.id < baseGid + tot && (x.desc || "") === (item.desc || "") && x.cat === item.cat)))
    .sort((a, b) => parseInt(a.parc, 10) - parseInt(b.parc, 10));
  return grupo.length >= 2 ? grupo : null;
}

function hint() {
  const n = parseParcelas();
  const v = parseFloat($("valor").value.replace(/\./g, "").replace(",", ".")) || 0;
  const cid = $("cartaoSel") ? $("cartaoSel").value : "";
  const cObj = cid ? cardById(cid) : null;
  const baseData = ($("data") && $("data").value) || hoje();
  let txt = n > 1 && v > 0 ? n + "x de " + brl(v / n) + " (1 por mês)" : "";
  if (cObj) {
    const fKey = faturaMesKey(baseData, cObj);
    const virouMes = fKey > baseData.slice(0, 7);
    const fParts = fKey.split("-").map(Number);
    const fMesNome = MESES[fParts[1] - 1].toLowerCase() + "/" + String(fParts[0]).slice(2);
    if (virouMes) {
      txt += (txt ? " · " : "") + `Já fechou (dia ${cObj.diaFech}) → vai para fatura de ${fMesNome} (não desconta do saldo agora)`;
    } else {
      txt += (txt ? " · " : "") + `Vai para fatura ${cObj.nome} de ${fMesNome} (não desconta do saldo agora)`;
    }
  }
  $("parcHint").textContent = txt;
}
$("parc").oninput = () => {
  $("parc").value = $("parc").value.replace(/\D/g, "");
  hint();
};
$("valor").oninput = () => {
  hint();
  atualizarAmostraResgate();
};
$("data").oninput = hint;
$("tGasto").onclick = () => setTipo("out");
$("tEntrada").onclick = () => setTipo("in");
$("tGuardar").onclick = () => setTipo("sv");
$("tResgatar").onclick = () => setTipo("rs");

function abrirDlg(t, item) {
  editId = item ? item.id : null;
  setTipo(item ? item.tipo : t);
  const editNote = $("editParcNote");
  if (item) {
    const grupo = getGrupoParcelas(item);
    if (grupo && item.tipo === "out") {
      const totalCompra = Math.round(grupo.reduce((s, x) => s + x.valor, 0) * 100) / 100;
      const totParcelas = parseInt(String(item.parc).split("/")[1], 10);
      $("valor").value = totalCompra.toFixed(2).replace(".", ",");
      $("parc").value = String(totParcelas);
      $("data").value = grupo[0].data;
    } else {
      $("valor").value = item.valor.toFixed(2).replace(".", ",");
      $("parc").value = item.parc ? String(item.parc).split("/")[1] || "" : "";
      $("data").value = item.data;
    }
    $("desc").value = item.desc || "";
    selectCat(item.cat, true);
    popularSelectCartoes(item.cardId || "");
    $("salvar").textContent = "Salvar alterações";
    if (editNote) {
      editNote.style.display = item.parc ? "" : "none";
      editNote.textContent = item.parc
        ? `Compra parcelada (${item.parc}). Você pode corrigir o valor total, a quantidade de parcelas ou a descrição.`
        : "";
    }
  } else {
    $("valor").value = "";
    $("desc").value = "";
    $("parc").value = "";
    $("data").value = hoje();
    popularSelectCartoes("");
    $("salvar").textContent = "Salvar";
    if (editNote) editNote.style.display = "none";
  }
  hint();
  atualizarAmostraResgate();
  $("dlg").showModal();
  setTimeout(() => $("valor").focus(), 50);
}

$("abrir").onclick = () => abrirDlg("out");
if ($("reserva")) {
  $("reserva").onclick = e => {
    if (e.target.closest("#guardar")) abrirDlg("sv");
    else if (e.target.closest("#resgatar")) abrirDlg("rs");
  };
}
$("fechar").onclick = () => {
  $("catDd").classList.remove("open");
  if ($("cartaoDd")) $("cartaoDd").classList.remove("open");
  editId = null;
  $("dlg").close();
};

function criarParcelasOuItem({ v, desc, cat, base, cardId, n }) {
  const cObjSave = cardId ? cardById(cardId) : null;
  const faturaInicialKey = (tipo === "out" && cObjSave) ? faturaMesKey(base, cObjSave) : base.slice(0, 7);
  const virouFatura = faturaInicialKey > base.slice(0, 7);
  const faturaParts = faturaInicialKey.split("-").map(Number);

  const gid = Date.now();
  const cents = Math.round(v * 100), each = Math.floor(cents / n);
  for (let k = 0; k < n; k++) {
    const d0 = new Date(base + "T12:00:00"), dia = d0.getDate();
    const d = new Date(faturaParts[0], faturaParts[1] - 1 + k, 1);
    const maxDiaMes = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const diaItem = virouFatura ? Math.min(cObjSave.diaVenc || 10, maxDiaMes) : Math.min(dia, maxDiaMes);
    const itemMesKey = d.getFullYear() + "-" + pad(d.getMonth() + 1);
    const c = k === n - 1 ? cents - each * (n - 1) : each;
    const itemVal = c / 100;
    const novoItem = {
      id: gid + k,
      ...(n > 1 ? { gid } : {}),
      tipo,
      valor: itemVal,
      desc,
      cat,
      data: itemMesKey + "-" + pad(diaItem),
      ...(tipo === "out" ? { metodo: cardId ? "credito" : "debito" } : {}),
      ...(cardId ? { cardId } : {}),
      ...(n > 1 ? { parc: (k + 1) + "/" + n } : {})
    };
    items.push(novoItem);
    espelharNoBlocoDeNotas(itemMesKey, formatarLinhaNota(novoItem));
  }
  return { faturaParts, virouFatura, cObjSave };
}

$("salvar").onclick = () => {
  const v = parseFloat($("valor").value.replace(/\./g, "").replace(",", "."));
  if (!v || v <= 0) {
    $("valor").focus();
    $("valor").style.borderColor = "var(--out)";
    return;
  }
  $("valor").style.borderColor = "";
  const base = $("data").value || hoje();
  const desc = $("desc").value.trim();
  const cat = $("cat").value || defaultCatOf(tipo);
  const cardId = (tipo === "out" && $("cartaoSel")) ? $("cartaoSel").value : "";
  const n = tipo === "out" ? parseParcelas() : 1;

  if (editId !== null) {
    const idx = items.findIndex(i => i.id === editId);
    if (idx > -1) {
      const orig = items[idx];
      const grupo = getGrupoParcelas(orig);
      if (tipo === "out" && (grupo || n > 1)) {
        const paraRemover = grupo || [orig];
        paraRemover.forEach(x => removerLinhaDoBlocoDeNotas(x));
        const idsRemover = new Set(paraRemover.map(x => x.id));
        items = items.filter(x => !idsRemover.has(x.id));
        const { faturaParts } = criarParcelasOuItem({ v, desc, cat, base, cardId, n });
        editId = null;
        save();
        $("dlg").close();
        render();
        showToast(n > 1 ? `Parcelamento atualizado para ${n}x` : "Lançamento atualizado");
        return;
      }

      removerLinhaDoBlocoDeNotas(orig);
      const upd = { ...orig, tipo, valor: Math.round(v * 100) / 100, desc, cat, data: base };
      delete upd.parc;
      delete upd.gid;
      if (cardId) {
        upd.cardId = cardId;
        upd.metodo = "credito";
      } else {
        delete upd.cardId;
        if (tipo === "out") upd.metodo = "debito";
        else delete upd.metodo;
      }
      delete upd.somaSaldo;
      items[idx] = upd;
      espelharNoBlocoDeNotas(base.slice(0, 7), formatarLinhaNota(upd));
    }
    editId = null;
    save();
    $("dlg").close();
    const d0 = new Date(base + "T12:00:00");
    ref = new Date(d0.getFullYear(), d0.getMonth(), 1);
    render();
    showToast("Lançamento atualizado");
    return;
  }

  const gAntes = tipo === "rs" ? getTotaisGuardados() : null;
  const { faturaParts, virouFatura, cObjSave } = criarParcelasOuItem({
    v,
    desc,
    cat,
    base,
    cardId,
    n
  });
  save();
  $("dlg").close();
  render();

  if (tipo === "rs") {
    const gDepois = getTotaisGuardados();
    showToast(`Resgatado ${brl(v)} · Restou ${brl(gDepois.total)} guardado`);
  } else if (tipo === "in" && cat === "Presente" && base > hoje()) {
    const dtFmt = base.split("-").reverse().join("/");
    showToast(`Presente agendado · entra no saldo em ${dtFmt}`);
  } else if (tipo === "out" && cat === "Pagamentos agendados" && base > hoje()) {
    const dtFmt = base.split("-").reverse().join("/");
    showToast(`Pagamento agendado · sai do saldo em ${dtFmt}`);
  } else if (virouFatura) {
    const mesFatNome = MESES[faturaParts[1] - 1].toLowerCase() + "/" + String(faturaParts[0]).slice(2);
    showToast(`Fatura fechada · adicionado na fatura de ${mesFatNome}`);
  } else if (cObjSave) {
    showToast(n > 1 ? `Parcelado em ${n}x adicionado na fatura` : `Adicionado na fatura ${cObjSave.nome}`);
  } else {
    showToast(n > 1 ? `Parcelado em ${n}x salvo` : "Lançamento salvo");
  }
};

$("lista").onclick = e => {
  const b = e.target.closest(".del");
  if (b) {
    if (b.classList.contains("ask")) {
      const alvo = items.find(i => String(i.id) === b.dataset.id);
      if (alvo) removerLinhaDoBlocoDeNotas(alvo);
      items = items.filter(i => String(i.id) !== b.dataset.id);
      save();
      render();
      showToast("Lançamento e nota apagados");
      return;
    }
    b.classList.add("ask");
    b.textContent = "Apagar?";
    setTimeout(() => {
      if (b.isConnected) {
        b.classList.remove("ask");
        b.textContent = "×";
      }
    }, 3000);
    return;
  }
  const card = e.target.closest(".item[data-edit]");
  if (card) {
    const it = items.find(i => String(i.id) === card.dataset.edit);
    if (it && it.faturaCardId) {
      abrirFaturaModal(it.faturaCardId);
      return;
    }
    if (it) abrirDlg(it.tipo, it);
  }
};

/* Filtros e busca de Lançamentos */
$("buscaLanc").oninput = e => {
  buscaLancTxt = e.target.value || "";
  render();
};
$("fltPills").onclick = e => {
  const b = e.target.closest("button[data-f]");
  if (!b) return;
  filtroTipo = b.dataset.f;
  document.querySelectorAll("#fltPills button").forEach(x => x.classList.toggle("on", x === b));
  render();
};

$("prev").onclick = () => { ref.setMonth(ref.getMonth() - 1); render(); };
$("next").onclick = () => { ref.setMonth(ref.getMonth() + 1); render(); };

/* Bloco de notas (caderno livre com destaque verde/vermelho + busca nas anotações) */
const ta = $("notas");
const hl = $("notasHl");

function classificarLinhaNota(linha) {
  const t = linha.trim();
  if (!t) return "";
  const n = norm(t);
  const temValor = /r\$\s*\d|\b\d+[.,]\d{2}\b/.test(n);
  if (
    t.startsWith("+") ||
    n.startsWith("resgate:") ||
    n.includes("+ extra") ||
    /\b(salario|salário|entrada|recebi|recebido|presente|extra|freela|reembolso|cashback)\b/.test(n)
  ) {
    return "nl-in";
  }
  if (
    t.startsWith("-") ||
    t.startsWith("−") ||
    n.startsWith("guardado:") ||
    temValor
  ) {
    return "nl-out";
  }
  return "";
}

function formatarLinhaNotaHtml(linha) {
  const cls = classificarLinhaNota(linha);
  if (!linha) return " ";
  if (!cls) return `<span class="nl-txt">${esc(linha)}</span>`;

  // Separa prefixo opcional (+ / - / −), nome/descrição (cor normal) e valor monetário (verde ou vermelho)
  const m = linha.match(/^(\s*[+−-]?\s*)(.*?)(\s*(?:—|-|–|:)?\s*(?:R\$\s*)?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\d{1,2})?\s*)$/i);
  if (m && m[2].trim()) {
    const pref = m[1];
    const nome = m[2];
    const valPart = m[3];
    const valMatch = valPart.match(/^(\s*(?:—|-|–|:)?\s*)((?:R\$\s*)?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\d{1,2})?\s*)$/i);
    if (valMatch) {
      const sinal = pref.trim() ? `<span class="${cls}">${esc(pref)}</span>` : esc(pref);
      return `${sinal}<span class="nl-txt">${esc(nome)}</span>${esc(valMatch[1])}<span class="${cls}">${esc(valMatch[2])}</span>`;
    }
    return `<span class="nl-txt">${esc(pref + nome)}</span><span class="${cls}">${esc(valPart)}</span>`;
  }
  return `<span class="${cls}">${esc(linha)}</span>`;
}

function renderNotasHighlight() {
  if (!hl || !ta) return;
  const linhas = (ta.value || "").split("\n");
  hl.innerHTML = linhas.map(l => formatarLinhaNotaHtml(l)).join("\n") + ((ta.value || "").endsWith("\n") ? "\n " : "");
  hl.scrollTop = ta.scrollTop;
}

if (ta && hl) {
  ta.addEventListener("scroll", () => { hl.scrollTop = ta.scrollTop; });
}

function renderBuscaNotas() {
  const q = ($("buscaNotas").value || "").trim().toLowerCase();
  if (!q) { $("notasBuscaRes").innerHTML = ""; return; }
  const hits = [], seenKeys = new Set();
  const addLines = (mk, txt) => {
    String(txt || "").split("\n").map(l => l.trim()).filter(Boolean).forEach(line => {
      if (line.toLowerCase().includes(q)) hits.push({ line, mesKey: mk });
    });
  };
  if (notasMes) {
    seenKeys.add(notasMes);
    addLines(notasMes, ta.value);
  }
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith("notas:")) continue;
      const mk = k.slice(6);
      if (seenKeys.has(mk)) continue;
      seenKeys.add(mk);
      addLines(mk, localStorage.getItem(k) || "");
    }
  } catch (e) {}

  if (!hits.length) {
    $("notasBuscaRes").innerHTML = `<div class="nl bad" style="margin-bottom:10px">Nada encontrado para “${esc($("buscaNotas").value.trim())}” nas anotações.</div>`;
    return;
  }
  const fmtMes = mk => {
    const p = mk.split("-");
    return p.length === 2 ? MESES[+p[1] - 1].toLowerCase() + "/" + p[0].slice(2) : mk;
  };
  $("notasBuscaRes").innerHTML = `<div style="background:var(--soft);border-radius:16px;padding:10px 12px;margin-bottom:12px">`
    + hits.map(x => {
        return `<div class="nl"><span>${formatarLinhaNotaHtml(x.line)}</span><small>• ${fmtMes(x.mesKey)}</small></div>`;
      }).join("")
    + `</div>`;
}
$("buscaNotas").oninput = renderBuscaNotas;

ta.oninput = () => {
  try {
    localStorage.setItem("notas:" + notasMes, ta.value);
    localStorage.setItem("t_local", String(Date.now()));
  } catch (e) {}
  renderNotasHighlight();
  renderBuscaNotas();
};

$("limpar").onclick = () => {
  if ($("limpar").dataset.ask) {
    ta.value = "";
    try {
      localStorage.setItem("notas:" + notasMes, "");
      localStorage.setItem("t_local", String(Date.now()));
    } catch (e) {}
    renderNotasHighlight();
    $("notasBuscaRes").innerHTML = "";
    delete $("limpar").dataset.ask;
    $("limpar").textContent = "Limpar bloco";
    showToast("Bloco limpo");
    return;
  }
  $("limpar").dataset.ask = 1;
  $("limpar").textContent = "Tem certeza? Toque de novo";
  setTimeout(() => {
    delete $("limpar").dataset.ask;
    $("limpar").textContent = "Limpar bloco";
  }, 3000);
};

/* Alternância entre Bloco de notas (histórico) e Anotações livres no mesmo card */
let modoNotasLivres = false;
function aplicarModoNotas(livre) {
  modoNotasLivres = !!livre;
  if ($("notasModoHistorico")) $("notasModoHistorico").style.display = modoNotasLivres ? "none" : "";
  if ($("notasModoLivres")) $("notasModoLivres").style.display = modoNotasLivres ? "" : "none";
  if ($("notasSecTitle")) $("notasSecTitle").textContent = modoNotasLivres ? "Anotações livres" : "Bloco de notas";
  if ($("toggleNotasMode")) {
    $("toggleNotasMode").textContent = modoNotasLivres ? "← Bloco de notas" : "Anotações livres →";
    $("toggleNotasMode").setAttribute("aria-label", modoNotasLivres ? "Voltar para o bloco de notas" : "Alternar para anotações livres");
  }
}

if ($("toggleNotasMode")) {
  $("toggleNotasMode").onclick = e => {
    e.stopPropagation();
    const wrap = $("toggleNotasMode").closest(".sec-wrap");
    if (wrap && wrap.classList.contains("collapsed")) {
      toggleSecao(wrap);
    }
    aplicarModoNotas(!modoNotasLivres);
    if (modoNotasLivres && $("notasLivres")) {
      setTimeout(() => $("notasLivres").focus(), 30);
    }
  };
}

/* Anotações livres (independente dos lançamentos) */
const taLivres = $("notasLivres");
if (taLivres) {
  try {
    taLivres.value = localStorage.getItem("notas_livres") || "";
  } catch (e) {}
  taLivres.oninput = () => {
    try {
      localStorage.setItem("notas_livres", taLivres.value);
      localStorage.setItem("t_local", String(Date.now()));
    } catch (e) {}
  };
}

if ($("limparLivres") && taLivres) {
  $("limparLivres").onclick = () => {
    if ($("limparLivres").dataset.ask) {
      taLivres.value = "";
      try {
        localStorage.setItem("notas_livres", "");
        localStorage.setItem("t_local", String(Date.now()));
      } catch (e) {}
      delete $("limparLivres").dataset.ask;
      $("limparLivres").textContent = "Limpar anotações";
      showToast("Anotações livres limpas");
      return;
    }
    $("limparLivres").dataset.ask = 1;
    $("limparLivres").textContent = "Tem certeza? Toque de novo";
    setTimeout(() => {
      delete $("limparLivres").dataset.ask;
      $("limparLivres").textContent = "Limpar anotações";
    }, 3000);
  };
}

/* Modais de Atalhos: Resumo, Salário, Cartões, Metas, Fixos e Backup */
const salarioAtual = () => fixos.find(f => f.salario && !f.fim);
function mesAnterior(k) {
  const p = k.split("-").map(Number), d = new Date(p[0], p[1] - 2, 1);
  return d.getFullYear() + "-" + pad(d.getMonth() + 1);
}
function mesSeguinte(k) {
  const p = k.split("-").map(Number), d = new Date(p[0], p[1], 1);
  return d.getFullYear() + "-" + pad(d.getMonth() + 1);
}
function encerrarSalario(k) {
  const s = salarioAtual();
  if (!s) return;
  items = items.filter(i => !(i.fid === s.id && i.data.slice(0, 7) >= k));
  if (s.inicio >= k) fixos = fixos.filter(f => f.id !== s.id);
  else s.fim = mesAnterior(k);
}

function salarioHTML() {
  const s = salarioAtual();
  return `<p class='aj-p'>Entra automaticamente todo mês como receita a partir do mês atual.</p>`
    + (s ? `<div class='aj-card'><div class='aj-card-l'><div class='aj-ico'>${icon("in", "Salário")}</div><div><b>${brl(s.valor)}</b><small>Todo dia ${s.dia} do mês</small></div></div><button class='del' id='rmSal' aria-label='Remover'>×</button></div>` : `<div class='nl bad' style='margin-bottom:8px'>Nenhum salário cadastrado.</div>`)
    + `<div class='two'><div><label for='salv'>Valor</label><input id='salv' inputmode='decimal' placeholder='0,00' value='${s ? String(s.valor).replace(".", ",") : ""}'></div><div><label for='saldia'>Dia que recebe</label><input id='saldia' type='number' min='1' max='31' value='${s ? s.dia : 5}'></div></div><button class='save' id='salSalvar'>Salvar salário</button>`;
}

const CC_PALETTE = [
  "#7C3AED", // Roxo
  "#0284C7", // Azul
  "#D97706", // Âmbar
  "#0F5429", // Verde Control
  "#334155", // Grafite
  "#A40202", // Vermelho Control
  "#DB2777"  // Rosa
];

function cardCor(c, idx = 0) {
  if (c && c.cor && /^#[0-9a-f]{3,8}$/i.test(c.cor)) return c.cor;
  return CC_PALETTE[idx % CC_PALETTE.length];
}

function diasAteProximoDia(diaAlvo, diaHoje, mesDias) {
  const d = Math.min(mesDias, Math.max(1, diaAlvo));
  if (d >= diaHoje) return d - diaHoje;
  return (mesDias - diaHoje) + d;
}

function melhorCartaoHoje(lista) {
  if (!lista.length) return null;
  const now = new Date();
  const diaHoje = now.getDate();
  const mesDias = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  let melhor = null;
  let melhorScore = -1;
  lista.forEach(c => {
    const venc = Math.min(31, Math.max(1, +c.diaVenc || 10));
    const fech = c.diaFech ? Math.min(31, Math.max(1, +c.diaFech || 0)) : 0;
    let score = 0;
    if (fech > 0) {
      const passouFech = diaHoje >= fech;
      const dVenc = diasAteProximoDia(venc, diaHoje, mesDias);
      score = passouFech ? dVenc + 31 : dVenc;
    } else {
      score = diasAteProximoDia(venc, diaHoje, mesDias);
    }
    if (score > melhorScore) {
      melhorScore = score;
      melhor = c;
    }
  });
  return melhor;
}

function maskVal(txt, oculto) {
  return oculto ? "R$ ••••" : txt;
}

const CC_BRANDS = [
  { id: "mastercard", label: "Mastercard" },
  { id: "visa", label: "Visa" },
  { id: "elo", label: "Elo" },
  { id: "amex", label: "Amex" },
  { id: "hipercard", label: "Hipercard" }
];

function normCardTxt(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function detectarBandeira(nome) {
  const n = normCardTxt(nome);
  if (!n) return "";
  // Menção explícita da bandeira primeiro
  if (/\b(amex|american\s*express)\b/.test(n)) return "amex";
  if (/\b(hipercard|hiper)\b/.test(n)) return "hipercard";
  if (/\belo\b/.test(n)) return "elo";
  if (/\b(mastercard|master)\b/.test(n)) return "mastercard";
  if (/\bvisa\b/.test(n)) return "visa";
  // Bancos / emissores comuns no Brasil
  if (/\b(nubank|roxinho|inter|c6|c6bank|neon|picpay|pagbank|pagseguro|mercadopago|mercado\s*pago|will|digio|pan|original|bs2|bmg|btg|modal|stone|ton|cora|next)\b/.test(n) || /^nu\b/.test(n)) {
    return "mastercard";
  }
  if (/\b(bb|banco\s*do\s*brasil|ourocard|xp|rico|clear|itau|bradesco|santander|caixa|cef|sicoob|sicredi|banrisul|safra|bv|votorantim|porto\s*seguro|portoseguro|azul|smiles|latam|tap)\b/.test(n)) {
    return "visa";
  }
  return "";
}

function bandeiraSVG(bandeira, mini = false) {
  const b = String(bandeira || "").toLowerCase();
  const cls = mini ? "cc-br-svg mini" : "cc-br-svg";
  if (b === "mastercard") {
    return `<svg class="${cls}" viewBox="0 0 40 24" aria-label="Mastercard" role="img">
      <circle cx="15" cy="12" r="9.5" fill="#EB001B"/>
      <circle cx="25" cy="12" r="9.5" fill="#F79E1B"/>
      <path d="M20 4.35a9.48 9.48 0 0 1 0 15.3 9.48 9.48 0 0 1 0-15.3z" fill="#FF5F00"/>
    </svg>`;
  }
  if (b === "visa") {
    return `<svg class="${cls} visa" viewBox="0 0 48 20" aria-label="Visa" role="img">
      <text x="24" y="15.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-style="italic" font-size="16" letter-spacing="0.5" fill="#1434CB">VISA</text>
    </svg>`;
  }
  if (b === "elo") {
    return `<svg class="${cls} elo" viewBox="0 0 44 20" aria-label="Elo" role="img">
      <rect width="44" height="20" rx="4" fill="#111827"/>
      <circle cx="10.5" cy="10" r="4.5" fill="none" stroke="#FBBF24" stroke-width="2" stroke-dasharray="10 19"/>
      <circle cx="10.5" cy="10" r="4.5" fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="9 20" stroke-dashoffset="-10"/>
      <circle cx="10.5" cy="10" r="4.5" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="9 20" stroke-dashoffset="-19"/>
      <text x="28" y="14" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="11.5" fill="#FFFFFF">elo</text>
    </svg>`;
  }
  if (b === "amex") {
    return `<svg class="${cls} amex" viewBox="0 0 44 20" aria-label="Amex" role="img">
      <rect width="44" height="20" rx="3" fill="#016FD0"/>
      <text x="22" y="13.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="9.5" letter-spacing="0.4" fill="#FFFFFF">AMEX</text>
    </svg>`;
  }
  if (b === "hipercard") {
    return `<svg class="${cls} hiper" viewBox="0 0 54 20" aria-label="Hipercard" role="img">
      <rect width="54" height="20" rx="4" fill="#B3131B"/>
      <text x="27" y="13.2" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-style="italic" font-size="8.6" fill="#FFFFFF">Hipercard</text>
    </svg>`;
  }
  return "";
}


function cartoesHTML() {
  const editing = editCardId ? cardById(editCardId) : null;
  if (editCardId && !editing) editCardId = null;
  const key = mkey();
  const nextKey = mesSeguinte(key);
  const hojeStr = hoje();
  const diaHoje = +hojeStr.slice(8, 10);
  const mesAtualStr = hojeStr.slice(0, 7);
  let valoresOcultos = false;
  try { valoresOcultos = localStorage.getItem("hero_oculto") === "1"; } catch (e) {}

  const mesNome = ref.toLocaleDateString("pt-BR", { month: "long" });
  const mesCap = mesNome.charAt(0).toUpperCase() + mesNome.slice(1);
  const nextDate = new Date(+nextKey.slice(0, 4), +nextKey.slice(5, 7) - 1, 1);
  const nextMesAbrev = nextDate.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
  const nextMesCap = nextMesAbrev.charAt(0).toUpperCase() + nextMesAbrev.slice(1);

  const dadosLista = cartoes.map((c, idx) => {
    const d = dadosFaturaCartao(c, key);
    const dNext = dadosFaturaCartao(c, nextKey);
    const lim = Number(c.limite) > 0 ? Number(c.limite) : 0;
    const usado = d.total;
    const disp = lim > 0 ? Math.max(0, Math.round((lim - usado) * 100) / 100) : 0;
    const pct = lim > 0 ? Math.min(100, Math.round((usado / lim) * 1000) / 10) : 0;
    return { c, idx, d, dNext, lim, usado, disp, pct, cor: cardCor(c, idx) };
  });

  const melhor = melhorCartaoHoje(cartoes);
  const totalFaturas = Math.round(dadosLista.reduce((s, x) => s + x.d.total, 0) * 100) / 100;
  const qtdPagos = dadosLista.filter(x => x.d.paga && x.d.total > 0).length;
  const temLimite = dadosLista.some(x => x.lim > 0);
  const totalLimDisp = Math.round(dadosLista.reduce((s, x) => s + x.disp, 0) * 100) / 100;
  const totalLim = Math.round(dadosLista.reduce((s, x) => s + x.lim, 0) * 100) / 100;

  const eyeSvg = valoresOcultos
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;

  const summaryHtml = `<div class="cc-ov">
    <div class="cc-ov-head">
      <span>Visão geral · ${mesCap}</span>
      <button type="button" class="cc-eye" data-cc-eye="1" title="${valoresOcultos ? "Mostrar valores" : "Ocultar valores"}" aria-label="${valoresOcultos ? "Mostrar valores" : "Ocultar valores"}">${eyeSvg}</button>
    </div>
    <div class="cc-ov-grid">
      <div class="cc-ov-col">
        <small>Melhor cartão hoje <span class="cc-star">★</span></small>
        <b>${melhor ? esc(melhor.nome) : "—"}</b>
        <span>${melhor ? (melhor.diaFech ? `Fecha dia ${melhor.diaFech} · Melhor data de compra` : `Vence dia ${melhor.diaVenc}`) : "Adicione um cartão"}</span>
      </div>
      <div class="cc-ov-col">
        <small>Total em faturas</small>
        <b class="num">${maskVal(brl(totalFaturas), valoresOcultos)}</b>
        <span>${cartoes.length} ${cartoes.length === 1 ? "cartão ativo" : "cartões ativos"}${qtdPagos ? ` · ${qtdPagos} ${qtdPagos === 1 ? "paga" : "pagas"}` : ""}</span>
      </div>
      <div class="cc-ov-col">
        <small>${temLimite ? "Limite disponível total" : "Limite cadastrado"}</small>
        <b class="num cc-pos">${temLimite ? maskVal(brl(totalLimDisp), valoresOcultos) : "Não informado"}</b>
        <span>${temLimite ? `de ${maskVal(brl(totalLim), valoresOcultos)}` : "Edite um cartão para definir"}</span>
      </div>
    </div>
  </div>`;

  const addTile = `<button type="button" class="cc-add-tile" data-open-card-form="1">
    <span class="cc-add-plus">+</span>
    <b>Adicionar cartão</b>
    <small>Defina banco, cor, limite e vencimento</small>
  </button>`;

  const cardsHtml = dadosLista.map(({ c, d, dNext, lim, disp, pct, cor }) => {
    const isBest = melhor && melhor.id === c.id && key === mesAtualStr;
    const isEditing = editing && editing.id === c.id;
    const fechada = d.fech > 0 && key === mesAtualStr && diaHoje >= d.fech && diaHoje <= d.venc;
    let statusTxt = d.badgeTxt;
    if (d.paga) statusTxt = "Fatura paga ✓";
    else if (isBest && !fechada && d.fech > 0) statusTxt = `Melhor p/ hoje · Fecha dia ${d.fech}`;
    else if (d.fech > 0 && key === mesAtualStr && !fechada && d.fech - diaHoje > 0 && d.fech - diaHoje <= 7) {
      statusTxt = `Aberta · Fecha em ${d.fech - diaHoje} ${d.fech - diaHoje === 1 ? "dia" : "dias"}`;
    }

    const barCls = pct >= 90 ? "high" : (pct >= 70 ? "mid" : "low");
    const limitHtml = lim > 0
      ? `<div class="cc-limit-wrap">
          <div class="cc-bar"><i class="${barCls}" style="width:${pct}%"></i></div>
          <div class="cc-lim-meta">
            <span>${maskVal(brl(d.total), valoresOcultos)} de ${maskVal(brl(lim), valoresOcultos)} (${pct.toFixed(0)}%)</span>
            <b class="cc-pos">Livre: ${maskVal(brl(disp), valoresOcultos)}</b>
          </div>
        </div>`
      : `<div class="cc-lim-meta cc-lim-none"><span>Sem limite definido</span><button type="button" class="cc-link" data-sel-edit-card="${c.id}">Definir</button></div>`;

    const payBtn = d.total > 0
      ? (d.paga
          ? `<button type="button" class="cc-btn undo" data-undo-fatura="${c.id}" title="Desfazer pagamento da fatura">Paga ✓</button>`
          : `<button type="button" class="cc-btn pay" data-pay-fatura="${c.id}">Pagar</button>`)
      : "";

    const tlStep1 = d.paga ? "done" : (fechada ? "done" : "now");
    const tlStep2 = d.paga ? "done" : (fechada ? "now" : "");
    const tlStep3 = d.paga ? "done" : "";

    const timelineHtml = `<div class="cc-tl">
      <span class="cc-tl-step ${tlStep1}">● ${d.paga ? "Paga" : (fechada ? "Fechada" : "Aberta")}</span>
      <span class="cc-tl-line"></span>
      ${d.fech ? `<span class="cc-tl-step ${tlStep2}">Fecha ${d.fech}</span><span class="cc-tl-line"></span>` : ""}
      <span class="cc-tl-step ${tlStep3}">Vence ${d.venc}</span>
    </div>`;

    const nextHtml = dNext.total > 0
      ? `<div class="cc-next">Próx. mês (${nextMesCap}): <b class="num">${maskVal(brl(dNext.total), valoresOcultos)}</b></div>`
      : `<div class="cc-next mute">Próx. mês (${nextMesCap}): ${maskVal("R$ 0,00", valoresOcultos)}</div>`;

    return `<article class="cc-card${isEditing ? " editing" : ""}" style="--cc-color:${cor}">
      <div class="cc-card-top">
        <span class="cc-pill-name">${esc(c.nome)}</span>
        <div class="cc-top-right">
          ${(() => { const bd = c.bandeira || detectarBandeira(c.nome); return bd ? `<span class="cc-brand-badge" title="${bd.toUpperCase()}">${bandeiraSVG(bd)}</span>` : ""; })()}
          <span class="cc-pill-status ${d.badgeCls}">${esc(statusTxt)}</span>
        </div>
      </div>
      <div class="cc-card-body">
        <div class="cc-val-row">
          <div>
            <div class="cc-amount num${d.total > 0 && !d.paga ? " cc-neg" : ""}">${maskVal(brl(d.total), valoresOcultos)}</div>
            <div class="cc-sub">${d.paga ? "Fatura paga" : (d.total === 0 ? "Fatura zerada" : `Fatura atual · ${d.lancs.length} ${d.lancs.length === 1 ? "item" : "itens"}`)}</div>
          </div>
          <button type="button" class="cc-icon-btn" data-sel-edit-card="${c.id}" title="Editar cartão" aria-label="Editar cartão">✎</button>
        </div>
        ${nextHtml}
        ${timelineHtml}
        ${limitHtml}
      </div>
      <div class="cc-card-foot">
        <button type="button" class="cc-btn add" data-add-gasto-card="${c.id}">+ Gasto</button>
        ${payBtn}
        <button type="button" class="cc-btn" data-ver-fatura="${c.id}">Ver compras</button>
        <button type="button" class="del" data-rm-card="${c.id}" aria-label="Remover cartão" title="Remover cartão">×</button>
      </div>
    </article>`;
  }).join("");

  const formOpen = showCardForm || !!editing;
  const corSel = editing ? cardCor(editing, 0) : CC_PALETTE[cartoes.length % CC_PALETTE.length];
  const bandeiraSel = editing ? (editing.bandeira || detectarBandeira(editing.nome) || "") : "";
  const formHtml = formOpen
    ? `<div class="cc-form" id="ccFormBox">
        <div class="cc-form-head">
          <b>${editing ? `Editar cartão · ${esc(editing.nome)}` : "Novo cartão de crédito"}</b>
          <button type="button" class="cc-form-close" id="cancelEditCardBtn" aria-label="Fechar formulário">×</button>
        </div>
        <label for="ccNome">Nome do cartão</label>
        <input id="ccNome" placeholder="Ex.: Nubank, Inter, Itaú" autocomplete="off" value="${editing ? esc(editing.nome) : ""}">
        <div class="two">
          <div>
            <label for="ccLim">Limite total <small>(opcional)</small></label>
            <input id="ccLim" placeholder="Ex.: 3000,00" inputmode="decimal" value="${editing && Number(editing.limite) > 0 ? Number(editing.limite).toFixed(2).replace(".", ",") : ""}">
          </div>
          <div>
            <label for="ccVenc">Dia de vencimento</label>
            <input id="ccVenc" type="number" min="1" max="31" value="${editing ? editing.diaVenc : 10}" inputmode="numeric">
          </div>
        </div>
        <div class="two">
          <div>
            <label for="ccFech">Dia de fechamento <small>(opcional)</small></label>
            <input id="ccFech" type="number" min="1" max="31" placeholder="Ex.: 16" value="${editing && editing.diaFech ? editing.diaFech : ""}" inputmode="numeric">
          </div>
          <div>
            <label>Cor do cartão</label>
            <div class="cc-swatches" id="ccSwatches">
              ${CC_PALETTE.map(hex => `<button type="button" class="cc-sw${hex.toLowerCase() === corSel.toLowerCase() ? " on" : ""}" data-cc-cor="${hex}" style="background:${hex}" aria-label="Cor ${hex}"></button>`).join("")}
            </div>
            <input type="hidden" id="ccCor" value="${corSel}">
          </div>
        </div>
        <div class="cc-brand-field">
          <label>Bandeira <small id="ccBrandHint">(detectada pelo nome ou escolha abaixo)</small></label>
          <div class="cc-brands" id="ccBrands">
            ${CC_BRANDS.map(b => `<button type="button" class="cc-br-btn${bandeiraSel === b.id ? " on" : ""}" data-cc-brand="${b.id}" title="${b.label}">${bandeiraSVG(b.id, true)}<span>${b.label === "Mastercard" ? "Master" : b.label}</span></button>`).join("")}
            <button type="button" class="cc-br-btn none${!bandeiraSel ? " on" : ""}" data-cc-brand="" title="Sem bandeira">Sem</button>
          </div>
          <input type="hidden" id="ccBandeira" value="${bandeiraSel}" data-manual="${editing && editing.bandeira ? "1" : "0"}">
        </div>
        <button class="save" id="addCartaoBtn">${editing ? "Salvar alterações" : "Salvar cartão"}</button>
      </div>`
    : "";

  return summaryHtml
    + formHtml
    + `<div class="cc-grid">${addTile}${cardsHtml}</div>`;
}

function backupHTML() {
  return `<p class='aj-p'>Seus dados ficam salvos neste aparelho. Faça cópias de segurança regularmente para não perder nada.</p>`
    + `<div class='bk-list'>`
    + `<button type='button' class='bk-item pri' id='bkExpJson'><span class='bk-ic'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg></span><div><b>Baixar backup completo</b><span>Salva tudo em arquivo .json</span></div></button>`
    + `<button type='button' class='bk-item' id='bkExpCsv'><span class='bk-ic'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" x2="16" y1="13" y2="13"/><line x1="8" x2="16" y1="17" y2="17"/></svg></span><div><b>Exportar planilha</b><span>Abre no Excel ou Google Planilhas (.csv)</span></div></button>`
    + `<button type='button' class='bk-item' id='bkImpBtn'><span class='bk-ic'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg></span><div><b>Restaurar backup</b><span>Carrega um arquivo .json salvo antes</span></div></button>`
    + `</div><input type='file' id='bkFile' accept='.json,application/json' hidden><div class='hint' id='bkMsg' style='margin-top:12px'></div>`;
}

function resumoHTML() {
  const key = mkey(), prevKey = mesAnterior(key);
  const hojeStr = hoje();
  const mes = items.filter(i => i.data.startsWith(key));
  const prevMes = items.filter(i => i.data.startsWith(prevKey));
  const ent = mes
    .filter(i => isItemAtivoNoSaldo(i, hojeStr) && i.tipo === "in")
    .reduce((s, i) => s + i.valor, 0);
  const sai = mes.filter(i => isItemAtivoNoSaldo(i, hojeStr) && i.tipo === "out" && !i.cardId).reduce((s, i) => s + i.valor, 0);
  const saldo = ent - sai;
  const saiPrev = prevMes.filter(i => i.tipo === "out" && !i.cardId).reduce((s, i) => s + i.valor, 0);
  const svMes = mes.filter(i => i.tipo === "sv").reduce((s, i) => s + i.valor, 0) - mes.filter(i => i.tipo === "rs").reduce((s, i) => s + i.valor, 0);

  const por = {};
  mes.filter(i => i.tipo === "out" && !i.faturaCardId).forEach(i => por[i.cat] = (por[i.cat] || 0) + i.valor);
  const topCat = Object.entries(por).sort((a, b) => b[1] - a[1])[0];

  const alertasMeta = [];
  if (metaMensal > 0) {
    const pct = sai / metaMensal;
    if (pct > 1) alertasMeta.push({ cls: "over", txt: `Meta mensal: passou ${brl(sai - metaMensal)} do limite de ${brl(metaMensal)}`, pct: Math.round(pct * 100) + "%" });
    else if (pct >= 0.8) alertasMeta.push({ cls: "warn", txt: `Meta mensal: atingiu ${Math.round(pct * 100)}% do limite`, pct: brl(metaMensal - sai) + " livre" });
  }

  const mesNome = ref.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  const prevParts = prevKey.split("-").map(Number);
  const prevNome = new Date(prevParts[0], prevParts[1] - 1, 1).toLocaleDateString("pt-BR", { month: "long" });

  let statusCls = "ok", statusTitle = "No verde!", statusSub = `Sobrou ${brl(saldo)} no fechamento de ${mesNome}.`;
  if (ent === 0 && sai === 0) {
    statusCls = ""; statusTitle = "Mês sem movimentação"; statusSub = `Ainda não há entradas ou gastos registrados em ${mesNome}.`;
  } else if (saldo < 0) {
    statusCls = "bad"; statusTitle = "No vermelho"; statusSub = `Saiu ${brl(Math.abs(saldo))} a mais do que entrou em ${mesNome}.`;
  } else if (saldo === 0) {
    statusCls = ""; statusTitle = "No zero a zero"; statusSub = `Tudo o que entrou foi usado em ${mesNome}.`;
  }

  let cmpHtml = "";
  if (saiPrev > 0) {
    const diff = sai - saiPrev;
    const pct = Math.round((Math.abs(diff) / saiPrev) * 100);
    if (diff < 0) cmpHtml = `<div class="res-cmp down"><span>Você gastou <b>${brl(Math.abs(diff))} a menos</b> que em ${prevNome}</span><b class="num">−${pct}%</b></div>`;
    else if (diff > 0) cmpHtml = `<div class="res-cmp up"><span>Você gastou <b>${brl(diff)} a mais</b> que em ${prevNome}</span><b class="num">+${pct}%</b></div>`;
    else cmpHtml = `<div class="res-cmp"><span>Mesmo total de gastos de ${prevNome}</span><b class="num">0%</b></div>`;
  } else if (sai > 0) {
    cmpHtml = `<div class="res-cmp"><span>Sem gastos registrados em ${prevNome} para comparar.</span></div>`;
  }

  const resIco = statusCls === "ok"
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
    : statusCls === "bad"
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/><circle cx="12" cy="12" r="10"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="12" y2="12"/></svg>';

  const faturasRows = cartoes.map(c => {
    const d = dadosFaturaCartao(c, key);
    return `<div class="res-row"><span>Cartão ${esc(c.nome)} (${d.paga ? "paga" : `dia ${d.venc}`})</span><b class="num">${brl(d.total)}</b></div>`;
  }).join("");

  return `<div class='res-head'><span style='text-transform:capitalize;font-weight:700;font-size:16px'>${mesNome}</span><span class='res-badge'>Fechamento</span></div>`
    + `<div class="res-hero ${statusCls}"><div class="res-ic-wrap">${resIco}</div><div><b>${statusTitle}</b><span>${statusSub}</span></div></div>`
    + `<div class="res-grid"><div class="res-box"><small>Total de gastos</small><b class="num" style="color:var(--out)">${brl(sai)}</b></div><div class="res-box"><small>Total de entradas</small><b class="num" style="color:var(--in)">${brl(ent)}</b></div></div>`
    + cmpHtml
    + `<div class="res-rows">`
    + (topCat ? `<div class="res-row"><span>Maior categoria</span><b>${topCat[0]} · <span class="num">${brl(topCat[1])}</span></b></div>` : "")
    + faturasRows
    + `<div class="res-row"><span>Guardado no mês (à parte)</span><b class="num">${brl(svMes)}</b></div>`
    + `</div>`
    + (alertasMeta.length ? `<div class="res-alerts">${alertasMeta.map(a => `<div class="res-alert ${a.cls}"><span>${a.txt}</span><b class="num">${a.pct}</b></div>`).join("")}</div>` : "");
}

function abrirAj(t, cardToEditId = null) {
  ajTab = t;
  editCardId = t === "cartoes" ? cardToEditId : null;
  showCardForm = false;
  renderAj();
  $("dlgAj").showModal();
  if (editCardId && $("ccNome")) {
    setTimeout(() => $("ccNome")?.focus(), 50);
  }
}

function renderAj() {
  document.querySelectorAll("#dlgAj .seg button").forEach(b => b.classList.toggle("on", b.dataset.t === ajTab));
  $("dlgAj").classList.toggle("is-cartoes", ajTab === "cartoes");
  const B = $("ajBody");
  if (ajTab === "resumo") {
    B.innerHTML = resumoHTML();
  } else if (ajTab === "salario") {
    B.innerHTML = salarioHTML();
  } else if (ajTab === "cartoes") {
    B.innerHTML = cartoesHTML();
  } else if (ajTab === "reserva") {
    B.innerHTML = reservaHTML();
  } else if (ajTab === "metas") {
    B.innerHTML = `<p class='aj-p'>Defina um limite máximo único para gastar no mês inteiro (ex.: 500,00). Deixe vazio ou 0 para desativar.</p>`
      + `<label for='metaMensalIn'>Limite de gastos por mês (R$)</label>`
      + `<input id='metaMensalIn' inputmode='decimal' placeholder='Ex.: 500,00' value='${metaMensal > 0 ? String(metaMensal).replace(".", ",") : ""}'>`
      + `<button class='save' id='salvaMetas'>Salvar meta</button>`
      + (metaMensal > 0 ? `<button class='cancel' id='limpaMeta' style='margin-top:8px'>Remover meta</button>` : "");
  } else if (ajTab === "fixos") {
    const listaFixos = fixos.filter(f => !f.salario);
    B.innerHTML = `<p class='aj-p'>Gastos que se repetem todo mês entram sozinhos, a partir do mês que você está vendo.</p>`
      + (listaFixos.length
        ? listaFixos.map(f => `<div class='aj-card' style='margin-bottom:8px'><div class='aj-card-l'><div class='aj-ico'>${icon("out", f.cat)}</div><div><b>${esc(f.desc)}</b><small>${f.cat} · dia ${f.dia}</small></div></div><div style='display:flex;align-items:center;gap:6px'><b class='num'>${brl(f.valor)}</b><button class='del' data-fx='${f.id}' aria-label='Remover'>×</button></div></div>`).join("")
        : `<div class='nl bad' style='margin-bottom:8px'>Nenhum gasto fixo ainda.</div>`)
      + `<label for='fxd'>Nome</label><input id='fxd' placeholder='Ex.: aluguel, internet' autocomplete='off'>`
      + `<div class='two'><div><label for='fxv'>Valor</label><input id='fxv' inputmode='decimal' placeholder='0,00'></div><div><label for='fxdia'>Dia do mês</label><input id='fxdia' type='number' min='1' max='31' value='5'></div></div>`
      + `<label id='fxcLbl'>Categoria</label><div class='cat-dd up' id='fxcDd'><input type='hidden' id='fxc' value='Outros' data-manual='0'><button type='button' class='cat-btn' id='fxcBtn' aria-haspopup='listbox' aria-expanded='false'><span class='cb-l' id='fxcVal'>${icon("out", "Outros").replace("<svg ", '<svg class="ic" ')}<span>Outros</span></span><svg class='chev' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg></button><div class='cat-menu' id='fxcMenu' role='listbox'>${CATS_OUT.map(c => `<button type='button' class='cat-opt${c[1] === "Outros" ? " on" : ""}' data-v='${c[1]}' role='option'><span class='co-l'>${icon("out", c[1]).replace("<svg ", '<svg class="ic" ')}<span>${c[1]}</span></span><svg class='chk' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg></button>`).join("")}</div></div>`
      + `<button class='save' id='addFixo'>Adicionar gasto fixo</button>`;

    const fxdEl = $("fxd");
    const selecionarCatFixo = (catNome) => {
      if (!$("fxc") || !$("fxcVal")) return;
      $("fxc").value = catNome;
      $("fxcVal").innerHTML = `${icon("out", catNome).replace("<svg ", '<svg class="ic" ')}<span>${esc(catNome)}</span>`;
      document.querySelectorAll("#fxcMenu .cat-opt").forEach(b => b.classList.toggle("on", b.dataset.v === catNome));
    };
    const atualizarCatFixoPelaDesc = () => {
      if (!$("fxc") || $("fxc").dataset.manual === "1") return;
      const sug = detectarCategoriaAuto(fxdEl ? fxdEl.value : "", "out");
      if (sug && sug !== $("fxc").value) {
        selecionarCatFixo(sug);
      }
    };
    if (fxdEl) {
      fxdEl.oninput = atualizarCatFixoPelaDesc;
      fxdEl.onchange = atualizarCatFixoPelaDesc;
      fxdEl.onkeyup = atualizarCatFixoPelaDesc;
    }
    const fxcMenuEl = $("fxcMenu");
    if (fxcMenuEl) {
      fxcMenuEl.addEventListener("click", () => { if ($("fxc")) $("fxc").dataset.manual = "1"; }, true);
    }
  } else if (ajTab === "backup") {
    B.innerHTML = backupHTML();
  }
}

$("ajBody").onclick = e => {
  const t = e.target;
  const k = mkey();

  if (t.closest("#fxcBtn")) {
    e.stopPropagation();
    const o = $("fxcDd").classList.toggle("open");
    $("fxcBtn").setAttribute("aria-expanded", o ? "true" : "false");
    return;
  }
  const fopt = t.closest("#fxcMenu .cat-opt");
  if (fopt) {
    const name = fopt.dataset.v;
    $("fxc").value = name;
    $("fxcVal").innerHTML = `${icon("out", name).replace("<svg ", '<svg class="ic" ')}<span>${esc(name)}</span>`;
    document.querySelectorAll("#fxcMenu .cat-opt").forEach(b => b.classList.toggle("on", b.dataset.v === name));
    $("fxcDd").classList.remove("open");
    $("fxcBtn").setAttribute("aria-expanded", "false");
    return;
  }
  if (!t.closest("#fxcDd") && $("fxcDd")) {
    $("fxcDd").classList.remove("open");
    $("fxcBtn").setAttribute("aria-expanded", "false");
  }

  const ccEyeBtn = t.closest("[data-cc-eye]");
  if (ccEyeBtn) {
    let oculto = false;
    try {
      oculto = localStorage.getItem("hero_oculto") === "1";
      localStorage.setItem("hero_oculto", oculto ? "0" : "1");
    } catch (e) {}
    render();
    return;
  }

  if (t.closest("[data-open-card-form]")) {
    editCardId = null;
    showCardForm = true;
    renderAj();
    setTimeout(() => $("ccNome")?.focus(), 40);
    return;
  }

  const swBtn = t.closest("[data-cc-cor]");
  if (swBtn) {
    const cor = swBtn.dataset.ccCor;
    if ($("ccCor")) $("ccCor").value = cor;
    document.querySelectorAll("#ccSwatches .cc-sw").forEach(b => b.classList.toggle("on", b.dataset.ccCor === cor));
    return;
  }

  const brBtn = t.closest("[data-cc-brand]");
  if (brBtn) {
    const bd = brBtn.dataset.ccBrand || "";
    const inp = $("ccBandeira");
    if (inp) {
      inp.value = bd;
      inp.dataset.manual = "1";
    }
    document.querySelectorAll("#ccBrands .cc-br-btn").forEach(b => b.classList.toggle("on", (b.dataset.ccBrand || "") === bd));
    const hint = $("ccBrandHint");
    if (hint) hint.textContent = bd ? "(selecionada manualmente)" : "(sem bandeira)";
    return;
  }

  const addGastoBtn = t.closest("[data-add-gasto-card]");
  if (addGastoBtn) {
    const cid = addGastoBtn.dataset.addGastoCard;
    $("dlgAj").close();
    abrirDlg("out");
    popularSelectCartoes(cid);
    setTimeout(() => $("valor")?.focus(), 60);
    return;
  }

  if (t.closest("#addCartaoBtn")) {
    const nome = ($("ccNome").value || "").trim();
    const rawFech = parseInt($("ccFech")?.value, 10);
    const diaFech = rawFech >= 1 && rawFech <= 31 ? rawFech : 0;
    const diaVenc = Math.min(31, Math.max(1, parseInt($("ccVenc").value) || 10));
    const limRaw = num2($("ccLim")?.value || "");
    const limite = limRaw > 0 ? limRaw : 0;
    const cor = ($("ccCor")?.value || "").trim();
    const bdInp = $("ccBandeira");
    const bandeira = bdInp ? (bdInp.value || "").trim() : detectarBandeira(nome);
    if (!nome) {
      $("ccNome").style.borderColor = "var(--out)";
      $("ccNome").focus();
      return;
    }
    if (editCardId) {
      const idx = cartoes.findIndex(c => c.id === editCardId);
      if (idx > -1) {
        const upd = { ...cartoes[idx], nome, diaVenc };
        if (diaFech) upd.diaFech = diaFech;
        else delete upd.diaFech;
        if (limite > 0) upd.limite = limite;
        else delete upd.limite;
        if (cor) upd.cor = cor;
        if (bandeira) upd.bandeira = bandeira;
        else delete upd.bandeira;
        cartoes[idx] = upd;
      }
      editCardId = null;
      showCardForm = false;
      save();
      render();
      renderAj();
      showToast(`Cartão ${nome} atualizado`);
    } else {
      cartoes.push({
        id: "c" + Date.now(),
        nome,
        diaVenc,
        ...(diaFech ? { diaFech } : {}),
        ...(limite > 0 ? { limite } : {}),
        ...(cor ? { cor } : {}),
        ...(bandeira ? { bandeira } : {})
      });
      showCardForm = false;
      save();
      render();
      renderAj();
      showToast(`Cartão ${nome} salvo (vence dia ${diaVenc})`);
    }
    return;
  }

  if (t.closest("#cancelEditCardBtn")) {
    editCardId = null;
    showCardForm = false;
    renderAj();
    return;
  }

  const payFatBtn = t.closest("[data-pay-fatura]");
  if (payFatBtn) {
    pagarFaturaCartao(payFatBtn.dataset.payFatura, k);
    return;
  }

  const undoFatBtn = t.closest("[data-undo-fatura]");
  if (undoFatBtn) {
    desfazerPagamentoFatura(undoFatBtn.dataset.undoFatura, k);
    return;
  }

  const verFatBtn = t.closest("[data-ver-fatura]");
  if (verFatBtn) {
    abrirFaturaModal(verFatBtn.dataset.verFatura);
    return;
  }

  const rmCard = t.closest("[data-rm-card]");
  if (rmCard) {
    const cid = rmCard.dataset.rmCard;
    if (editCardId === cid) editCardId = null;
    cartoes = cartoes.filter(c => c.id !== cid);
    save();
    render();
    renderAj();
    showToast("Cartão removido");
    return;
  }

  const selEditCard = t.closest("[data-sel-edit-card]");
  if (selEditCard) {
    editCardId = selEditCard.dataset.selEditCard;
    showCardForm = true;
    renderAj();
    setTimeout(() => $("ccNome")?.focus(), 40);
    return;
  }

  if (t.closest("#salvaMetas")) {
    const v = num2($("metaMensalIn").value);
    metaMensal = v > 0 ? v : 0;
    save();
    $("dlgAj").close();
    render();
    showToast(metaMensal > 0 ? "Meta salva" : "Meta removida");
    return;
  }

  if (t.closest("#limpaMeta")) {
    metaMensal = 0;
    save();
    $("dlgAj").close();
    render();
    showToast("Meta removida");
    return;
  }

  if (t.closest("#addFixo")) {
    const v = num2($("fxv").value), d = $("fxd").value.trim();
    if (!d || !(v > 0)) {
      (d ? $("fxv") : $("fxd")).style.borderColor = "var(--out)";
      return;
    }
    const catFixoFinal = ($("fxc").dataset.manual === "1" || $("fxc").value !== "Outros") ? $("fxc").value : detectarCategoriaAuto(d, "out");
    fixos.push({ id: "f" + Date.now(), desc: d, valor: v, dia: Math.min(31, Math.max(1, +$("fxdia").value || 1)), cat: catFixoFinal, inicio: k });
    save();
    render();
    renderAj();
    showToast("Gasto fixo adicionado");
    return;
  }

  const fx = t.closest("[data-fx]");
  if (fx) {
    const id = fx.dataset.fx;
    fixos = fixos.filter(f => f.id !== id);
    items = items.filter(i => !(i.fid === id && i.data.slice(0, 7) >= k));
    save();
    render();
    renderAj();
    showToast("Gasto fixo removido");
    return;
  }

  if (t.closest("#salSalvar")) {
    const v = num2($("salv").value);
    if (!(v > 0)) { $("salv").style.borderColor = "var(--out)"; return; }
    const dia = Math.min(31, Math.max(1, +$("saldia").value || 1));
    encerrarSalario(k);
    fixos.push({ id: "s" + Date.now(), salario: true, tipo: "in", desc: "Salário", valor: v, dia, cat: "Salário", inicio: k });
    save();
    render();
    renderAj();
    showToast("Salário salvo");
    return;
  }

  if (t.closest("#rmSal")) {
    encerrarSalario(k);
    save();
    render();
    renderAj();
    showToast("Salário removido");
    return;
  }

  if (t.closest("#bkExpJson")) {
    const data = JSON.stringify(estadoBackup(), null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data], { type: "application/json" }));
    a.download = "control-backup-" + hoje() + ".json";
    a.click();
    $("bkMsg").textContent = "Backup baixado com sucesso!";
    showToast("Backup .json baixado");
    return;
  }

  if (t.closest("#bkExpCsv")) {
    const rows = [["Data", "Tipo", "Categoria", "Cartão", "Descrição", "Valor", "Parcela"]];
    items.forEach(i => {
      const cObj = i.cardId ? cardById(i.cardId) : null;
      rows.push([
        i.data,
        i.tipo === "in" ? "Entrada" : i.tipo === "sv" ? "Guardado" : i.tipo === "rs" ? "Resgate" : "Gasto",
        i.cat,
        cObj ? cObj.nome : "",
        '"' + (i.desc || "").replace(/"/g, '""') + '"',
        i.valor.toFixed(2).replace(".", ","),
        i.parc || ""
      ]);
    });
    const csv = "\ufeff" + rows.map(r => r.join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "control-lancamentos-" + hoje() + ".csv";
    a.click();
    $("bkMsg").textContent = "Planilha CSV exportada!";
    showToast("Planilha .csv exportada");
    return;
  }

  if (t.closest("#guardar")) {
    abrirDlg("sv");
    return;
  }

  if (t.closest("#resgatar")) {
    abrirDlg("rs");
    return;
  }

  if (t.closest("#bkImpBtn")) {
    $("bkFile").click();
  }
};


$("ajBody").addEventListener("input", e => {
  if (e.target && e.target.id === "ccNome") {
    const bdInp = $("ccBandeira");
    if (!bdInp || bdInp.dataset.manual === "1") return;
    const det = detectarBandeira(e.target.value);
    bdInp.value = det;
    document.querySelectorAll("#ccBrands .cc-br-btn").forEach(b => b.classList.toggle("on", (b.dataset.ccBrand || "") === det));
    const hint = $("ccBrandHint");
    if (hint) hint.textContent = det ? `(detectada: ${det.toUpperCase()})` : "(detectada pelo nome ou escolha abaixo)";
  }
});

$("ajBody").addEventListener("change", e => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const r = JSON.parse(rd.result);
      if (!Array.isArray(r.items)) throw new Error("inv");
      aplicarBackup(r);
      $("bkMsg").textContent = "Backup restaurado! " + r.items.length + " lançamentos carregados.";
      showToast("Backup restaurado");
    } catch (err) {
      $("bkMsg").textContent = "Arquivo inválido. Escolha um backup .json do Control.";
    }
  };
  rd.readAsText(f);
});

$("dlgAj").querySelector(".seg").onclick = e => {
  const b = e.target.closest("button");
  if (b) { ajTab = b.dataset.t; editCardId = null; renderAj(); }
};
$("ajFechar").onclick = () => { editCardId = null; $("dlgAj").close(); };
$("dlgAj").addEventListener("click", e => {
  if (!e.target.closest("#fxcDd") && $("fxcDd")) {
    $("fxcDd").classList.remove("open");
    $("fxcBtn").setAttribute("aria-expanded", "false");
  }
});
document.querySelector(".chips").onclick = e => {
  const b = e.target.closest("[data-aj]");
  if (b) abrirAj(b.dataset.aj);
};
if ($("heroMeta")) {
  $("heroMeta").onclick = () => abrirAj("metas");
}

/* Seletor de mês */
function renderMp() {
  if (document.activeElement !== $("mpAno")) $("mpAno").value = mpAno;
  const hj = new Date();
  $("mpGrid").innerHTML = MESES.map((m, i) => `<button data-m='${i}' class='${(ref.getFullYear() === mpAno && ref.getMonth() === i) ? "on" : ""} ${(hj.getFullYear() === mpAno && hj.getMonth() === i) ? "hoje" : ""}'>${m}</button>`).join("");
}
$("mes").onclick = () => { mpAno = ref.getFullYear(); renderMp(); $("dlgMes").showModal(); };
$("mpPrev").onclick = () => { mpAno--; renderMp(); };
$("mpNext").onclick = () => { mpAno++; renderMp(); };
$("mpAno").oninput = () => {
  const v = parseInt($("mpAno").value);
  if (v >= 1900 && v <= 2200) { mpAno = v; renderMp(); }
};
$("mpGrid").onclick = e => {
  const b = e.target.closest("button[data-m]");
  if (!b) return;
  ref = new Date(mpAno, +b.dataset.m, 1);
  $("dlgMes").close();
  render();
};
$("mpHoje").onclick = () => {
  const d = new Date();
  ref = new Date(d.getFullYear(), d.getMonth(), 1);
  $("dlgMes").close();
  render();
};

/* Tema, Paleta RGBA e Preferências */
const COR_PADRAO = "#FFFFFF";

function hexToRgb(hex) {
  const clean = String(hex || COR_PADRAO).replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map(c => c + c).join("") : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 255, g: 255, b: 255 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function mixRgb(rgb, target, weight) {
  return {
    r: Math.round(rgb.r * (1 - weight) + target.r * weight),
    g: Math.round(rgb.g * (1 - weight) + target.g * weight),
    b: Math.round(rgb.b * (1 - weight) + target.b * weight)
  };
}

function rgbToHex({ r, g, b }) {
  return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0")).join("");
}

function isCorNeutraBranca(rgb) {
  return rgb.r >= 242 && rgb.g >= 242 && rgb.b >= 242;
}

function aplicarTema() {
  let hex = COR_PADRAO, alpha = 1, t = "claro";
  try {
    const savedCor = localStorage.getItem("cor_app");
    const savedTom = localStorage.getItem("tom");
    if (savedCor) {
      hex = savedCor;
      t = savedTom || "escuro";
    } else {
      hex = COR_PADRAO;
      t = savedTom || "claro";
    }
    const savedAlpha = parseFloat(localStorage.getItem("cor_alpha"));
    if (!Number.isNaN(savedAlpha) && savedAlpha >= 0.35 && savedAlpha <= 1) alpha = savedAlpha;
  } catch (e) {}

  const rgb = hexToRgb(hex);
  const claro = t === "claro";
  const neutra = isCorNeutraBranca(rgb);
  const rgbaStr = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;

  // A intensidade (alpha) controla o quanto a cor escolhida tinge a tela inteira (fundo, cards, hero, bordas)
  const forca = (alpha - 0.35) / 0.65; // 0 (mínimo 35%) até 1 (máximo 100%)

  const escuroBase = neutra
    ? { r: 24, g: 24, b: 29 }
    : mixRgb({ r: 16, g: 15, b: 24 }, rgb, 0.25 + 0.55 * forca);
  const claroBase = neutra
    ? { r: 255, g: 255, b: 255 }
    : mixRgb({ r: 248, g: 249, b: 251 }, rgb, 0.14 + 0.36 * forca);

  const textoNoClaro = neutra ? { r: 19, g: 32, b: 29 } : mixRgb(rgb, { r: 12, g: 10, b: 20 }, 0.68);
  const btnSolid = neutra
    ? (claro ? "#1F2937" : "#475569")
    : (claro ? rgbToHex(mixRgb(rgb, { r: 15, g: 15, b: 25 }, 0.14)) : hex);

  const heroBg = claro ? rgbToHex(claroBase) : rgbToHex(escuroBase);

  root.dataset.tom = t;
  root.dataset.theme = claro ? "light" : "dark";
  root.style.setProperty("--custom-cor", rgbaStr);
  root.style.setProperty("--btn", btnSolid);
  root.style.setProperty("--hero", heroBg);
  root.style.setProperty("--on", rgbToHex(textoNoClaro));
  root.style.setProperty("--lime", neutra ? "#CBD5E1" : rgbToHex(mixRgb(rgb, { r: 255, g: 255, b: 255 }, 0.65)));
  root.style.setProperty(
    "--hero-shadow",
    neutra
      ? "0 10px 28px rgba(15, 23, 42, .08)"
      : `0 18px 40px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(0.12 + 0.28 * forca).toFixed(2)})`
  );

  if (claro) {
    const bgMix = neutra ? { r: 248, g: 250, b: 252 } : mixRgb({ r: 249, g: 250, b: 251 }, rgb, 0.04 + 0.18 * forca);
    const cardMix = neutra ? { r: 255, g: 255, b: 255 } : mixRgb({ r: 255, g: 255, b: 255 }, rgb, 0.015 + 0.08 * forca);
    const lineMix = neutra ? { r: 226, g: 232, b: 240 } : mixRgb({ r: 232, g: 235, b: 240 }, rgb, 0.08 + 0.22 * forca);
    const softMix = neutra ? { r: 241, g: 245, b: 249 } : mixRgb({ r: 243, g: 244, b: 246 }, rgb, 0.06 + 0.16 * forca);
    root.style.setProperty("--bg", rgbToHex(bgMix));
    root.style.setProperty("--card", rgbToHex(cardMix));
    root.style.setProperty("--ink", "#13201D");
    root.style.setProperty("--mute", "#62736E");
    root.style.setProperty("--line", rgbToHex(lineMix));
    root.style.setProperty("--soft", rgbToHex(softMix));
  } else {
    const bgMix = neutra ? { r: 15, g: 17, b: 21 } : mixRgb({ r: 14, g: 14, b: 20 }, rgb, 0.05 + 0.22 * forca);
    const cardMix = neutra ? { r: 24, g: 27, b: 34 } : mixRgb({ r: 22, g: 21, b: 31 }, rgb, 0.08 + 0.26 * forca);
    const lineMix = neutra ? { r: 42, g: 47, b: 58 } : mixRgb({ r: 38, g: 36, b: 52 }, rgb, 0.10 + 0.30 * forca);
    const softMix = neutra ? { r: 33, g: 37, b: 46 } : mixRgb({ r: 30, g: 29, b: 42 }, rgb, 0.09 + 0.26 * forca);
    root.style.setProperty("--bg", rgbToHex(bgMix));
    root.style.setProperty("--card", rgbToHex(cardMix));
    root.style.setProperty("--ink", "#E8F0ED");
    root.style.setProperty("--mute", "#8FA39D");
    root.style.setProperty("--line", rgbToHex(lineMix));
    root.style.setProperty("--soft", rgbToHex(softMix));
  }

  const m = document.querySelector("meta[name=theme-color]");
  if (m) m.content = heroBg;
}

function marcarPrefs() {
  let hex = COR_PADRAO, alpha = 1;
  try {
    hex = localStorage.getItem("cor_app") || COR_PADRAO;
    const savedAlpha = parseFloat(localStorage.getItem("cor_alpha"));
    if (!Number.isNaN(savedAlpha) && savedAlpha >= 0.35 && savedAlpha <= 1) alpha = savedAlpha;
  } catch (e) {}
  const t = root.dataset.tom || "claro";
  const rgb = hexToRgb(hex);

  if ($("corPicker")) $("corPicker").value = hex;
  if ($("corAlpha")) $("corAlpha").value = String(alpha);
  if ($("palAlphaVal")) $("palAlphaVal").textContent = Math.round(alpha * 100) + "%";
  if ($("palRgbaTxt")) $("palRgbaTxt").textContent = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
  if ($("tgl")) $("tgl").setAttribute("aria-checked", t === "claro" ? "true" : "false");

  document.querySelectorAll("#palPresets button").forEach(b => {
    b.classList.toggle("on", (b.dataset.cor || "").toLowerCase() === hex.toLowerCase());
  });
  document.querySelectorAll("#palModeSeg button").forEach(b => {
    b.classList.toggle("on", b.dataset.tom === t);
  });
}

function setCorApp(hex) {
  try {
    localStorage.setItem("cor_app", hex);
    if (isCorNeutraBranca(hexToRgb(hex))) {
      localStorage.setItem("tom", "claro");
    }
  } catch (e) {}
  aplicarTema();
  marcarPrefs();
}

function setAlphaApp(alpha) {
  try { localStorage.setItem("cor_alpha", String(alpha)); } catch (e) {}
  aplicarTema();
  marcarPrefs();
}

function setTom(t) {
  try { localStorage.setItem("tom", t); } catch (e) {}
  aplicarTema();
  marcarPrefs();
}

if ($("btnPaleta") && $("palPanel")) {
  $("btnPaleta").onclick = e => {
    e.stopPropagation();
    const aberto = !$("palPanel").hidden;
    $("palPanel").hidden = aberto;
    $("btnPaleta").setAttribute("aria-expanded", aberto ? "false" : "true");
  };
  $("palPanel").onclick = e => e.stopPropagation();
  document.addEventListener("click", () => {
    if (!$("palPanel").hidden) {
      $("palPanel").hidden = true;
      $("btnPaleta").setAttribute("aria-expanded", "false");
    }
  });
}

if ($("corPicker")) {
  $("corPicker").oninput = e => setCorApp(e.target.value);
}
if ($("corAlpha")) {
  $("corAlpha").oninput = e => setAlphaApp(parseFloat(e.target.value));
}
if ($("palPresets")) {
  $("palPresets").onclick = e => {
    const b = e.target.closest("button[data-cor]");
    if (b) setCorApp(b.dataset.cor);
  };
}
if ($("palModeSeg")) {
  $("palModeSeg").onclick = e => {
    const b = e.target.closest("button[data-tom]");
    if (b) setTom(b.dataset.tom);
  };
}
if ($("tgl")) {
  $("tgl").onclick = () => setTom(root.dataset.tom === "claro" ? "escuro" : "claro");
}

if ($("toggleEye")) {
  $("toggleEye").onclick = () => {
    let oculto = false;
    try {
      oculto = localStorage.getItem("hero_oculto") === "1";
      localStorage.setItem("hero_oculto", oculto ? "0" : "1");
    } catch (e) {}
    render();
  };
}

aplicarTema();
marcarPrefs();
aplicarEstadoSecoes();
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
