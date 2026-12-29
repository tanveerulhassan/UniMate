#!/usr/bin/env python3
"""Build single-file UniMate.html: CSS, JS and assets embedded as data URIs.
Data still auto-saves in the browser (localStorage) for that file."""
import base64, mimetypes, pathlib, re
root = pathlib.Path(__file__).parent
out = pathlib.Path.home() / "workspace/your_files/UniMate.html"
html = (root/"index.html").read_text()
css = (root/"styles.css").read_text()
js = (root/"app.js").read_text()
def data_uri(rel):
    f = root/rel
    mime = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
    if f.suffix == ".svg": mime = "image/svg+xml"
    return f"data:{mime};base64," + base64.b64encode(f.read_bytes()).decode()
# embed every referenced asset (icons in JS are built as assets/icons/${n}.svg)
assets = set(re.findall(r'assets/[\w./-]+\.(?:svg|png|jpg)', html+css+js))
for icon in (root/"assets/icons").glob("*.svg"):
    assets.add("assets/icons/"+icon.name)
PIXEL = "data:image/gif;base64,R0lGODlhAQABAAAAACw="
for rel in sorted(assets, key=len, reverse=True):
    if rel.endswith(("logo-final-light.svg", "logo-final-dark.svg")):
        # CSS content:url(...png) already paints the correct theme logo;
        # a 1px src avoids embedding the big logo SVG at every occurrence.
        html, js = html.replace(rel, PIXEL), js.replace(rel, PIXEL)
        continue
    uri = data_uri("assets/presenter.jpg" if rel == "assets/presenter.svg" else rel)
    html, css, js = html.replace(rel, uri), css.replace(rel, uri), js.replace(rel, uri)
# dynamic icon() path -> embedded map
icon_map = {p.stem: data_uri("assets/icons/"+p.name)
            for p in sorted((root/"assets/icons").glob("*.svg")) if p.stem != "logo"}
import json
js = js.replace('src="assets/icons/${n}.svg"',
                'src="${(window.__UNIMATE_ICONS__||{})[n]||""}"')
assert "__UNIMATE_ICONS__" in js
html = html.replace('<link rel="stylesheet" href="styles.css">',
                    "<style>\n"+css+"\n</style>")
html = html.replace('<script src="app.js"></script>',
                    "<script>window.__UNIMATE_ICONS__="+json.dumps(icon_map)+";</script>\n"
                    "<script>\n"+js.replace("</script>", "<\\/script>")+"\n</script>")
assert 'src="assets/' not in html and 'href="styles.css"' not in html
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print(out, round(out.stat().st_size/1024), "KB")
