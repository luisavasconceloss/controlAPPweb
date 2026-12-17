/* Pipo - Assistente Local Offline do Control */
(() => {
  const fab = document.getElementById("pipoFab");
  const dlg = document.getElementById("dlgPipo");
  const closeBtn = document.getElementById("pipoClose");
  const form = document.getElementById("pipoForm");
  const input = document.getElementById("pipoInput");
  const msgsEl = document.getElementById("pipoMsgs");
  const chips = dlg ? dlg.querySelectorAll(".pipo-chip") : [];

  if (!fab || !dlg) return;

  const escH = s => (typeof esc === "function" ? esc(s) : String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  const normS = s => (typeof norm === "function" ? norm(s) : String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim());
  const fmtBRL = v => (typeof brl === "function" ? brl(Number(v || 0)) : Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));

  function extrairValor(texto) {
    const semParc = texto.replace(/\d+\s*x\b/gi, " ");
    const m = semParc.match(/(?:r\$\s*)?(\d{1,3}(?:\.\d{3})*|\d+)(?:[.,](\d{1,2}))?/i);
    if (!m) return null;
    const inteiro = m[1].replace(/\./g, "");
    const dec = m[2] ? m[2].padEnd(2, "0") : "00";
    const val = parseFloat(`${inteiro}.${dec}`);
    return val > 0 ? Math.round(val * 100) / 100 : null;
  }

  function encontrarCartao(textoNorm) {
    const lista = Array.isArray(cartoes) ? cartoes : [];
    return lista.find(c => {
      const n = normS(c.nome || "");
      return n && textoNorm.includes(n);
    }) || null;
  }

  function getFaturasDoMes(mesKey) {
    const lista = Array.isArray(cartoes) ? cartoes : [];
    let totalAberto = 0;
    const detalhes = [];
    for (const c of lista) {
      try {
        const d = dadosFaturaCartao(c, mesKey);
        if (!d.paga && d.total > 0) {
          totalAberto += d.total;
          detalhes.push(`${escH(c.nome)} (${fmtBRL(d.total)})`);
        }
      } catch (e) {}
    }
    return { totalAberto: Math.round(totalAberto * 100) / 100, detalhes };
  }

  function getFixosPendentes(mesKey) {
    const hojeStr = typeof hoje === "function" ? hoje() : new Date().toISOString().slice(0, 10);
    const lista = Array.isArray(items) ? items : [];
    const agendados = lista.filter(i =>
      i.tipo === "out" &&
      i.cat === "Pagamentos agendados" &&
      i.data && i.data.startsWith(mesKey) &&
      i.data > hojeStr
    );
    const total = Math.round(agendados.reduce((s, i) => s + Number(i.valor || 0), 0) * 100) / 100;
    return { total, agendados };
  }

  function proximoMesTexto(mesKey) {
    const p = mesKey.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, 1);
    const nomes = typeof MESES !== "undefined" ? MESES.map(m => m.toLowerCase()) : ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    return `${nomes[d.getMonth()]}/${String(d.getFullYear()).slice(-2)}`;
  }

  function responderAssistente(texto) {
    const tNorm = normS(texto);
    const mesKey = typeof mkey === "function" ? mkey() : (new Date().toISOString().slice(0, 7));
    const hojeStr = typeof hoje === "function" ? hoje() : new Date().toISOString().slice(0, 10);
    const listaItems = Array.isArray(items) ? items : [];
    const mesItems = listaItems.filter(i => i.data && i.data.startsWith(mesKey) && isItemAtivoNoSaldo(i, hojeStr));

    const entradas = mesItems.filter(i => i.tipo === "in").reduce((s, i) => s + Number(i.valor || 0), 0);
    const saidas = mesItems.filter(i => i.tipo === "out").reduce((s, i) => s + Number(i.valor || 0), 0);
    const resgates = mesItems.filter(i => i.tipo === "rs").reduce((s, i) => s + Number(i.valor || 0), 0);
    const guardados = mesItems.filter(i => i.tipo === "sv").reduce((s, i) => s + Number(i.valor || 0), 0);
    const saldoHoje = Math.round((entradas + resgates - saidas - guardados) * 100) / 100;

    // 1) Intenção: Saldo livre real
    if (tNorm.includes("quanto posso gastar") || tNorm.includes("saldo livre") || tNorm.includes("sobra")) {
      const faturas = getFaturasDoMes(mesKey);
      const fix = getFixosPendentes(mesKey);
      const livre = Math.round((saldoHoje - faturas.totalAberto - fix.total) * 100) / 100;

      const partes = [];
      if (faturas.totalAberto > 0) partes.push(`<strong>${fmtBRL(faturas.totalAberto)}</strong> (${faturas.detalhes.join(", ")} aberta)`);
      if (fix.total > 0) partes.push(`<strong>${fmtBRL(fix.total)}</strong> (${fix.agendados.length} agendado${fix.agendados.length > 1 ? "s" : ""})`);

      if (partes.length === 0) {
        return {
          html: `Seu saldo hoje é <strong>${fmtBRL(saldoHoje)}</strong>. Não encontrei faturas abertas nem pagamentos agendados pendentes neste mês.`
        };
      }
      return {
        html: `Seu saldo hoje é <strong>${fmtBRL(saldoHoje)}</strong>. Descontando ${partes.join(" e ")}, seu saldo livre real é <strong>${fmtBRL(livre)}</strong>.`
      };
    }

    // 2) Intenção: Renda comprometida
    if (tNorm.includes("comprometid") || tNorm.includes("fixo")) {
      const faturas = getFaturasDoMes(mesKey);
      const listaFixos = Array.isArray(fixos) ? fixos : [];
      const totalFixos = Math.round(listaFixos.reduce((s, f) => s + Number(f.valor || 0), 0) * 100) / 100;
      const comprometido = Math.round((faturas.totalAberto + totalFixos) * 100) / 100;
      const pct = entradas > 0 ? Math.round((comprometido / entradas) * 100) : 0;

      return {
        html: `Sua renda comprometida soma <strong>${fmtBRL(comprometido)}</strong> (${fmtBRL(faturas.totalAberto)} em faturas abertas + ${fmtBRL(totalFixos)} em fixos)${entradas > 0 ? ` — cerca de <strong>${pct}%</strong> das entradas do mês` : ""}.`
      };
    }

    // 3) Intenção: Simular compra / parcelamento
    const matchParc = tNorm.match(/(\d+)\s*x\b/);
    if (tNorm.includes("parcel") || tNorm.includes("simular") || (tNorm.includes("posso comprar") && matchParc)) {
      const valor = extrairValor(texto);
      const n = matchParc ? Math.max(1, parseInt(matchParc[1], 10)) : 1;
      const card = encontrarCartao(tNorm);

      if (!valor) {
        return {
          html: `Me diga o valor e as parcelas, por exemplo: <em>"Posso parcelar 600 em 6x no Nubank?"</em>`
        };
      }

      const parcVal = Math.round((valor / n) * 100) / 100;
      const fk = card ? faturaMesKey(hojeStr, card) : mesKey;
      const iniTxt = proximoMesTexto(fk);
      const nomeCard = card ? ` no <strong>${escH(card.nome)}</strong>` : "";

      let metaTxt = "";
      if (typeof metaMensal === "number" && metaMensal > 0) {
        const gastosMes = saidas + parcVal;
        metaTxt = gastosMes <= metaMensal
          ? ` Sua meta mensal (${fmtBRL(metaMensal)}) continua dentro do limite.`
          : ` Atenção: somando aos gastos do mês, ultrapassa sua meta (${fmtBRL(metaMensal)}) em <strong>${fmtBRL(gastosMes - metaMensal)}</strong>.`;
      }

      return {
        html: `Dá para simular${nomeCard}: ficaria <strong>${n}x de ${fmtBRL(parcVal)}</strong> (começando na fatura de <strong>${iniTxt}</strong>).${metaTxt}`
      };
    }

    // 4) Intenção: Lançamento rápido ("almoço 38,90 nubank")
    const valor = extrairValor(texto);
    if (valor !== null) {
      const card = encontrarCartao(tNorm);
      let desc = texto
        .replace(/r\$\s*/gi, "")
        .replace(/(\d{1,3}(?:\.\d{3})*|\d+)(?:[.,]\d{1,2})?/i, "")
        .replace(/\s{2,}/g, " ")
        .trim();

      if (card && card.nome) {
        const rx = new RegExp("\\b" + card.nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
        desc = desc.replace(rx, "").replace(/\s+(no|na|em|via|com)$/i, "").trim();
      }

      const descFinal = desc || "Outros";
      const catAuto = typeof detectarCategoriaAuto === "function"
        ? (detectarCategoriaAuto(descFinal, "out") || "Outros")
        : "Outros";
      const meioTxt = card ? `${escH(card.nome)} (crédito)` : "Débito / Conta";
      const isIn = tNorm.includes("recebi") || tNorm.includes("salario") || tNorm.includes("ganhei") || tNorm.includes("entrada");
      const tipoDraft = isIn ? "in" : "out";
      const catFinal = isIn && typeof detectarCategoriaAuto === "function"
        ? (detectarCategoriaAuto(descFinal, "in") || "Extra")
        : catAuto;

      const draft = {
        tipo: tipoDraft,
        valor,
        desc: descFinal,
        cat: catFinal,
        data: hojeStr,
        cardId: (tipoDraft === "out" && card) ? card.id : "",
        cardNome: card ? card.nome : ""
      };

      const labelTipo = tipoDraft === "in" ? "Entrada" : "Gasto";
      return {
        html: `Entendi: <strong>${labelTipo} · ${escH(catFinal)} · ${fmtBRL(valor)} · ${tipoDraft === "in" ? "Conta" : meioTxt}</strong>`,
        draft
      };
    }

    return {
      html: `Não entendi ainda. Toque em um atalho acima ou digite algo como <em>"almoço 38,90 nubank"</em> ou <em>"parcelar 600 em 6x"</em>.`
    };
  }

  function addMsg(html, who, draft = null) {
    const div = document.createElement("div");
    div.className = `pipo-msg ${who}`;
    div.innerHTML = html;

    if (draft) {
      const actions = document.createElement("div");
      actions.className = "pipo-actions";

      const btnOk = document.createElement("button");
      btnOk.type = "button";
      btnOk.className = "pipo-btn-ok";
      btnOk.textContent = "Confirmar e salvar";
      btnOk.onclick = () => {
        try {
          const prevTipo = tipo;
          tipo = draft.tipo;
          criarParcelasOuItem({
            v: draft.valor,
            desc: draft.desc,
            cat: draft.cat,
            base: draft.data,
            cardId: draft.cardId,
            n: 1
          });
          tipo = prevTipo;
          if (typeof save === "function") save();
          if (typeof render === "function") render();
          if (typeof showToast === "function") showToast(`Salvo: ${draft.desc}`);
          actions.remove();
          addMsg(`Salvo! <strong>${escH(draft.desc)}</strong> (${fmtBRL(draft.valor)}) registrado.`, "bot");
        } catch (err) {
          addMsg("Não consegui salvar automaticamente. Toque em Editar para conferir.", "bot");
        }
      };

      const btnEdit = document.createElement("button");
      btnEdit.type = "button";
      btnEdit.className = "pipo-btn-edit";
      btnEdit.textContent = "Editar";
      btnEdit.onclick = () => {
        dlg.close();
        if (typeof abrirDlg === "function") {
          abrirDlg(draft.tipo, null);
          const elVal = document.getElementById("valor");
          const elDesc = document.getElementById("desc");
          const elData = document.getElementById("data");
          if (elVal) elVal.value = draft.valor.toFixed(2).replace(".", ",");
          if (elDesc) elDesc.value = draft.desc;
          if (elData) elData.value = draft.data;
          if (typeof selectCat === "function") selectCat(draft.cat, true);
          if (draft.cardId && typeof selectCartao === "function") selectCartao(draft.cardId);
        }
      };

      actions.append(btnOk, btnEdit);
      div.appendChild(actions);
    }

    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function enviar(texto) {
    const limpo = String(texto || "").trim();
    if (!limpo) return;
    addMsg(escH(limpo), "user");
    const resp = responderAssistente(limpo);
    addMsg(resp.html, "bot", resp.draft || null);
  }

  fab.addEventListener("click", () => {
    dlg.showModal();
    setTimeout(() => input?.focus(), 80);
  });

  closeBtn?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  chips.forEach(c => {
    c.addEventListener("click", () => enviar(c.dataset.q || c.textContent));
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    enviar(input.value);
    input.value = "";
  });
})();
