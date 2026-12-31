"""Imagen que se muestra al compartir un enlace del sitio (1200 x 630)."""
from PIL import Image,ImageDraw,ImageFont,ImageOps
from pathlib import Path
R=Path(__file__).resolve().parent.parent
def f(t,w,x):
    a=ImageFont.truetype(str(R/"fuentes/archivo.woff2"),t);a.set_variation_by_axes([w,x]);return a
im=Image.new("RGB",(1200,630),"#0d2c21");d=ImageDraw.Draw(im)
lg=Image.open(R/"logo-jjglobal.png").convert("RGB").resize((72,72),Image.LANCZOS)
m=Image.new("L",(288,288),0);ImageDraw.Draw(m).ellipse((4,4,284,284),fill=255)
im.paste(lg,(64,52),m.resize((72,72),Image.LANCZOS))
d.text((152,88),"JJ Global",font=f(36,650,112),fill="white",anchor="lm")
d.text((1136,88),"www.jjglobalsa.com",font=f(26,500,100),fill="#dfeae2",anchor="rm")
d.text((64,176),"Sostenibilidad que se",font=f(68,650,112),fill="white")
d.text((64,252),"demuestra con datos",font=f(68,650,112),fill="white")
x=0
for n in("industria","comercio","territorio","tecnologia"):
    im.paste(ImageOps.fit(Image.open(R/f"img/{n}.webp").convert("RGB"),(297,250),Image.LANCZOS),(x,380));x+=301
im.save(R/"og-jjglobal.jpg",quality=88,optimize=True);im.save("/home/user/v/og.png")
