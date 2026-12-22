#!/usr/bin/env python3
"""Builds the small forwarding site for an old web address.

One tiny page per old address. Each page sends the visitor straight to its match on
the new site and names that match as the main address. Google reads an instant
refresh like this as a permanent move.

Usage: python3 forward/build.py <map.json> <old-domain> <new-origin> "<new site name>" <out-dir>
"""
import html, json, pathlib, sys

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>This page moved to {name}</title>
<link rel="canonical" href="{url}">
<meta http-equiv="refresh" content="0; url={url}">
</head>
<body>
<p>This page moved to {name}. <a href="{url}">Go to the page</a></p>
</body>
</html>
"""
LOST = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{old} is now {name}</title>
</head>
<body>
<p>{old} is now {name}. <a id="go" href="{home}">Go to {name}</a></p>
<script>
var map = {map}, prefixes = {prefixes}, origin = {origin};
var path = location.pathname.toLowerCase().replace(/\\/+$/, "") || "/";
var to = map[path];
for (var i = 0; !to && i < prefixes.length; i++) if (path.indexOf(prefixes[i][0]) === 0) to = prefixes[i][1];
to = origin + (to || "/");
document.getElementById("go").href = to;
location.replace(to);
</script>
</body>
</html>
"""

def main(map_file, old, origin, name, out):
    rows = {k: v for k, v in json.loads(pathlib.Path(map_file).read_text("utf-8")).items() if not k.startswith("_")}
    out = pathlib.Path(out)
    exact = {k: v for k, v in rows.items() if not k.endswith("/*")}
    exact.setdefault("/", "/")
    prefixes = sorted(([k[:-1].lower(), v] for k, v in rows.items() if k.endswith("/*")), key=lambda p: -len(p[0]))
    for src, dst in exact.items():
        page = out / src.strip("/") / "index.html"
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(PAGE.format(name=html.escape(name), url=html.escape(origin + dst, quote=True)), "utf-8")
    js = lambda v: json.dumps(v, ensure_ascii=False).replace("<", "\\u003c")
    (out / "404.html").write_text(LOST.format(old=old, name=html.escape(name), home=origin + "/", map=js({k.lower(): v for k, v in exact.items()}), prefixes=js(prefixes), origin=js(origin)), "utf-8")
    (out / "CNAME").write_text(old + "\n", "utf-8")
    (out / ".nojekyll").write_text("", "utf-8")
    print(f"{old}: {len(exact)} pages")

if __name__ == "__main__":
    main(*sys.argv[1:])
