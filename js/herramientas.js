/* JJ Global: autodiagnóstico, calculadora y filtro de sellos */
(() => {
const $=i=>document.getElementById(i), EN=document.documentElement.lang==="en", K=EN?1:0, I=EN?"en":"es", tx=(es,en)=>EN?en:es;
const nf=(n,d=0)=>n.toLocaleString(EN?"en-US":"es-HN",{minimumFractionDigits:d,maximumFractionDigits:d});
const alRes=e=>{if(innerWidth<=860)e.scrollIntoView({block:"start"});};

/* Filtro de sellos */
const chips=[...document.querySelectorAll(".chips button")];
chips.forEach(b=>b.addEventListener("click",()=>{chips.forEach(x=>x.setAttribute("aria-pressed",x===b));document.querySelectorAll(".sello").forEach(s=>s.hidden=b.dataset.f!=="all"&&s.dataset.c!==b.dataset.f);}));

/* Autodiagnóstico */
if($("qz")){
const QA=[
 {a:0,q:{es:"¿Lleva registros de producción, insumos y ventas por parcela o finca?",en:"Do you keep production, input and sales records by plot or farm?"},r:{es:"Implementar registros de finca: producción, insumos, labores y ventas.",en:"Set up farm records: production, inputs, labor and sales."}},
 {a:0,q:{es:"¿Tiene sus parcelas georreferenciadas (coordenadas o polígonos)?",en:"Are your plots geolocated (coordinates or polygons)?"},r:{es:"Georreferenciar parcelas con polígonos: es requisito para mercados libres de deforestación.",en:"Map plots with polygons: required for deforestation-free markets."}},
 {a:0,q:{es:"¿Cuenta con un responsable o sistema interno de control para la sostenibilidad?",en:"Do you have a person or internal control system in charge of sustainability?"},r:{es:"Designar un responsable y crear un sistema interno de control.",en:"Appoint a lead and build an internal control system."}},
 {a:1,q:{es:"¿Maneja la pulpa y las aguas mieles sin verterlas a fuentes de agua?",en:"Do you manage coffee pulp and wastewater without dumping them into water sources?"},r:{es:"Tratar las aguas mieles y compostar la pulpa: reduce metano y contaminación.",en:"Treat wastewater and compost pulp: cuts methane and pollution."}},
 {a:1,q:{es:"¿Fertiliza según análisis de suelo y evita agroquímicos prohibidos?",en:"Do you fertilize based on soil tests and avoid banned agrochemicals?"},r:{es:"Hacer análisis de suelo y un plan de nutrición; revisar la lista de productos prohibidos.",en:"Run soil tests and a nutrition plan; check the banned-products list."}},
 {a:1,q:{es:"¿Tiene sombra diversificada o prácticas de conservación de suelo y agua?",en:"Do you have diverse shade or soil and water conservation practices?"},r:{es:"Diversificar la sombra y establecer barreras vivas y coberturas.",en:"Diversify shade and set up live barriers and ground cover."}},
 {a:2,q:{es:"¿Cumple con salario mínimo, edad mínima de trabajo y equipo de protección?",en:"Do you meet minimum wage, minimum working age and protective equipment rules?"},r:{es:"Revisar condiciones laborales: salario, edad mínima, contratos y seguridad ocupacional.",en:"Review labor conditions: wages, minimum age, contracts and occupational safety."}},
 {a:2,q:{es:"¿Participan mujeres y jóvenes en las decisiones de la organización?",en:"Do women and young people take part in the organization's decisions?"},r:{es:"Incorporar un enfoque de género y participación en la gobernanza.",en:"Build a gender and participation approach into governance."}},
 {a:3,q:{es:"¿Puede demostrar que sus parcelas no provienen de deforestación reciente?",en:"Can you show that your plots do not come from recent deforestation?"},r:{es:"Analizar el cambio de uso de suelo de cada parcela con imágenes satelitales.",en:"Analyze each plot's land-use change with satellite imagery."}},
 {a:3,q:{es:"¿Ha medido la huella de carbono de su producto u organización?",en:"Have you measured the carbon footprint of your product or organization?"},r:{es:"Medir la huella de carbono con ISO 14067 o ISO 14064-1 y definir metas de reducción.",en:"Measure the carbon footprint with ISO 14067 or ISO 14064-1 and set reduction targets."}}
];
const QAREA=[["Gestión y registros","Management and records"],["Prácticas ambientales","Environmental practices"],["Social y laboral","Social and labor"],["Carbono y mercado","Carbon and market"]];
const OP=[["Sí","Yes",2],["En parte","Partly",1],["No","No",0]];
$("qz-i").innerHTML=QAREA.map((ar,ai)=>`<fieldset style="margin-bottom:26px"><legend>${ar[K]}</legend><div style="display:grid;gap:18px">`+QA.map((q,i)=>q.a!==ai?"":`<div class="preg"><p id="qq${i}">${i+1}. ${q.q[I]}</p><div class="ops" role="radiogroup" aria-labelledby="qq${i}">`+OP.map(o=>`<label><input type="radio" name="q${i}" value="${o[2]}"><span>${o[K]}</span></label>`).join("")+"</div></div>").join("")+"</div></fieldset>").join("");
const vacio=$("qz-o").innerHTML, ans=()=>QA.map((_,i)=>{const x=$("qz").querySelector(`[name=q${i}]:checked`);return x?+x.value:null;});
const prog=()=>{const n=ans().filter(x=>x!==null).length;$("qz-n").textContent=n+" / 10";$("qz-b").style.width=n*10+"%";};
$("qz").addEventListener("change",prog);
$("qz-r").onclick=()=>{$("qz").reset();$("qz-o").innerHTML=vacio;prog();};
$("qz").addEventListener("submit",e=>{e.preventDefault();
  const A=ans(),n=A.filter(x=>x!==null).length,pct=Math.round(A.reduce((s,x)=>s+(x||0),0)/20*100);
  const N=pct>=75?[["Lista para avanzar","Ready to move forward"],["Su organización tiene buenas bases. El siguiente paso es formalizar la evidencia y elegir la certificación o el estándar de carbono adecuado.","Your organization has solid foundations. The next step is to formalize evidence and choose the right certification or carbon standard."]]
   :pct>=45?[["En camino","On the way"],["Hay avances importantes, pero también brechas que un auditor detectaría. Un plan de implementación ordenado ayuda a cerrarlas.","There is real progress, but also gaps an auditor would find. An organized implementation plan helps close them."]]
   :[["Etapa inicial","Early stage"],["Conviene empezar por los registros y las prácticas básicas antes de buscar una certificación. Un diagnóstico de campo le dará la ruta.","Start with records and basic practices before seeking certification. A field assessment will give you the roadmap."]];
  const areas=QAREA.map((ar,ai)=>{const ix=QA.map((q,i)=>q.a===ai?i:-1).filter(i=>i>=0);return[ar[K],Math.round(ix.reduce((t,i)=>t+(A[i]||0),0)/(ix.length*2)*100)];});
  const br=QA.map((q,i)=>[q.r[I],A[i]||0]).filter(x=>x[1]<2).sort((a,b)=>a[1]-b[1]).slice(0,4).map(x=>x[0]);
  $("qz-o").innerHTML=`<p>${tx("Nivel general","Overall level")}</p><p class="gran">${pct} %</p><h3>${N[0][K]}</h3><p>${N[1][K]}</p>`+(n<10?`<p><b>${tx(`Respondió ${n} de 10 preguntas. Las que faltan se cuentan como «No».`,`You answered ${n} of 10 questions. Unanswered ones count as “No”.`)}</b></p>`:"")+areas.map(a=>`<div class="med"><div><span>${a[0]}</span><b>${a[1]} %</b></div><div class="bar"><i style="width:${a[1]}%"></i></div></div>`).join("")+(br.length?`<h3>${tx("Brechas que conviene atender primero","Gaps to address first")}</h3><ol style="padding-left:1.2em;display:grid;gap:8px">${br.map(x=>`<li>${x}</li>`).join("")}</ol>`:"")+`<div><button class="bt oro" type="button" id="qz-s">${tx("Enviar mi resultado","Send my result")}</button></div>`;
  $("qz-s").onclick=()=>window.llenar("diagnostico",tx("Resultado de mi autodiagnóstico: ","My self-assessment result: ")+pct+" % ("+N[0][K]+").\n"+areas.map(a=>a[0]+": "+a[1]+" %").join("\n")+(br.length?"\n"+tx("Brechas principales:","Main gaps:")+"\n"+br.map((x,i)=>i+1+". "+x).join("\n"):""));
  alRes($("qz-o"));
});
}

/* Calculadora de huella */
if($("cc")){
const AP=[
 ["SAP","San Pedro Sula","San Pedro Sula",15.4526,-87.9236],["XPL","Tegucigalpa / Comayagua (Palmerola)","Tegucigalpa / Comayagua (Palmerola)",14.3824,-87.6212],
 ["RTB","Roatán","Roatán",16.3168,-86.5230],["LCE","La Ceiba","La Ceiba",15.7425,-86.8530],
 ["GUA","Ciudad de Guatemala","Guatemala City",14.5833,-90.5275],["SAL","San Salvador","San Salvador",13.4409,-89.0557],
 ["MGA","Managua","Managua",12.1415,-86.1682],["SJO","San José, Costa Rica","San José, Costa Rica",9.9939,-84.2088],
 ["PTY","Ciudad de Panamá","Panama City",9.0714,-79.3835],["BOG","Bogotá","Bogotá",4.7016,-74.1469],
 ["MEX","Ciudad de México","Mexico City",19.4363,-99.0721],["CUN","Cancún","Cancún",21.0365,-86.8771],
 ["MIA","Miami","Miami",25.7959,-80.2870],["FLL","Fort Lauderdale","Fort Lauderdale",26.0726,-80.1527],
 ["IAH","Houston","Houston",29.9902,-95.3368],["ATL","Atlanta","Atlanta",33.6407,-84.4277],
 ["JFK","Nueva York","New York",40.6413,-73.7781],["LAX","Los Ángeles","Los Angeles",33.9416,-118.4085],
 ["MAD","Madrid","Madrid",40.4983,-3.5676],["AMS","Ámsterdam","Amsterdam",52.3105,4.7683],["FRA","Fráncfort","Frankfurt",50.0379,8.5622]
];
/* Factores de referencia (demostración):
   vuelos: DESNZ/DEFRA (Reino Unido), kg CO2e por pasajero-km con forzamiento radiativo; +8 % por desvíos de ruta
   combustibles: US EPA GHG Emission Factors Hub, kg CO2 por galón (gasolina 8,78; diésel 10,21; propano 5,72) */
const CF={sh:0.186,lh:0.148,uplift:1.08,limit:3700,
  fuel:{gas:8.78/3.785,dsl:10.21/3.785,lpg:5.72/3.785},bus:0.027,
  veh:{car:["gas",12],pick:["dsl",10],moto:["gas",30]}};
["cc-from","cc-to"].forEach((id,j)=>{$(id).innerHTML=AP.map(a=>`<option value="${a[0]}">${a[1+K]} (${a[0]})</option>`).join("");$(id).value=j?"MIA":"SAP";});
const tipo=()=>+$("cc").querySelector("[name=cct]:checked").value;
$("cc").querySelectorAll("[name=cct]").forEach(r=>r.addEventListener("change",()=>{$("cc").querySelectorAll("[data-p]").forEach(p=>p.hidden=+p.dataset.p!==tipo());$("cc-e").hidden=true;}));
$("cc-veh").onchange=()=>{const x=CF.veh[$("cc-veh").value];$("cc-el").hidden=!x;if(x)$("cc-eff").value=x[1];};
const km=(a,b)=>{const r=x=>x*Math.PI/180,p=r(b[3]-a[3]),q=r(b[4]-a[4]),h=Math.sin(p/2)**2+Math.cos(r(a[3]))*Math.cos(r(b[3]))*Math.sin(q/2)**2;return 2*6371*Math.asin(Math.sqrt(h));};
const sel=i=>$(i).selectedOptions[0].textContent;
$("cc").addEventListener("submit",e=>{e.preventDefault();
  let kg=0,L=[],que="",err="",anual=false;const T=tipo();
  if(T===0){const a=AP.find(x=>x[0]===$("cc-from").value),b=AP.find(x=>x[0]===$("cc-to").value),pax=Math.max(1,Math.round(+$("cc-pax").value||1)),rt=$("cc-rt").checked;
    if(a===b)err=tx("Elija aeropuertos de origen y destino diferentes.","Choose different origin and destination airports.");
    else{const d=km(a,b),k=d*CF.uplift*(rt?2:1);kg=k*(d<CF.limit?CF.sh:CF.lh)*pax;que=tx("Vuelo ","Flight ")+a[0]+" - "+b[0]+(rt?tx(", ida y vuelta",", round trip"):"");
      L=[[tx("Ruta","Route"),`${a[1+K]} - ${b[1+K]}`],[tx("Distancia volada","Distance flown"),nf(k)+" km"+(rt?tx(", ida y vuelta",", round trip"):"")],[tx("Pasajeros","Passengers"),nf(pax)]];}
  }else if(T===1){const t=$("cc-veh").value,k0=+$("cc-km").value,k=k0*($("cc-vrt").checked?2:1),ef=+$("cc-eff").value;
    if(!(k0>0))err=tx("Escriba la distancia en kilómetros.","Enter the distance in kilometres.");
    else if(t!=="bus"&&!(ef>0))err=tx("Escriba el rendimiento en km por litro.","Enter the fuel efficiency in km per litre.");
    else{L=[[tx("Vehículo","Vehicle"),sel("cc-veh")],[tx("Distancia","Distance"),nf(k)+" km"]];
      if(t==="bus")kg=k*CF.bus;else{const l=k/ef;kg=l*CF.fuel[CF.veh[t][0]];L.push([tx("Combustible estimado","Estimated fuel"),nf(l/3.785,1)+tx(" galones"," gallons")]);}
      que=sel("cc-veh")+", "+nf(k)+" km";}
  }else{const q=+$("cc-qty").value,p=+$("cc-per").value,l=($("cc-unit").value==="gal"?q*3.785:q)*p;anual=p>1;
    if(!(q>0))err=tx("Escriba la cantidad de combustible.","Enter the amount of fuel.");
    else{kg=l*CF.fuel[$("cc-fuel").value];L=[[tx("Combustible","Fuel"),sel("cc-fuel")],[tx("Litros totales","Total litres"),nf(l)+(anual?tx(" al año"," per year"):"")]];que=sel("cc-fuel")+", "+nf(l)+tx(" litros"," litres")+(anual?tx(" al año"," per year"):"");}
  }
  $("cc-e").hidden=!err;$("cc-e").textContent=err;if(err)return;
  const g=kg>=1000,R=(g?nf(kg/1000,2)+" t":nf(kg,kg<10?1:0)+" kg")+" CO₂e";
  $("cc-o").innerHTML=`<p>${tx("Huella estimada","Estimated footprint")}${anual?tx(" al año"," per year"):""}</p><p class="gran">${g?nf(kg/1000,2):nf(kg,kg<10?1:0)} <small>${g?"t":"kg"} CO₂e</small></p><dl class="dat">${L.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl><p style="font-size:.95rem">${tx("Factores de referencia: DESNZ/DEFRA para vuelos, con forzamiento radiativo y 8 % por desvíos de ruta, y US EPA para combustibles. Resultado orientativo, no es un inventario verificado.","Reference factors: DESNZ/DEFRA for flights, with radiative forcing and 8% for routing, and US EPA for fuels. Indicative result, not a verified inventory.")}</p><div><button class="bt oro" type="button" id="cc-s">${tx("Pedir una medición completa","Request a full measurement")}</button></div>`;
  $("cc-s").onclick=()=>window.llenar("huella",tx("Usé la calculadora de su sitio web: ","I used the calculator on your website: ")+que+" = "+R+".\n"+tx("Me interesa una medición completa de la huella de carbono de mi organización.","I would like a full carbon footprint measurement for my organization."));
  alRes($("cc-o"));
});
}
})();
