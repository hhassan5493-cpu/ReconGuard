const views = ["overview","phone","apk","network","device"];
const titles = {overview:"Security overview",phone:"Phone number checker",apk:"APK text auditor",network:"Network audit guide",device:"Android device guide"};
const $ = s => document.querySelector(s);
function showView(name){
  views.forEach(v=>$("#view-"+v).classList.toggle("active",v===name));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  $("#pageTitle").textContent=titles[name]; $("#crumb").textContent=name.toUpperCase();
  $("#sidebar").classList.remove("open"); window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1900)}
$("#checkPhone").addEventListener("click",()=>{
  const raw=$("#phoneInput").value.trim(), clean=raw.replace(/[\s().-]/g,"");
  const ok=/^\+[1-9]\d{7,14}$/.test(clean);
  const box=$("#phoneResult");box.classList.remove("hidden","bad");
  if(ok){box.innerHTML="<b>✓ Number format looks valid</b><br><span>International format: "+clean.replace(/</g,"&lt;")+"</span><br><small>This does not confirm that the number is active or identify its owner.</small>";}
  else{box.classList.add("bad");box.innerHTML="<b>✕ Number format needs attention</b><br><span>Use +, a country calling code, and 8–15 digits total. Remove spaces and punctuation.</span>";}
});
$("#phoneInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("#checkPhone").click()});
const input=$("#apkText");
input.addEventListener("input",()=>$("#charCount").textContent=input.value.length.toLocaleString()+" characters");
$("#fileInput").addEventListener("change",async e=>{
  const f=e.target.files[0]; if(!f)return;
  if(f.size>2*1024*1024){toast("Please choose a text file under 2 MB.");e.target.value="";return;}
  input.value=await f.text();$("#charCount").textContent=input.value.length.toLocaleString()+" characters";toast("Text file loaded locally.");
});
$("#clearAudit").addEventListener("click",()=>{input.value="";$("#charCount").textContent="0 characters";$("#auditResults").classList.add("hidden");$("#fileInput").value=""});
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#runAudit").addEventListener("click",()=>{
  const text=input.value;
  if(!text.trim()){toast("Paste or select some text first.");return}
  const exported=[...text.matchAll(/<(activity|service|receiver|provider)\b(?=[^>]*\bandroid:exported\s*=\s*["']true["'])[^>]*>/gi)];
  const urls=[...new Set(text.match(/http:\/\/[^\s"'<>]+/gi)||[])];
  const secretRules=[/((?:api[_-]?key|client[_-]?secret|access[_-]?token|password|bearer)\s*[:=]\s*)["']?([A-Za-z0-9_\-./+=]{8,})/gi,/AIza[0-9A-Za-z_-]{30,}/g,/AKIA[0-9A-Z]{16}/g];
  let secrets=[];
  secretRules.forEach(rule=>{for(const m of text.matchAll(rule)){secrets.push(m[0].slice(0,100));}});
  const findings=[];
  if(exported.length)findings.push({type:"Review",title:"Exported Android components",desc:exported.length+" component declaration(s) set android:exported=\"true\". Confirm each component needs to be externally accessible."});
  else findings.push({type:"Info",title:"No exported=true declarations found",desc:"No matching exported component declarations were detected in the supplied text."});
  if(urls.length)findings.push({type:"Warning",title:"Cleartext HTTP URLs",desc:urls.length+" unique HTTP URL(s) found: "+urls.slice(0,5).map(escapeHTML).join(", ")+(urls.length>5?" …":"")+". Prefer HTTPS where supported."});
  else findings.push({type:"Info",title:"No cleartext HTTP URLs detected",desc:"No plain HTTP URL patterns were found in the supplied text."});
  if(secrets.length)findings.push({type:"Warning",title:"Possible embedded secrets",desc:secrets.length+" possible secret-like pattern(s) found. Values are hidden in this report. Review the source securely and rotate any real exposed credentials."});
  else findings.push({type:"Info",title:"No obvious secret patterns detected",desc:"This simple pattern check cannot guarantee that credentials are absent."});
  $("#auditSummary").textContent=findings.length+" checks completed";
  $("#auditMetrics").innerHTML=[[""+exported.length,"Exported components"],[""+urls.length,"HTTP URLs"],[""+secrets.length,"Possible secrets"]].map(x=>'<div class="metric"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>').join("");
  $("#findings").innerHTML=findings.map(f=>'<article class="finding"><div class="mark">'+(f.type==="Warning"?"⚠":f.type==="Review"?"◈":"✓")+'</div><div><b>'+f.title+'</b><p>'+f.desc+'</p></div></article>').join("");
  $("#auditResults").classList.remove("hidden");$("#auditResults").scrollIntoView({behavior:"smooth",block:"start"});
});
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(b.dataset.copy);toast("Command copied.");}
  catch{toast("Copy is unavailable in this browser.");}
}));
