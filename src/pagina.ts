// pagina.ts — trilingual dashboard (EN default, PT, ES).
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 2029 — Autonomous Bus Scenario Planner</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f8fafc;background:radial-gradient(900px 520px at 8%% -10%%,#f59e0b55,transparent),radial-gradient(760px 520px at 108%% 112%%,#f59e0b33,transparent),#070b14}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#e2e8f0;font-weight:800;cursor:pointer}
.pill button.on{background:#f59e0b;color:#0b0f1a}.brand{padding:8px 12px;font-weight:900;letter-spacing:.04em}
h1{font-size:clamp(30px,5vw,54px);margin:20px 0 6px;line-height:1.05}.sub{color:#cbd5e1;max-width:760px;line-height:1.55;font-size:17px}
.layout{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:18px}.hero{text-align:center}.hero-art{max-width:520px}
@media(max-width:820px){.layout{grid-template-columns:1fr}.hero{grid-row:auto;order:0}}
.card{background:rgba(255,255,255,.065);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px;min-width:0}
.hero-art{width:100%%;max-width:460px;height:auto}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.kpi{border-radius:20px;padding:16px;background:linear-gradient(150deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid #f59e0b66;min-width:0}
.kpi b{display:block;font-size:clamp(24px,4vw,38px);color:#f59e0b;overflow-wrap:anywhere}.kpi span{color:#cbd5e1;font-size:13px;line-height:1.35;display:block}
.row{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;align-items:center;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.055);margin-top:10px}
.row .det{color:#cbd5e1;font-size:14px;flex:1 1 260px;line-height:1.45}
.badge{border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px;background:rgba(255,255,255,.1)}
.badge.good{color:#4ade80}.badge.watch{color:#facc15}.badge.critical{color:#f87171}
.bar{height:10px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;flex:1 1 120px;min-width:90px}.bar i{display:block;height:100%%;background:linear-gradient(90deg,#f59e0b,#fff)}
textarea{width:100%%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.22);background:#0a0f1c;color:#f1f5f9;padding:14px;font-family:ui-monospace,monospace;font-size:13px}
.btn{border:0;border-radius:999px;padding:12px 22px;font-weight:900;background:#f59e0b;color:#0b0f1a;cursor:pointer;margin:12px 8px 0 0}
.btn.ghost{background:rgba(255,255,255,.1);color:#f8fafc}.note{color:#a8b6c8;font-size:14px;line-height:1.6;margin-top:16px}
h2{margin:0 0 14px;font-size:22px}
</style></head><body><div class="wrap">
<header><div class="pill"><span class="brand">ARA 2029</span><span class="brand" data-i18n="local"></span></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="layout">
<section class="card hero"><svg viewBox="0 0 380 190" class="hero-art" aria-hidden="true"><ellipse cx="190" cy="95" rx="150" ry="68" fill="none" stroke="#f59e0b" stroke-width="7" stroke-dasharray="16 10"/><circle cx="340" cy="95" r="13" fill="#0b0f1a" stroke="#f59e0b" stroke-width="5"/><circle cx="265" cy="154" r="13" fill="#0b0f1a" stroke="#f59e0b" stroke-width="5"/><circle cx="115" cy="154" r="13" fill="#0b0f1a" stroke="#f59e0b" stroke-width="5"/><circle cx="40" cy="95" r="13" fill="#0b0f1a" stroke="#f59e0b" stroke-width="5"/><circle cx="115" cy="36" r="13" fill="#0b0f1a" stroke="#f59e0b" stroke-width="5"/><circle cx="265" cy="36" r="13" fill="#0b0f1a" stroke="#f59e0b" stroke-width="5"/><rect x="152" y="72" width="76" height="46" rx="14" fill="#f59e0b"/><rect x="164" y="82" width="52" height="18" rx="6" fill="#111827"/><circle cx="172" cy="122" r="9" fill="#111827"/><circle cx="208" cy="122" r="9" fill="#111827"/></svg></section>
<section class="card"><h2 data-i18n="metrics"></h2><div class="kpis" id="kpis"></div></section>
<section class="card"><h2 data-i18n="items"></h2><div id="rows"></div></section>
</div>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input" spellcheck="false"></textarea><br>
<button class="btn" id="run" data-i18n="run"></button><button class="btn ghost" id="demoBtn" data-i18n="demo"></button>
<p id="msg" class="note" role="status"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={"en": {"title": "Autonomous Bus Scenario Planner", "subtitle": "Driverless loop, stops, headway and supervision — sized before the first wheel turns.", "metrics": "Key numbers", "items": "Breakdown", "score": "score", "good": "good", "watch": "watch", "critical": "critical", "tryhint": "Paste JSON like the example file and run it locally — nothing leaves this machine.", "run": "Run scenario", "demo": "Reload demo", "limits": "Honest limits: a local scenario planner with fixed dwell and speed assumptions you supply. It does not certify a driverless service and does not replace transit planning, safety cases or the transport authority.", "ok": "Scenario updated.", "err": "Invalid JSON or scenario.", "local": "Local only · 127.0.0.1", "try": "Try your own scenario", "m_fleet_needed": "Fleet needed", "m_loop_time_min": "Loop time (min)", "m_capacity_per_hour": "Capacity / hour", "m_peak_load": "Peak load", "m_load_factor_pct": "Load factor (%)", "m_unsupervised_stops": "Unsupervised stops"}, "pt": {"title": "Planejador de Cenários de Ônibus Autônomo", "subtitle": "Circuito sem motorista, paradas, intervalo e supervisão — dimensionados antes da primeira roda girar.", "metrics": "Números-chave", "items": "Detalhamento", "score": "nota", "good": "bom", "watch": "atenção", "critical": "crítico", "tryhint": "Cole um JSON como o do arquivo de exemplo e rode localmente — nada sai desta máquina.", "run": "Rodar cenário", "demo": "Recarregar demo", "limits": "Limites honestos: planejador local de cenários com premissas fixas de parada e velocidade fornecidas por você. Não certifica um serviço sem motorista e não substitui planejamento de transporte, análises de segurança nem o órgão de transporte.", "ok": "Cenário atualizado.", "err": "JSON ou cenário inválido.", "local": "Só local · 127.0.0.1", "try": "Teste seu próprio cenário", "m_fleet_needed": "Frota necessária", "m_loop_time_min": "Tempo de volta (min)", "m_capacity_per_hour": "Capacidade / hora", "m_peak_load": "Carga de pico", "m_load_factor_pct": "Fator de carga (%)", "m_unsupervised_stops": "Paradas sem supervisão"}, "es": {"title": "Planificador de Escenarios de Autobús Autónomo", "subtitle": "Circuito sin conductor, paradas, intervalo y supervisión — dimensionados antes de que gire la primera rueda.", "metrics": "Cifras clave", "items": "Detalle", "score": "nota", "good": "bueno", "watch": "atención", "critical": "crítico", "tryhint": "Pega un JSON como el del archivo de ejemplo y ejecútalo localmente — nada sale de esta máquina.", "run": "Ejecutar escenario", "demo": "Recargar demo", "limits": "Límites honestos: planificador local de escenarios con supuestos fijos de parada y velocidad que aportas. No certifica un servicio sin conductor y no sustituye la planificación de transporte, los análisis de seguridad ni a la autoridad de transporte.", "ok": "Escenario actualizado.", "err": "JSON o escenario no válido.", "local": "Solo local · 127.0.0.1", "try": "Prueba tu propio escenario", "m_fleet_needed": "Flota necesaria", "m_loop_time_min": "Tiempo de vuelta (min)", "m_capacity_per_hour": "Capacidad / hora", "m_peak_load": "Carga pico", "m_load_factor_pct": "Factor de carga (%)", "m_unsupervised_stops": "Paradas sin supervisión"}};
const DEMO_INPUT={"route": {"name": "Campus Loop", "loop_km": 6.4, "speed_kmh": 22, "headway_min": 8, "capacity": 40, "supervisors_per_bus": 0.5}, "stops": [{"name": "Main Gate", "dwell_s": 35, "boardings_per_hour": 210, "alightings_per_hour": 40, "supervised": true}, {"name": "Library", "dwell_s": 25, "boardings_per_hour": 130, "alightings_per_hour": 95, "supervised": true}, {"name": "Labs", "dwell_s": 30, "boardings_per_hour": 85, "alightings_per_hour": 120, "supervised": false}, {"name": "Dorms", "dwell_s": 28, "boardings_per_hour": 160, "alightings_per_hour": 70, "supervised": false}, {"name": "Sports Hall", "dwell_s": 22, "boardings_per_hour": 60, "alightings_per_hour": 150, "supervised": true}, {"name": "Station", "dwell_s": 40, "boardings_per_hour": 45, "alightings_per_hour": 190, "supervised": true}]};
let lang=localStorage.getItem("ara2029-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function fmt(v){return (typeof v==="number")?(Math.round(v*100)/100).toString():String(v);}
function render(){if(!data)return;const t=I18N[lang];
 document.getElementById("kpis").innerHTML=Object.keys(data.metrics).map(function(k){
  return '<div class="kpi"><b>'+esc(fmt(data.metrics[k]))+'</b><span>'+esc(t["m_"+k]||k)+'</span></div>';}).join("");
 document.getElementById("rows").innerHTML=data.items.map(function(it){
  const sc=Math.max(0,Math.min(100,it.score));
  return '<div class="row"><strong>'+esc(it.name)+'</strong><span class="badge '+esc(it.status)+'">'+esc(t[it.status]||it.status)+' · '+t.score+' '+fmt(it.score)+'</span><span class="bar"><i style="width:'+sc+'%"></i></span><span class="det">'+esc(it.detail)+'</span></div>';}).join("");}
function apply(){document.documentElement.lang=(lang==="pt"?"pt-BR":lang);
 document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=I18N[lang][e.dataset.i18n]||"";});
 document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.dataset.lang===lang);});
 render();}
document.querySelectorAll("[data-lang]").forEach(function(b){b.onclick=function(){lang=b.dataset.lang;localStorage.setItem("ara2029-lang",lang);apply();};});
function loadDemo(){fetch("/api/demo").then(function(r){return r.json();}).then(function(d){data=d;apply();});}
document.getElementById("demoBtn").onclick=loadDemo;
document.getElementById("run").onclick=function(){
 fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value})
 .then(function(r){if(!r.ok)throw new Error("bad");return r.json();})
 .then(function(d){data=d;render();document.getElementById("msg").textContent=I18N[lang].ok;})
 .catch(function(){document.getElementById("msg").textContent=I18N[lang].err;});};
document.getElementById("input").value=JSON.stringify(DEMO_INPUT,null,2);
apply();loadDemo();
</script></body></html>
`;
