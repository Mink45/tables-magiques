import re, json, os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src'); DIST = os.path.join(ROOT, 'dist')
os.makedirs(DIST, exist_ok=True)
html = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
css = open(os.path.join(SRC, 'style.css'), encoding='utf-8').read()
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')
def inline(m):
    js = open(os.path.join(SRC, m.group(1)), encoding='utf-8').read()
    return '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>'
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
VERSION = sys.argv[1] if len(sys.argv) > 1 else '1'
pwa = ('<link rel="manifest" href="manifest.webmanifest">\n'
       '<link rel="apple-touch-icon" href="icon-180.png">\n'
       '<link rel="apple-touch-icon" sizes="180x180" href="icon-180.png">\n'
       '<link rel="apple-touch-icon" sizes="167x167" href="icon-167.png">\n'
       '<link rel="apple-touch-icon" sizes="152x152" href="icon-152.png">\n'
       '<link rel="icon" type="image/png" href="icon-192.png">\n'
       '<script>window.TM_PWA=1;window.TM_VERSION="%s";</script>' % VERSION)
open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8').write(html.replace('<!--PWA-->', pwa))
# Icônes à partir du sprite app_icon
pal = {}
for k, v in re.findall(r'"(.)":\s*"(#[0-9a-fA-F]{6})"', open(os.path.join(SRC, 'js/palette.js')).read().split('HERO_CHANNELS')[0]):
    pal[k] = v
data = json.loads(open(os.path.join(SRC, 'js/sprites.js')).read().split('=', 1)[1].strip().rstrip(';'))
rows = data['app_icon']
img = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
for y, r in enumerate(rows):
    for x, c in enumerate(r):
        if pal.get(c): img.putpixel((x, y), tuple(int(pal[c][i:i+2], 16) for i in (1, 3, 5)) + (255,))
bg = img.getpixel((1, 1))
for size, k in ((192, 6), (512, 16), (180, 5), (167, 5), (152, 4)):
    big = img.resize((32 * k, 32 * k), Image.NEAREST)
    out = Image.new('RGBA', (size, size), bg)
    out.paste(big, ((size - 32 * k) // 2, (size - 32 * k) // 2), big)
    out.convert('RGB').save(os.path.join(DIST, 'icon-%d.png' % size))
manifest = {"name": "Tables Magiques", "short_name": "Tables", "start_url": "./index.html", "scope": "./",
            "display": "standalone", "orientation": "any", "background_color": "#3b2760", "theme_color": "#3b2760", "lang": "fr",
            "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]}
json.dump(manifest, open(os.path.join(DIST, 'manifest.webmanifest'), 'w'), indent=1)
sw = """const CACHE = 'tables-magiques-%s';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-152.png', './icon-167.png', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
""" % VERSION
open(os.path.join(DIST, 'sw.js'), 'w').write(sw)
print('built', os.path.getsize(os.path.join(DIST, 'index.html')), 'bytes')
