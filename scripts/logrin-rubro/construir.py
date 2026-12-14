#!/usr/bin/env python3
"""Arma las páginas de Logrin por rubro (R-293): una plantilla y una ficha por rubro.

Uso:  python3 scripts/logrin-rubro/construir.py
Lee:  scripts/logrin-rubro/plantilla.html, scripts/logrin-rubro/fichas.json
      y la barra y el pie de kivo-restaurantes.html (para que sigan iguales al resto del sitio).
Escribe: logrin-<rubro>.html en la raíz del sitio.

Los planes, precios y la tabla de Kivo están en la plantilla: son iguales en todas las páginas.
"""
import html
import json
import pathlib
import urllib.parse

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
WA = "https://wa.me/51917952528?text="

ICO_SI = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>'
ICO_PRONTO = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'


def e(t):
    return html.escape(t, quote=True)


def wa(texto):
    return WA + urllib.parse.quote(texto, safe="")


def partes_comunes():
    src = (RAIZ / "kivo-restaurantes.html").read_text(encoding="utf-8")
    i, j = src.index('<a class="skip"'), src.index("</header>") + len("</header>")
    barra = src[i:j]
    k, m = src.index('<footer class="pie"'), src.index('<script src="js/datos.js')
    pie = src[k:m]
    acceso_viejo = barra[barra.index("<!--acceso-->"):barra.index("<!--/acceso-->")]
    acceso_nuevo = (acceso_viejo.replace('data-sv="kivo"', 'data-sv="logrin"')
                    .replace("Iniciar sesión en Kivo Agentes", "Iniciar sesión en Logrin Negocio")
                    .replace("en Kivo Agentes</span>", "en Logrin Negocio</span>"))
    barra = barra.replace(acceso_viejo, acceso_nuevo)
    # Frase de Kivo pedida por el dueño (13-dic), por si la barra de origen aún tiene la vieja
    barra = barra.replace("Agentes con tecnología neuronal que atienden a tus clientes a toda hora", "La IA con tecnología neuronal de FlexGo que atiende 24/7").replace("La IA con tecnología neuronal de FlexGo, atiende 24/7", "La IA con tecnología neuronal de FlexGo que atiende 24/7")
    return barra, pie


def lista(items, clase=""):
    return "".join(f"<li>{x}</li>" for x in items)


def construir(f, plantilla, barra, pie):
    url = f"https://flexgogroup.com/{f['archivo']}"
    msg_wa = f"Hola, {f['wa_soy']} y quiero conocer Logrin."
    tarjeta = "".join(f'<li>{ICO_SI}<span>{x}</span></li>' for x in f["tarjeta_si"]) + \
              "".join(f'<li class="lr-p">{ICO_PRONTO}<span>{x} <span class="lr-pronto">Muy pronto</span></span></li>' for x in f["tarjeta_pronto"])
    dolor = "".join(f'<article class="glass"><span class="rb-hora">{e(d[0])}</span><h3>{e(d[1])}</h3><p>{e(d[2])}</p></article>' for d in f["dolor"])
    funciones = "".join(f'<article class="feature glass"><span class="feature-icon">{d[0]}</span><h3>{e(d[1])}</h3><p>{d[2]}</p></article>' for d in f["funciones"])
    pronto = "".join(f"<li>{x}</li>" for x in f["pronto"])
    ya = "".join(f"<li>{x}</li>" for x in f["ya"])
    ld = {
        "@context": "https://schema.org", "@type": "SoftwareApplication",
        "name": f["ld_nombre"], "applicationCategory": "BusinessApplication", "operatingSystem": "Web",
        "url": url, "inLanguage": "es", "description": f["descripcion"],
        "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "PEN"} for n, p in
                   (("Esencial", "99"), ("Intermedio", "159"), ("Pro", "249"), ("Ultra", "312"))],
        "isRelatedTo": {"@type": "Service", "name": "Kivo Agentes", "url": "https://flexgogroup.com/kivo.html"},
        "provider": {"@id": "https://flexgogroup.com/#organizacion", "@type": "Organization", "name": "FlexGo Group", "url": "https://flexgogroup.com/"},
        "areaServed": [{"@type": "AdministrativeArea", "name": "San Martín, Perú"}],
    }
    otros = " · ".join(f'<a href="{a}">{t}</a>' for a, t in f["otros"])
    planes_wa = {p: wa(f"Hola, {f['wa_soy']} y quiero el plan {p} de Logrin.") for p in ("Esencial", "Intermedio", "Pro", "Ultra")}
    rep = {
        "{{TITULO}}": e(f["titulo"]), "{{DESCRIPCION}}": e(f["descripcion"]), "{{OG_TITULO}}": e(f["og_titulo"]),
        "{{URL}}": url, "{{LD}}": json.dumps(ld, ensure_ascii=False),
        "{{BARRA}}": barra, "{{PIE}}": pie, "{{RUBRO}}": f["archivo"][7:-5],
        "{{CEJA}}": e(f["ceja"]), "{{RUTA}}": e(f["ld_nombre"]), "{{H1}}": f["h1"], "{{HERO_P}}": e(f["hero_p"]),
        "{{WA_HABLAR}}": e(wa(msg_wa)), "{{TARJETA_T}}": e(f["tarjeta_t"]), "{{TARJETA}}": tarjeta,
        "{{DOLOR_T}}": e(f["dolor_t"]), "{{DOLOR}}": dolor,
        "{{FUNC_T}}": f["func_t"], "{{FUNCIONES}}": funciones,
        "{{YA}}": ya, "{{PRONTO}}": pronto, "{{PALABRA}}": e(f["palabra"]),
        "{{CIERRE_T}}": e(f["cierre_t"]), "{{CIERRE_P}}": e(f["cierre_p"]), "{{OTROS}}": otros,
        "{{WA_ESENCIAL}}": e(planes_wa["Esencial"]), "{{WA_INTERMEDIO}}": e(planes_wa["Intermedio"]),
        "{{WA_PRO}}": e(planes_wa["Pro"]), "{{WA_ULTRA}}": e(planes_wa["Ultra"]),
    }
    out = plantilla
    for k, v in rep.items():
        out = out.replace(k, v)
    assert "{{" not in out, f"Falta reemplazar algo en {f['archivo']}"
    (RAIZ / f["archivo"]).write_text(out, encoding="utf-8")
    print("listo:", f["archivo"], len(out), "bytes")


def main():
    plantilla = (AQUI / "plantilla.html").read_text(encoding="utf-8")
    fichas = json.loads((AQUI / "fichas.json").read_text(encoding="utf-8"))
    barra, pie = partes_comunes()
    for f in fichas:
        construir(f, plantilla, barra, pie)


if __name__ == "__main__":
    main()
