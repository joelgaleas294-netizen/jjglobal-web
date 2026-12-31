#!/usr/bin/env python3
"""Genera las páginas del sitio de JJ Global (español en la raíz, inglés en /en).
Uso: python3 fuente/generar.py            escribe el sitio en la raíz del repositorio
     python3 fuente/generar.py --muestra DIR   escribe una copia de muestra, sin analítica ni envío de formularios
Los textos salen de textos.json (pares español, inglés), articulos.json y de este archivo."""
import json,re,sys,html,pathlib
RAIZ=pathlib.Path(__file__).resolve().parent.parent
F=RAIZ/"fuente"
T=json.load(open(F/"textos.json"));ART=json.load(open(F/"articulos.json"))
MUESTRA="--muestra" in sys.argv
SAL=pathlib.Path(sys.argv[sys.argv.index("--muestra")+1]) if MUESTRA else RAIZ
DOM="https://www.jjglobalsa.com/"
WA="https://wa.me/50499288718"
L=0      # idioma: 0 español, 1 inglés
PRE=""   # prefijo relativo a la raíz del sitio
sp=lambda s:re.sub(r"</?span>","",s)
def t(k): return sp(T[k][L])
def d(es,en): return (es,en)[L]
def u(p): # enlace a una página del mismo idioma
    if MUESTRA: p=p.replace("blog/#","blog/index.html#") if "#" in p else (p+"index.html" if p.endswith("/") else p)
    return PRE+("en/" if L else "")+p
def a(p): return PRE+p   # recurso común
IC={"fl":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
"wa":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.9-.9-.8.8a4 4 0 0 1-2.4-2.4l.8-.8-.9-1.9z" fill="currentColor"/></svg>'}
def logo(col): return f'<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M108.57 18.45A82 82 0 0 1 174.91 133.35" fill="none" stroke="#2e8a5f" stroke-width="14"/><path d="M166.34 148.2A82 82 0 0 1 33.66 148.2" fill="none" stroke="#2f86a8" stroke-width="14"/><path d="M25.09 133.35A82 82 0 0 1 91.43 18.45" fill="none" stroke="#C99A3E" stroke-width="14"/><path fill="{col}" d="M76.31 128.78C89 128.78 96.47 122.1 96.47 110.11V69.8H82.88V110.34C82.88 115.38 80.41 117.88 76.31 117.88C72.17 117.88 69.71 115.38 69.71 110.42V106.67H55.92V110.19C55.92 122.1 63.46 128.78 76.31 128.78ZM121.5 128.78C134.2 128.78 141.66 122.1 141.66 110.11V69.8H128.06V110.34C128.06 115.38 125.6 117.88 121.5 117.88C117.36 117.88 114.9 115.38 114.9 110.42V106.67H101.11V110.19C101.11 122.1 108.65 128.78 121.5 128.78Z"/></svg>'
NAV=[("servicios.html",("Servicios","Services")),("certificaciones.html",("Certificaciones","Certifications")),("carbono.html",("Carbono","Carbon")),("plataformas.html",("Plataformas","Platforms")),("herramientas.html",("Herramientas","Tools")),("nosotros.html",("Nosotros","About us")),("blog/",("Blog","Blog"))]
def wa(msg): 
    from urllib.parse import quote
    return WA+"?text="+quote(msg)
SVC=[("diagnostico",("Diagnóstico de sostenibilidad","Sustainability assessment")),("eudr",("Cumplimiento EUDR","EUDR compliance")),("huella",("Huella de carbono","Carbon footprint")),("certificacion",("Preparación para certificaciones","Certification readiness")),("cuestionario",("Evaluaciones y cuestionarios de compradores","Buyer assessments and questionnaires")),("gestion",("Sistemas de gestión, calidad, ambiente, seguridad e inocuidad","Management systems, quality, environment, safety and food safety")),("esg",("Estrategia y reportes de sostenibilidad","Sustainability strategy and reporting")),("fda",("Requisitos FDA para exportar","FDA requirements for export")),("carbono",("Proyectos de carbono, JJ Carbon System","Carbon projects, JJ Carbon System")),("insetting",("Insetting, Alcance 3","Insetting, Scope 3")),("campo",("Agricultura y adaptación al clima","Agriculture and climate adaptation")),("proyectos",("Estudios sociales y formulación de proyectos","Social studies and project design")),("arraigo",("Programa ARRAIGO","ARRAIGO Program")),("origen",("Plataforma JJ Origen","JJ Origen platform")),("otro",("Otro tema","Something else"))]
def contacto(sel="diagnostico",tit=None,txt=None):
    tit=tit or d("Cuéntenos qué necesita demostrar","Tell us what you need to prove")
    txt=txt or d("Le respondemos con los siguientes pasos y, si procede, con una propuesta técnica y económica por escrito.","We will reply with the next steps and, where it applies, a written technical and financial proposal.")
    ops="".join(f'<option value="{k}"{" selected" if k==sel else ""}>{v[L]}</option>' for k,v in SVC)
    vias=[(d("WhatsApp y teléfono","WhatsApp and phone"),f'<a href="{WA}">+504 9928-8718</a>'),(d("Información general","General enquiries"),'<a href="mailto:info@jjglobalsa.com">info@jjglobalsa.com</a>'),(d("Comercial","Commercial"),'<a href="mailto:comercial@jjglobalsa.com">comercial@jjglobalsa.com</a>'),(d("Departamento técnico","Technical department"),'<a href="mailto:departamentotecnico@jjglobalsa.com">departamentotecnico@jjglobalsa.com</a>'),(d("Gerencia","Management"),'<a href="mailto:gerencia@jjglobalsa.com">gerencia@jjglobalsa.com</a>'),(d("Oficina","Office"),"Corquín, Copán, Honduras")]
    return f'''<section class="b bosque" id="contacto"><div class="w cont"><div>
<h2>{tit}</h2><p>{txt}</p>
<p class="fila"><a class="bt oro" href="{wa(d("Buen día, quisiera hacer una consulta a JJ Global.","Good day, I would like to ask JJ Global a question."))}">{IC["wa"]}{d("Escribir por WhatsApp","Message us on WhatsApp")}</a><a class="bt lin" href="{wa(d("Buen día, quisiera agendar una reunión con JJ Global.","Good day, I would like to schedule a meeting with JJ Global."))}">{d("Agendar una reunión","Schedule a meeting")}</a></p>
<dl class="vias">{"".join(f"<div><dt>{x}</dt><dd>{y}</dd></div>" for x,y in vias)}</dl></div>
<form class="panel" id="f" novalidate>
<div class="campos">
<label class="a">{d("¿Sobre qué tema?","What is it about?")}<select id="f-svc" name="servicio">{ops}</select></label>
<label>{t("f.name")}<input id="f-name" name="nombre" autocomplete="name" required></label>
<label>{t("f.mail")}<input id="f-mail" name="correo" type="email" autocomplete="email" required></label>
<label><span>{t("f.org")} <span class="opt">{d("(opcional)","(optional)")}</span></span><input id="f-org" name="organizacion" autocomplete="organization"></label>
<label><span>{t("f.tel")} <span class="opt">{d("(opcional)","(optional)")}</span></span><input id="f-tel" name="telefono" type="tel" autocomplete="tel"></label>
<label class="a">{t("f.msg")}<textarea id="f-msg" name="mensaje" required></textarea></label></div>
<label class="hp" aria-hidden="true">No llenar<input id="f-hp" name="_honey" tabindex="-1" autocomplete="off"></label>
<p class="err" id="f-err" role="alert" hidden>{t("f.err")}</p>
<div><button class="bt" id="f-go" type="submit">{t("f.send")}</button></div>
<div class="okm" id="f-ok" role="status" hidden><b>{t("f.okt")}</b><p>{d("Gracias por escribirnos. Le responderemos a su correo.","Thank you for writing. We will reply to your email.")}</p></div>
<div class="okm" id="f-no" role="status" hidden><b>{t("f.ready")}</b><pre id="f-txt"></pre><p class="fila"><a class="bt" id="f-wa" href="{WA}">{t("f.wa")}</a><a class="bt lin" id="f-em" href="mailto:info@jjglobalsa.com">{t("f.em")}</a></p></div>
<p class="nota">{t("pv.f")} <a href="{u("privacidad.html")}">{t("pv.l").lower()}</a>.</p></form></div></section>'''
def pagina(arch,titulo,desc,cuerpo,activa=None,js=(),par=True,robots=None,extra="",canon=None,cont=True,sel="diagnostico"):
    """par: existe la misma página en el otro idioma"""
    global PRE
    otro=("en/"+arch) if not L else arch
    ruta=("en/" if L else "")+arch
    pub=lambda r:DOM+re.sub(r"(^|/)index\.html$",r"\1",r)
    alt=f'<link rel="alternate" hreflang="es" href="{pub(arch)}"><link rel="alternate" hreflang="en" href="{pub("en/"+arch)}"><link rel="alternate" hreflang="x-default" href="{pub(arch)}">' if par else ""
    idi=PRE+otro if par else PRE+("en/blog/index.html" if not L else "blog/index.html")
    if not MUESTRA: idi=re.sub(r"index\.html$","",idi) or "./"
    nav="".join(f'<a href="{u(p)}"{" aria-current=page" if p==activa else ""}>{n[L]}</a>' for p,n in NAV)
    acc=f'<a href="https://sgd.jjglobalsa.com/login">{d("Acceso clientes","Client access")}</a>'
    leng=f'<a class="idi {{}}" href="{idi}" lang="{d("en","es")}" hreflang="{d("en","es")}">{d("English","Español")}</a>'
    va='' if MUESTRA else '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script><script defer src="/_vercel/insights/script.js"></script>'
    pie=f'''<footer class="pie"><div class="w"><div><a class="marca" href="{u("index.html") if MUESTRA else u("") or "./"}">{logo("#fff")}<span>JJ Global</span></a><p>{d("Sostenibilidad demostrada con datos, del origen a la industria.","Sustainability proven with data, from origin to industry.")}</p><p>Corquín, Copán, Honduras</p></div>
<nav aria-label="{d("Servicios","Services")}"><h2>{d("Servicios","Services")}</h2><a href="{u("servicios.html")}#empresas">{d("Empresas e industria","Companies and industry")}</a><a href="{u("servicios.html")}#exportadores">{d("Exportadores y compradores","Exporters and buyers")}</a><a href="{u("servicios.html")}#territorios">{d("Territorios y campo","Territories and field")}</a><a href="{u("plataformas.html")}">{d("Tecnología y datos","Technology and data")}</a></nav>
<nav aria-label="{d("Recursos","Resources")}"><h2>{d("Recursos","Resources")}</h2><a href="{u("herramientas.html")}#autodiagnostico">{t("n.quiz")}</a><a href="{u("herramientas.html")}#calculadora">{t("n.calc")}</a><a href="{u("herramientas.html")}#guia">{d("Guía de café libre de deforestación","Deforestation-free coffee guide")}</a><a href="{u("nosotros.html")}#preguntas">{t("n.faq")}</a><a href="{u("blog/")}">Blog</a></nav>
<nav aria-label="{d("Contacto","Contact")}"><h2>{d("Contacto","Contact")}</h2><a href="{WA}">+504 9928-8718</a><a href="mailto:info@jjglobalsa.com">info@jjglobalsa.com</a><a href="https://www.instagram.com/jjglobal.hn/">Instagram</a>{acc}</nav>
<div class="leg"><p>© <span class="yr">2026</span> JJ Global</p><a href="{u("terminos.html")}">{t("n.terms")}</a><a href="{u("privacidad.html")}">{t("pv.l")}</a></div></div></footer>'''
    h=f'''<!doctype html>
<html lang="{d("es","en")}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{html.escape(desc)}">
{f'<meta name="robots" content="{robots}">' if robots else ""}<link rel="canonical" href="{canon or pub(ruta)}">{alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="JJ Global"><meta property="og:title" content="{titulo}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:url" content="{canon or pub(ruta)}"><meta property="og:image" content="{DOM}og-jjglobal.jpg"><meta property="og:locale" content="{d("es_HN","en_US")}">
<meta name="theme-color" content="#0d2c21">
<link rel="icon" href="{a("favicon.ico")}" sizes="48x48"><link rel="icon" type="image/png" sizes="192x192" href="{a("favicon-192.png")}"><link rel="apple-touch-icon" href="{a("favicon-192.png")}">
<link rel="preload" href="{a("fuentes/archivo.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{a("css/sitio.css")}">
{extra}{va}
</head>
<body>
<a class="saltar" href="#contenido">{d("Ir al contenido","Skip to content")}</a>
<header class="top"><div class="w"><a class="marca" href="{u("index.html") if MUESTRA else u("") or "./"}">{logo("#10241b")}<span>JJ Global</span></a>
<nav class="nav" aria-label="{d("Principal","Main")}">{nav}</nav>
{leng.format("d")}<a class="bt k" href="#contacto">{d("Contacto","Contact")}</a>
<details class="menu"><summary aria-label="{d("Menú","Menu")}"><svg class="m1" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><svg class="m2" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></summary><nav aria-label="{d("Menú","Menu")}">{nav}{acc}{leng.format("")}</nav></details>
</div></header>
<main id="contenido">
{cuerpo}
{contacto(sel) if cont else ""}
</main>
{pie}
<a class="wa" href="{wa(d("Buen día, quisiera hacer una consulta a JJ Global.","Good day, I would like to ask JJ Global a question."))}" aria-label="WhatsApp">{IC["wa"]}</a>
<script src="{a("js/sitio.js")}" defer></script>{"".join(f'<script src="{a("js/"+x)}" defer></script>' for x in js)}
</body>
</html>
'''
    h=h.replace("  "," ")
    if MUESTRA: h=h.replace("<head>",'<head data-muestra>',1) if False else h.replace('<html ','<html data-muestra ',1)
    p=SAL/ruta;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(h)
def cab(h2,p="",id=""): return f'<div class="cab"><h2{f" id={id}" if id else ""}>{h2}</h2>{f"<p>{p}</p>" if p else ""}</div>'
def inter(h1,p,saltos=()): return f'<section class="bosque int"><div class="w"><h1>{h1}</h1><p>{p}</p>'+(f'<nav class="saltos" aria-label="{d("En esta página","On this page")}">'+"".join(f'<a href="#{i}">{n}</a>' for i,n in saltos)+"</nav>" if saltos else "")+"</div></section>"
def ul(ks): return '<ul class="lista">'+"".join(f"<li>{t(k) if k in T else k}</li>" for k in ks)+"</ul>"
def acord(items): return '<div class="ac">'+"".join(f'<details{f" id={i[3]}" if len(i)>3 else ""}><summary>{i[0]}</summary><div class="resp">{i[1]}</div></details>' for i in items)+"</div>"
exec((F/"paginas.py").read_text())
for L in (0,1):
    todo()
print("listo",SAL)
