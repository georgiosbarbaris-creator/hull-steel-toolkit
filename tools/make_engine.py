#!/usr/bin/env python3
"""Builds docs/engine/ (installable offline app) from engine/*.js + template. Usage: python3 tools/make_engine.py"""
import pathlib,json
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent;S=R/"engine";O=R/"docs"/"engine";O.mkdir(parents=True,exist_ok=True)
VER="engine-v1"
code="\n".join((S/f"{n}.js").read_text("utf8") for n in["f1","f2","links","calc","app"])
assert "</script" not in code
t=(S/"template.html").read_text("utf8").replace("/*CODE*/",code)
(S/"standalone.html").write_text(t.replace("<!--PWA-->\n",""),"utf8")
pwa='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Engine Master"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#17493f">'
(O/"index.html").write_text(t.replace("<!--PWA-->",pwa),"utf8")
(O/"manifest.webmanifest").write_text(json.dumps({"name":"Engine Master","short_name":"Engine Master","start_url":"./","scope":"./","display":"standalone","background_color":"#17493f","theme_color":"#17493f","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}),"utf8")
(O/"sw.js").write_text((R/"docs/voyage/sw.js").read_text("utf8").replace('const C="voyage-v7"',f'const C="{VER}"').replace('"exceljs.min.js",',"").replace('startsWith("voyage")','startsWith("engine-")'),"utf8")
im=Image.new("RGB",(1024,1024),"#17493f");d=ImageDraw.Draw(im)
import math
c=512;pts=[]
for k in range(10):
    a=k*math.pi/5
    for r,o in((270,-.20),(360,-.13),(360,.13),(270,.20)):pts.append((c+r*math.cos(a+o),c+r*math.sin(a+o)))
d.polygon(pts,fill="#d98b4a");d.ellipse((c-190,c-190,c+190,c+190),fill="#17493f")
d.ellipse((c-120,c-120,c+120,c+120),fill="#eef3f5");d.polygon([(c-22,c),(c+22,c),(c+70,c-150)],fill="#a3141b")
for n,s in(("icon-512.png",512),("icon-192.png",192),("apple-touch-icon.png",180)):im.resize((s,s),Image.LANCZOS).save(O/n)
print("built",(O/"index.html").stat().st_size)
