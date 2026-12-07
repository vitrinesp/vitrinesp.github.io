(function(){
  var S = window.SITE || {};
  var $ = function(id){ return document.getElementById(id); };
  var form = $("comanda");
  if (!form) return;
  form.querySelectorAll('input[type="date"]').forEach(function(el){
    if (el.value) return;
    try { var d = new Date(); d.setDate(d.getDate() + (S.diasAFrente || 3)); el.value = d.toISOString().slice(0,10); } catch(e){}
  });
  function dataBR(v){ if(!v) return "a combinar"; var p = v.split("-"); return p[2] + "/" + p[1]; }
  function texto(){
    var nomeEl = form.querySelector('[name="nome"]');
    var nome = nomeEl ? nomeEl.value.trim() : "";
    var linhas = [ (S.saudacao || "Oi! {nome}Vi seu site e queria:").replace("{nome}", nome ? "Aqui é " + nome + ". " : "") ];
    form.querySelectorAll("[data-rotulo]").forEach(function(el){
      var v;
      if (el.type === "radio" || el.type === "checkbox") { if (!el.checked) return; v = el.value; }
      else if (el.type === "date") { v = dataBR(el.value); }
      else { v = el.value; }
      if (!v) return;
      var r = el.getAttribute("data-rotulo");
      linhas.push("• " + (r ? r + ": " : "") + v);
    });
    return linhas.join("\n");
  }
  function atualiza(){
    var t = texto();
    var b = $("balao");
    if (b) {
      var h = new Date(); var hh = ("0"+h.getHours()).slice(-2) + ":" + ("0"+h.getMinutes()).slice(-2);
      b.textContent = t;
      var s = document.createElement("span"); s.className = "hora"; s.textContent = hh + " ✓✓"; b.appendChild(s);
    }
    var e = $("enviar");
    if (e) e.href = "https://wa.me/" + S.fone + "?text=" + encodeURIComponent(t);
  }
  form.addEventListener("input", atualiza);
  form.addEventListener("change", atualiza);
  document.querySelectorAll("[data-escolha]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var alvo = $(btn.getAttribute("data-campo") || "produto"), valor = btn.getAttribute("data-escolha");
      if (alvo) { for (var i = 0; i < alvo.options.length; i++) { if (alvo.options[i].text === valor) alvo.selectedIndex = i; } }
      atualiza();
      var sec = document.getElementById("encomenda"); if (sec) sec.scrollIntoView();
      if (alvo) alvo.focus({ preventScroll: true });
    });
  });
  atualiza();
})();
