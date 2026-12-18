// pagina.ts — trilingual page (EN default, PT/ES), dark premium UI.
export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1721 · Sports Nutrition Planner</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 15% -10%,#38bdf833,transparent),radial-gradient(800px 480px at 95% 0%,#1e293b,transparent),#070b12;color:#e5edf7}
.wrap{max-width:1180px;margin:0 auto;padding:26px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(28px,4.5vw,46px);margin:4px 0}h1 .num{color:#38bdf8}
.sub{color:#a8b8cc;max-width:720px;line-height:1.5}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#cbd5e1;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.active{background:#38bdf8;color:#0b1017}
.layout{margin-top:20px}.layout{display:grid;grid-template-columns:1fr;gap:20px}.hero{text-align:center}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.card{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.13);border-radius:24px;padding:22px;backdrop-filter:blur(10px);box-shadow:0 18px 44px rgba(0,0,0,.35);margin-bottom:20px}
.hero-svg{width:min(320px,80vw);height:auto}.hero-svg.wide{width:min(640px,92vw)}
.stats{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}
.stat{background:rgba(0,0,0,.28);border:1px solid #38bdf866;border-radius:16px;padding:10px 16px;min-width:104px}
.stat b{display:block;font-size:22px;color:#38bdf8}.stat span{color:#a8b8cc;font-size:12px}
form{display:grid;gap:14px}.field{display:grid;gap:7px;font-weight:650;color:#dbe7f5}
select,input[type=number]{background:#0d1522;color:#e5edf7;border:1px solid rgba(255,255,255,.2);border-radius:13px;padding:11px 13px;font-size:16px;width:100%}
input[type=range]{flex:1;accent-color:#38bdf8}.range-row{display:flex;gap:12px;align-items:center}
output{font-size:20px;font-weight:800;color:#38bdf8;min-width:44px;text-align:right}
.checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.check{display:flex;gap:10px;align-items:center;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.13);border-radius:14px;padding:11px 13px;cursor:pointer}
.check input{width:19px;height:19px;accent-color:#38bdf8}
.actions{display:flex;flex-wrap:wrap;gap:10px}
button.primary,button#demo-btn{border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer;font-size:15px}
button.primary{background:#38bdf8;color:#0b1017;border:0}
button#demo-btn{background:transparent;color:#e5edf7;border:1px solid rgba(255,255,255,.3)}
.result{display:grid;gap:10px}
.rrow{background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px 15px}
.rrow b{color:#38bdf8;display:block;font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
.rrow .big{font-size:30px;font-weight:850}
.rrow ul{margin:4px 0;padding-left:19px;line-height:1.55}
.muted{color:#a8b8cc;line-height:1.55}
.warn{border-color:#38bdf888}
footer{color:#7d90a8;font-size:13px;text-align:center;margin-top:8px}
@media(max-width:820px){.layout,.grid2{grid-template-columns:1fr}}
</style></head>
<body><div class="wrap">
<header><div><div class="muted">ARA 1721 · 17xx Sport</div>
<h1><span class="num">1721</span> Sports Nutrition Planner</h1>
<p class="sub" data-i18n="subtitle">A fuel-plate timeline: what to eat and drink before, during and after training, sized to your body and session.</p></div>
<nav class="langs" aria-label="Language">
<button type="button" data-lang="en" class="active">EN</button>
<button type="button" data-lang="pt">PT</button>
<button type="button" data-lang="es">ES</button></nav></header>
<main class="layout"><section class="card hero"><svg viewBox="0 0 640 240" class="hero-svg wide" role="img" aria-label="fuel plates"><line x1="40" y1="120" x2="600" y2="120" stroke="#38bdf8" stroke-width="4" stroke-dasharray="10 12" opacity=".6"/><circle cx="110" cy="120" r="78" fill="rgba(255,255,255,.05)" stroke="#38bdf8" stroke-width="5"/><circle cx="110" cy="120" r="52" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".55"/><circle cx="92" cy="108" r="16" fill="#38bdf8" opacity=".85"/><circle cx="132" cy="136" r="12" fill="#bae6fd" opacity=".9"/><circle cx="320" cy="120" r="92" fill="rgba(255,255,255,.05)" stroke="#38bdf8" stroke-width="5"/><circle cx="320" cy="120" r="66" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".55"/><circle cx="302" cy="108" r="16" fill="#38bdf8" opacity=".85"/><circle cx="342" cy="136" r="12" fill="#bae6fd" opacity=".9"/><circle cx="530" cy="120" r="78" fill="rgba(255,255,255,.05)" stroke="#38bdf8" stroke-width="5"/><circle cx="530" cy="120" r="52" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".55"/><circle cx="512" cy="108" r="16" fill="#38bdf8" opacity=".85"/><circle cx="552" cy="136" r="12" fill="#bae6fd" opacity=".9"/></svg>
<h2 data-i18n="heroTitle">Fuel plate timeline</h2>
<p class="muted" data-i18n="heroText">Three plates on one line: load before, sip and snack during, rebuild after.</p>
<div class="stats"><div class="stat"><b>70 kg</b><span>demo athlete</span></div><div class="stat"><b>3 plates</b><span>before·during·after</span></div><div class="stat"><b>EN/PT/ES</b><span>trilingual</span></div></div></section><div class="grid2"><section class="card"><h2 data-i18n="formTitle">Plan it</h2>
<form id="form"><label class="field"><span data-i18n="f_weightKg">Body mass (kg)</span><input type="number" id="weightKg" value="70" min="35" max="180" step="1"></label>
<label class="field"><span data-i18n="f_durationMin">Session duration (min)</span><span class="range-row"><input type="range" id="durationMin" value="90" min="15" max="360" step="15"><output id="durationMin-out">90</output></span></label>
<label class="field"><span data-i18n="f_intensity">Intensity</span><select id="intensity"><option value="low" data-i18n="opt_intensity_low">Low</option><option value="moderate" selected data-i18n="opt_intensity_moderate">Moderate</option><option value="high" data-i18n="opt_intensity_high">High</option></select></label>
<label class="field"><span data-i18n="f_sweatRate">Sweat rate</span><select id="sweatRate"><option value="low" data-i18n="opt_sweatRate_low">Low</option><option value="medium" selected data-i18n="opt_sweatRate_medium">Medium</option><option value="high" data-i18n="opt_sweatRate_high">High</option></select></label>
<div class="actions"><button type="submit" class="primary" data-i18n="run">Calculate</button>
<button type="button" id="demo-btn" data-i18n="demo">Load demo</button></div></form></section><section class="card"><h2 data-i18n="result">Result</h2>
<div id="result" class="result"><p class="muted" data-i18n="waiting">Your plan will appear here.</p></div></section></div></main>
<section class="card warn"><h2 data-i18n="disclaimerTitle">Honest limits</h2>
<p class="muted" data-i18n="disclaimer">General sports-nutrition education only — not medical or dietetic advice and not a substitute for a registered dietitian. Targets are estimates; allergies, diabetes, kidney conditions, eating-disorder history or medication require professional guidance.</p></section>
<footer data-i18n="footer">ARA 1721</footer></div>
<script>
var I18N = {"en":{"subtitle":"A fuel-plate timeline: what to eat and drink before, during and after training, sized to your body and session.","heroTitle":"Fuel plate timeline","heroText":"Three plates on one line: load before, sip and snack during, rebuild after.","formTitle":"Plan it","run":"Calculate","demo":"Load demo","result":"Result","waiting":"Your plan will appear here.","disclaimerTitle":"Honest limits","disclaimer":"General sports-nutrition education only — not medical or dietetic advice and not a substitute for a registered dietitian. Targets are estimates; allergies, diabetes, kidney conditions, eating-disorder history or medication require professional guidance.","footer":"ARA 1721 · local only on 127.0.0.1:17210 · no account, no telemetry","f_weightKg":"Body mass (kg)","f_durationMin":"Session duration (min)","f_intensity":"Intensity","opt_intensity_low":"Low","opt_intensity_moderate":"Moderate","opt_intensity_high":"High","f_sweatRate":"Sweat rate","opt_sweatRate_low":"Low","opt_sweatRate_medium":"Medium","opt_sweatRate_high":"High","r_preCarbsG":"Carbs before (g)","r_duringCarbsPerHourG":"Carbs during (g/h)","r_duringCarbsTotalG":"Carbs during, total (g)","r_postProteinG":"Protein after (g)","r_postCarbsG":"Carbs after (g)","r_fluidPreMl":"Fluid before (ml)","r_fluidDuringPerHourMl":"Fluid during (ml/h)","r_fluidAfterMl":"Fluid after (ml)","r_sodiumMgPerHour":"Sodium (mg/h)","r_timeline":"Fuel timeline","r_note":"Note"},"pt":{"subtitle":"Uma linha do tempo de pratos de combustível: o que comer e beber antes, durante e depois do treino, no tamanho do seu corpo e da sua sessão.","heroTitle":"Linha do tempo dos pratos","heroText":"Três pratos numa linha só: carregue antes, beba e belisque durante, reconstrua depois.","formTitle":"Planeje","run":"Calcular","demo":"Carregar demo","result":"Resultado","waiting":"Seu plano aparece aqui.","disclaimerTitle":"Limites honestos","disclaimer":"Educação geral em nutrição esportiva — não é orientação médica ou dietética nem substitui um nutricionista. As metas são estimativas; alergias, diabetes, condições renais, histórico de transtorno alimentar ou medicação exigem orientação profissional.","footer":"ARA 1721 · só local em 127.0.0.1:17210 · sem conta, sem telemetria","f_weightKg":"Massa corporal (kg)","f_durationMin":"Duração da sessão (min)","f_intensity":"Intensidade","opt_intensity_low":"Baixa","opt_intensity_moderate":"Moderada","opt_intensity_high":"Alta","f_sweatRate":"Taxa de suor","opt_sweatRate_low":"Baixa","opt_sweatRate_medium":"Média","opt_sweatRate_high":"Alta","r_preCarbsG":"Carboidrato antes (g)","r_duringCarbsPerHourG":"Carboidrato durante (g/h)","r_duringCarbsTotalG":"Carboidrato durante, total (g)","r_postProteinG":"Proteína depois (g)","r_postCarbsG":"Carboidrato depois (g)","r_fluidPreMl":"Líquido antes (ml)","r_fluidDuringPerHourMl":"Líquido durante (ml/h)","r_fluidAfterMl":"Líquido depois (ml)","r_sodiumMgPerHour":"Sódio (mg/h)","r_timeline":"Linha do tempo","r_note":"Nota"},"es":{"subtitle":"Una línea de tiempo de platos de combustible: qué comer y beber antes, durante y después de entrenar, a la medida de tu cuerpo y tu sesión.","heroTitle":"Línea de tiempo de platos","heroText":"Tres platos en una línea: carga antes, bebe y picotea durante, reconstruye después.","formTitle":"Planifícalo","run":"Calcular","demo":"Cargar demo","result":"Resultado","waiting":"Tu plan aparecerá aquí.","disclaimerTitle":"Límites honestos","disclaimer":"Educación general en nutrición deportiva: no es consejo médico ni dietético ni sustituye a un dietista-nutricionista. Los objetivos son estimaciones; alergias, diabetes, afecciones renales, historial de trastorno alimentario o medicación requieren orientación profesional.","footer":"ARA 1721 · solo local en 127.0.0.1:17210 · sin cuenta, sin telemetría","f_weightKg":"Masa corporal (kg)","f_durationMin":"Duración de la sesión (min)","f_intensity":"Intensidad","opt_intensity_low":"Baja","opt_intensity_moderate":"Moderada","opt_intensity_high":"Alta","f_sweatRate":"Tasa de sudor","opt_sweatRate_low":"Baja","opt_sweatRate_medium":"Media","opt_sweatRate_high":"Alta","r_preCarbsG":"Carbohidratos antes (g)","r_duringCarbsPerHourG":"Carbohidratos durante (g/h)","r_duringCarbsTotalG":"Carbohidratos durante, total (g)","r_postProteinG":"Proteína después (g)","r_postCarbsG":"Carbohidratos después (g)","r_fluidPreMl":"Líquido antes (ml)","r_fluidDuringPerHourMl":"Líquido durante (ml/h)","r_fluidAfterMl":"Líquido después (ml)","r_sodiumMgPerHour":"Sodio (mg/h)","r_timeline":"Línea de tiempo","r_note":"Nota"}};
var lang = localStorage.getItem("ara1721-lang") || "en";
if (!I18N[lang]) lang = "en";
function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function applyLang(l) {
  lang = l; localStorage.setItem("ara1721-lang", l);
  document.documentElement.lang = l === "pt" ? "pt-BR" : l;
  document.querySelectorAll("[data-i18n]").forEach(function(el) { el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b) { b.classList.toggle("active", b.getAttribute("data-lang") === l); });
}
document.querySelectorAll("[data-lang]").forEach(function(b) {
  b.addEventListener("click", function() { applyLang(b.getAttribute("data-lang")); });
});
document.querySelectorAll("input[type=range]").forEach(function(r) {
  r.addEventListener("input", function() { var o = document.getElementById(r.id + "-out"); if (o) o.textContent = r.value; });
});
function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function fmtVal(v) {
  if (Array.isArray(v)) {
    if (!v.length) return "—";
    if (typeof v[0] === "object") return "<ul>" + v.map(function(it) {
      return "<li>" + Object.keys(it).map(function(k) { return esc(it[k]); }).join(" · ") + "</li>";
    }).join("") + "</ul>";
    return esc(v.join(", "));
  }
  if (v && typeof v === "object") return "<ul>" + Object.keys(v).map(function(k) {
    return "<li>" + esc(k) + ": " + esc(v[k]) + "</li>"; }).join("") + "</ul>";
  return esc(v);
}
function render(obj) {
  var html = "";
  Object.keys(obj).forEach(function(k) {
    if (k === "agent") return;
    var big = (k === "score" || k === "totalMinutes") ? ' class="big"' : "";
    html += '<div class="rrow"><b>' + esc(t("r_" + k)) + "</b><div" + big + ">" + fmtVal(obj[k]) + "</div></div>";
  });
  document.getElementById("result").innerHTML = html;
}
function payload() {
  var data = {};
  document.querySelectorAll("#form select").forEach(function(el) { data[el.id] = el.value; });
  document.querySelectorAll("#form input[type=number], #form input[type=range]").forEach(function(el) { data[el.id] = parseFloat(el.value); });
  document.querySelectorAll("#form input[type=checkbox]").forEach(function(el) {
    var g = el.getAttribute("data-group");
    if (g) { if (!data[g]) data[g] = []; if (el.checked) data[g].push(el.getAttribute("data-value")); }
    else data[el.id] = el.checked;
  });
  return data;
}
document.getElementById("form").addEventListener("submit", function(ev) {
  ev.preventDefault();
  fetch("/api/fuel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload()) })
    .then(function(r) { return r.json(); }).then(render)
    .catch(function(e) { document.getElementById("result").textContent = String(e); });
});
document.getElementById("demo-btn").addEventListener("click", function() {
  fetch("/api/demo").then(function(r) { return r.json(); }).then(render);
});
applyLang(lang);
</script></body></html>
`;
}
