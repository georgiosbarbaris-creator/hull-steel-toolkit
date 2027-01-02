#!/usr/bin/env python3
"""Builds docs/bulk/ (installable offline app) from bulk/*.js + template. Usage: python3 tools/make_bulk.py"""
import pathlib,json
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent;S=R/"bulk";O=R/"docs"/"bulk";O.mkdir(parents=True,exist_ok=True)
VER="bulk-v5"
code="\n".join((S/f"{n}.js").read_text("utf8") for n in["ch1","ch2","cargo","lists","extra","calc","figs","uk","pdf","app"])
assert "</script" not in code
t=(S/"template.html").read_text("utf8").replace("/*CODE*/",code)
(S/"standalone.html").write_text(t.replace("<!--PWA-->\n",""),"utf8")
pwa='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Bulk Master"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#96301d">'
(O/"index.html").write_text(t.replace("<!--PWA-->",pwa),"utf8")
(O/"manifest.webmanifest").write_text(json.dumps({"name":"Bulk Master","short_name":"Bulk Master","start_url":"./","scope":"./","display":"standalone","background_color":"#96301d","theme_color":"#96301d","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}),"utf8")
(O/"sw.js").write_text((R/"docs/voyage/sw.js").read_text("utf8").replace('const C="voyage-v7"',f'const C="{VER}"').replace('"exceljs.min.js",',"").replace('startsWith("voyage")','startsWith("bulk-")'),"utf8")
im=Image.new("RGB",(1024,1024),"#0f5f78");d=ImageDraw.Draw(im)
d.polygon([(150,420),(890,420),(840,640),(230,640)],fill="#2b2724");d.polygon([(205,570),(856,570),(840,640),(800,720),(290,720),(225,640)],fill="#a93a24")
d.rectangle((200,250,330,420),fill="#f4efe9");d.rectangle((185,215,345,255),fill="#f4efe9")
for x in(390,540,690):d.polygon([(x,420),(x+120,420),(x+60,330)],fill="#d9a441")
d.rectangle((0,700,1024,1024),fill="#0a4659")
for n,s in(("icon-512.png",512),("icon-192.png",192),("apple-touch-icon.png",180)):im.resize((s,s),Image.LANCZOS).save(O/n)
print("built",(O/"index.html").stat().st_size)
