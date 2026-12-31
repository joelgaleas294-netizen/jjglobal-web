/* JJ Global: comportamiento común de todas las páginas */
(() => {
const $=i=>document.getElementById(i), EN=document.documentElement.lang==="en", MUESTRA=document.documentElement.hasAttribute("data-muestra");
const tx=(es,en)=>EN?en:es;
document.querySelectorAll(".yr").forEach(e=>e.textContent=new Date().getFullYear());

/* Direcciones de la página anterior (una sola página con secciones) */
const inicio=/\/(en\/)?(index\.html)?$/.test(location.pathname);
if(inicio){
  const h=location.hash.slice(1),V={nosotros:"nosotros.html",sectores:"nosotros.html#sectores",preguntas:"nosotros.html#preguntas",servicios:"servicios.html",certificaciones:"certificaciones.html",autodiagnostico:"herramientas.html#autodiagnostico",calculadora:"herramientas.html#calculadora",guia:"herramientas.html#guia",arraigo:"plataformas.html#arraigo","app-arraigo":"plataformas.html#arraigo",protocolo:"plataformas.html#arraigo",beneficios:"plataformas.html#arraigo",insetting:"carbono.html#insetting","carbon-system":"carbono.html#carbon-system",blog:"blog/"};
  const x=V[h]||(/^articulo-[a-z-]+$/.test(h)?"blog/"+h.slice(9)+".html":"");
  if(x&&!$(h))location.replace(x);
}

/* Menú del teléfono */
const menu=document.querySelector(".menu");
if(menu){
  menu.addEventListener("click",e=>{if(e.target.closest("nav a"))menu.open=false;});
  document.addEventListener("click",e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.open){menu.open=false;menu.querySelector("summary").focus();}});
}

/* Abrir la respuesta si la dirección apunta a ella */
const abrir=()=>{const e=location.hash&&$(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==="DETAILS")e.open=true;};
addEventListener("hashchange",abrir);abrir();

/* Formulario */
const f=$("f");if(!f)return;
document.addEventListener("click",e=>{const b=e.target.closest("[data-svc]");if(b)$("f-svc").value=b.dataset.svc;});
window.llenar=(svc,msg)=>{$("f-svc").value=svc;$("f-msg").value=msg;$("contacto").scrollIntoView();setTimeout(()=>$("f-name").focus({preventScroll:true}),400);};
const v=i=>$(i).value.trim(), tema=()=>$("f-svc").selectedOptions[0].textContent;
const texto=()=>[v("f-msg"),"",tx("Tema: ","Topic: ")+tema(),tx("Nombre: ","Name: ")+v("f-name"),v("f-org")&&tx("Organización: ","Organization: ")+v("f-org"),tx("Correo: ","Email: ")+v("f-mail"),v("f-tel")&&tx("Teléfono: ","Phone: ")+v("f-tel")].filter((x,i)=>x||i===1).join("\n");
f.addEventListener("submit",async e=>{
  e.preventDefault();
  const ok=v("f-name")&&v("f-msg")&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("f-mail"));
  $("f-err").hidden=!!ok;$("f-ok").hidden=$("f-no").hidden=true;
  if(!ok){[["f-name",v("f-name")],["f-mail",/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("f-mail"))],["f-msg",v("f-msg")]].find(x=>!x[1]&&($(x[0]).focus(),1));return;}
  if($("f-hp").value)return;
  const b=$("f-go"),l=b.textContent;b.disabled=true;b.textContent=tx("Enviando…","Sending…");
  let sent=false;
  if(!MUESTRA)try{
    const r=await fetch("https://formsubmit.co/ajax/jjglobalservicessa@gmail.com",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:tx("Nueva consulta desde la web, ","Website inquiry, ")+tema(),_template:"table",_captcha:"false",_replyto:v("f-mail"),[tx("Nombre","Name")]:v("f-name"),[tx("Organización","Organization")]:v("f-org")||"-",[tx("Correo","Email")]:v("f-mail"),[tx("Teléfono","Phone")]:v("f-tel")||"-",[tx("Tema","Topic")]:tema(),[tx("Mensaje","Message")]:v("f-msg")})});
    const j=await r.json().catch(()=>({}));sent=r.ok&&String(j.success)==="true";
  }catch(_){}
  b.disabled=false;b.textContent=l;
  if(sent){$("f-ok").hidden=false;f.reset();}
  else{const t=texto();$("f-txt").textContent=t;$("f-wa").href="https://wa.me/50499288718?text="+encodeURIComponent(t);$("f-em").href="mailto:info@jjglobalsa.com?subject="+encodeURIComponent(tx("Consulta desde la web, ","Website inquiry, ")+tema())+"&body="+encodeURIComponent(t);$("f-no").hidden=false;}
});
})();
