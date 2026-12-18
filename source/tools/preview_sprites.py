#!/usr/bin/env python3
"""Parse src/js/sprites.js + palette.js, validate, and render preview sheets.
Usage: python3 tools/preview_sprites.py
"""
import json, re, sys, os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPR = os.path.join(ROOT, 'src/js/sprites.js')
PAL = os.path.join(ROOT, 'src/js/palette.js')
OUT = os.path.join(ROOT, 'preview')
S = 6

def hexrgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) + (255,)

def load_palette():
    txt = open(PAL).read()
    def block(name):
        m = re.search(r'window\.' + name + r'\s*=\s*\{(.*?)\};', txt, re.S)
        d = {}
        for k, v in re.findall(r'"(.)"\s*:\s*(null|"#[0-9a-fA-F]{6}")', m.group(1)):
            d[k] = None if v == 'null' else hexrgb(v.strip('"'))
        return d
    return block('PALETTE'), block('HERO_CHANNELS')

def load_sprites():
    txt = open(SPR).read()
    pre = 'window.SPRITE_DATA = '
    if not txt.startswith(pre): sys.exit('sprites.js must start with ' + pre)
    body = txt[len(pre):].rstrip()
    if not body.endswith(';'): sys.exit('sprites.js must end with ;')
    return json.loads(body[:-1])

def validate(spr, pal):
    errs = []
    for name, rows in spr.items():
        n = 32 if name == 'app_icon' else 16
        if len(rows) != n: errs.append(f'{name}: {len(rows)} rows (want {n})')
        allowed = set(pal) | (set('1234567') if name.startswith('hero_') else set())
        for i, r in enumerate(rows):
            if len(r) != n: errs.append(f'{name} row {i}: len {len(r)}')
            bad = set(r) - allowed
            if bad: errs.append(f'{name} row {i}: bad chars {bad}')
    if errs:
        print('\n'.join(errs)); sys.exit('VALIDATION FAILED')

def render(rows, pal, ch, scale=S, bg=None):
    n = len(rows)
    im = Image.new('RGBA', (n, n), bg or (0, 0, 0, 0))
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            col = ch[c] if c in ch else pal[c]
            if col: im.putpixel((x, y), col)
    return im.resize((n * scale, n * scale), Image.NEAREST)

def checker(w, h):
    im = Image.new('RGBA', (w, h), (235, 235, 235, 255)); d = ImageDraw.Draw(im)
    for y in range(0, h, 12):
        for x in range(0, w, 12):
            if (x // 12 + y // 12) % 2: d.rectangle([x, y, x + 11, y + 11], fill=(205, 205, 215, 255))
    return im

def sheet(names, spr, pal, ch, fname, cols=8, ground=None):
    cw, chh = 16 * S + 16, 16 * S + 30
    rows = (len(names) + cols - 1) // cols
    im = Image.new('RGBA', (cols * cw + 8, rows * chh + 8), (60, 50, 80, 255))
    d = ImageDraw.Draw(im)
    for i, n in enumerate(names):
        x, y = 8 + (i % cols) * cw, 8 + (i // cols) * chh
        sz = len(spr[n]) * S if n != 'app_icon' else 16 * S
        tile = render(spr[n], pal, ch, S if n != 'app_icon' else 3)
        base = checker(sz, sz) if ground is None else render(spr[ground], pal, ch)
        base.alpha_composite(tile)
        im.paste(base, (x, y))
        d.text((x, y + sz + 4), n, fill=(255, 255, 255, 255))
    im.save(os.path.join(OUT, fname))

def scene(spr, pal, ch):
    G = {'g': 'grass', 'h': 'grass2', 'p': 'path_dirt', 'w': 'water1', 'b': 'bridge', 's': 'path_stone',
         'f': 'grass_dark', 'l': 'lawn', 'c': 'candy', 'm': 'marble', 'r': 'carpet', 'n': 'sand', 'i': 'path_ice', 'S': 'snow'}
    ground = [
        'ggghgggpgggghggfff',
        'gghggggpggggggffff',
        'ggggggppgghgggffff',
        'wwwwwwbwwwwwwwwwww',
        'wwwwwwbwwwwwwwwwww',
        'ggggggpgggggsssssg',
        'ghgggppgggggsmmmsg',
        'ggggppgggghgsmrmsg',
        'llllpplllllgsmrmsg',
        'nnnnppnnnnSSSiiSSS',
    ]
    objs = {(1, 0): 'tree', (3, 1): 'flowers', (10, 0): 'blossom_tree', (15, 0): 'pine', (16, 1): 'pine', (14, 2): 'mushroom',
            (2, 3): 'lilypad', (9, 4): 'lilypad', (11, 3): 'reeds', (0, 5): 'bush', (4, 6): 'sign', (9, 6): 'chest_closed',
            (10, 7): 'rock', (1, 8): 'hedge', (2, 8): 'hedge', (8, 8): 'roses', (12, 5): 'pillar', (16, 5): 'pillar',
            (14, 5): 'fountain', (3, 9): 'cupcake', (12, 9): 'crystal', (17, 9): 'crystal', (8, 2): 'fence', (9, 2): 'fence',
            (13, 8): 'portal', (8, 5): 'star', (11, 6): 'gem', (5, 1): 'heart', (6, 8): 'sparkle1', (0, 9): 'lollipop', (1, 9): 'candy_cane'}
    chars = {(6, 5): 'hero_down0', (7, 7): 'npc_licorne', (5, 2): 'npc_princesse', (13, 7): 'npc_reine', (11, 1): 'npc_renard',
             (2, 6): 'npc_lapin', (15, 9): 'npc_lutin', (6, 3): 'hero_up0', (9, 7): 'hero_side0', (16, 8): 'npc_hibou'}
    H, W = len(ground), len(ground[0])
    im = Image.new('RGBA', (W * 16, H * 16))
    cache = {}
    def r1(n):
        if n not in cache: cache[n] = render(spr[n], pal, ch, 1)
        return cache[n]
    for y, row in enumerate(ground):
        for x, c in enumerate(row): im.alpha_composite(r1(G[c]), (x * 16, y * 16))
    for (x, y), n in objs.items():
        if n in spr: im.alpha_composite(r1(n), (x * 16, y * 16))
    for (x, y), n in chars.items():
        if n not in spr: continue
        im.alpha_composite(r1(n), (x * 16, y * 16))
    if 'acc_couronne_down' in spr:
      hc = r1('hero_down0').copy(); hc.alpha_composite(r1('acc_couronne_down'))
      im.alpha_composite(hc, (6 * 16, 5 * 16))
    im = im.resize((W * 16 * 4, H * 16 * 4), Image.NEAREST)
    im.save(os.path.join(OUT, 'scene.png'))
    # pure tiling check: each ground tile 4x3
    tiles = [n for n in ORDER_TILES]
    im2 = Image.new('RGBA', (len(tiles) * 52, 52 * 1 + 0))
    t = Image.new('RGBA', (6 * 64 + 40, ((len(tiles) + 5) // 6) * 64 * 1 + 200))
    big = Image.new('RGBA', (4 * (48 + 4) * 4, ((len(tiles) + 3) // 4) * (48 + 12) * 4), (60, 50, 80, 255))
    d = ImageDraw.Draw(big)
    for i, n in enumerate(tiles):
        blk = Image.new('RGBA', (48, 48))
        for yy in range(3):
            for xx in range(3): blk.alpha_composite(r1(n), (xx * 16, yy * 16))
        blk = blk.resize((192, 192), Image.NEAREST)
        x, y = (i % 4) * 208, (i // 4) * 240
        big.paste(blk, (x + 4, y + 4)); d.text((x + 4, y + 200), n, fill=(255, 255, 255, 255))
    big.save(os.path.join(OUT, 'sheet_tiling.png'))

ORDER_TILES = ['grass', 'grass2', 'grass_dark', 'sand', 'snow', 'candy', 'lawn', 'marble', 'path_dirt', 'path_stone',
               'path_ice', 'water1', 'water2', 'bridge', 'carpet']

def main():
    pal, hc = load_palette()
    spr = load_sprites()
    validate(spr, pal)
    names = list(spr)
    alt = {'1': hexrgb('#6b3f2a'), '2': hexrgb('#3d2418'), '3': hexrgb('#b8805a'), '4': hexrgb('#8f5c3c'),
           '5': hexrgb('#4aa3e8'), '6': hexrgb('#2f5fb8'), '7': hexrgb('#ffe066')}
    tiles = [n for n in names if n in ORDER_TILES]
    chars = [n for n in names if n.startswith('npc_') or n.startswith('hero_')]
    acc = [n for n in names if n.startswith('acc_')]
    icons = [n for n in names if n.startswith('ic_') or n == 'app_icon']
    objs = [n for n in names if n not in tiles + chars + acc + icons]
    sheet(tiles, spr, pal, hc, 'sheet1_tiles.png')
    sheet(objs, spr, pal, hc, 'sheet2_objects.png')
    sheet(objs, spr, pal, hc, 'sheet2b_objects_on_grass.png', ground='grass')
    sheet(chars, spr, pal, hc, 'sheet3_characters.png')
    sheet(chars, spr, pal, hc, 'sheet3b_characters_on_grass.png', ground='grass')
    heroes = [n for n in names if n.startswith('hero_')]
    sheet(heroes, spr, pal, alt, 'sheet3c_hero_alt_colours.png', cols=6)
    # accessories composited on hero
    accs = []
    combos = {}
    for a in acc:
        d = a.rsplit('_', 1)[1]
        hero = {'down': 'hero_down0', 'up': 'hero_up0', 'side': 'hero_side0'}[d]
        key = a + '+hero'
        combos[key] = [list(r) for r in spr[hero]]
        for y, r in enumerate(spr[a]):
            for x, c in enumerate(r):
                if c != '.': combos[key][y][x] = c
        combos[key] = [''.join(r) for r in combos[key]]
    spr2 = dict(spr); spr2.update(combos)
    sheet(acc, spr, pal, hc, 'sheet4_accessories.png', cols=6)
    sheet(list(combos), spr2, pal, hc, 'sheet4b_accessories_on_hero.png', cols=6, ground='grass')
    sheet(icons, spr, pal, hc, 'sheet5_icons.png')
    scene(spr, pal, hc)
    print('OK', len(spr), 'sprites')

if __name__ == '__main__':
    main()
