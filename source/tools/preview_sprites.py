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
        n = 32 if name == 'app_icon' or name.startswith('lm_') else 16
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


# ---- extension 2 (new biomes) ----
NEW_TILES = ['cloud', 'path_rainbow', 'path_gold', 'wet_sand', 'village_grass', 'cobble_warm']
NEW_OBJS = ['palm', 'shell', 'starfish', 'sandcastle', 'coral', 'boat', 'umbrella', 'cloud_puff', 'rainbow_arch', 'star_lamp',
            'moon_rock', 'harp', 'cottage', 'lantern', 'well', 'market_stall', 'flowerpot', 'haystack', 'drum', 'windmill', 'fence_white']
NEW_CRIT = ['butterfly1', 'butterfly2', 'firefly1', 'firefly2', 'bubble1', 'bubble2', 'leaf1', 'leaf2', 'note1', 'note2', 'snow1', 'snow2']
NEW_NPC = ['npc_sirene', 'npc_tortue', 'npc_poulpe', 'npc_crabe', 'npc_pegase', 'npc_etoile', 'npc_nuage', 'npc_oiseau', 'npc_musicien',
           'npc_chevalier', 'npc_prince', 'npc_magicienne', 'npc_mamie', 'npc_ourson', 'npc_herisson', 'npc_ecureuil', 'npc_papillon',
           'npc_abeille', 'npc_farfadet']
NEW_ALL = NEW_TILES + NEW_OBJS + NEW_CRIT + NEW_NPC

def mock(spr, pal, ch, fname, legend, ground, objs, chars):
    """10x8 tile mock scene: ground = list of strings (legend chars), objs/chars = {(x, y): name}."""
    H, W = len(ground), len(ground[0])
    im = Image.new('RGBA', (W * 16, H * 16))
    cache = {}
    def r1(n):
        if n not in cache: cache[n] = render(spr[n], pal, ch, 1)
        return cache[n]
    for y, row in enumerate(ground):
        for x, c in enumerate(row): im.alpha_composite(r1(legend[c]), (x * 16, y * 16))
    for layer in (objs, chars):
        for (x, y), n in sorted(layer.items(), key=lambda kv: kv[0][1]):
            if n in spr: im.alpha_composite(r1(n), (x * 16, y * 16))
    im.resize((W * 16 * 4, H * 16 * 4), Image.NEAREST).save(os.path.join(OUT, fname))

def biome_scenes(spr, pal, ch):
    mock(spr, pal, ch, 'scene_sea.png', {'s': 'sand', 'w': 'wet_sand', 'o': 'water1', 'O': 'water2', 'b': 'bridge'}, [
        'ssssssssss',
        'ssssssssss',
        'ssssssssss',
        'ssssssssss',
        'wwwwwwwwww',
        'wwwwwwwwww',
        'oooOoooooO',
        'ooooooOooo'],
        {(0, 0): 'palm', (8, 0): 'palm', (3, 0): 'umbrella', (6, 2): 'sandcastle', (1, 2): 'shell', (9, 3): 'starfish',
         (4, 4): 'starfish', (8, 5): 'shell', (0, 5): 'boat', (1, 5): 'boat', (2, 6): 'coral', (7, 7): 'coral', (5, 6): 'bubble1', (8, 6): 'bubble2'},
        {(4, 2): 'hero_down0', (2, 4): 'npc_crabe', (6, 4): 'npc_tortue', (9, 6): 'npc_sirene', (4, 7): 'npc_poulpe'})
    mock(spr, pal, ch, 'scene_sky.png', {'c': 'cloud', 'g': 'path_gold', 'r': 'path_rainbow'}, [
        'cccgcccccc',
        'cccgcccccc',
        'cccggggrrr',
        'cccccccrcc',
        'cccccccrcc',
        'ggggggggcc',
        'cccccccgcc',
        'cccccccgcc'],
        {(0, 0): 'cloud_puff', (1, 0): 'cloud_puff', (5, 0): 'rainbow_arch', (2, 2): 'star_lamp', (6, 1): 'star_lamp', (9, 0): 'moon_rock',
         (8, 4): 'harp', (0, 4): 'cloud_puff', (9, 7): 'cloud_puff', (5, 7): 'moon_rock', (1, 7): 'rainbow_arch', (6, 3): 'firefly1', (2, 6): 'note1'},
        {(3, 3): 'hero_down0', (5, 3): 'npc_pegase', (9, 2): 'npc_etoile', (1, 6): 'npc_nuage', (4, 6): 'npc_oiseau', (9, 5): 'npc_magicienne'})
    mock(spr, pal, ch, 'scene_village.png', {'v': 'village_grass', 'c': 'cobble_warm', 'g': 'grass'}, [
        'vvvvcvvvvv',
        'vvvvcvvvvv',
        'cccccccccc',
        'vvvvccvvvv',
        'vvvvccvvvv',
        'vvvvccvvvv',
        'vvvvccvvvv',
        'vvvvccvvvv'],
        {(0, 0): 'cottage', (1, 0): 'cottage', (2, 0): 'flowerpot', (6, 0): 'market_stall', (7, 0): 'market_stall', (9, 0): 'windmill',
         (3, 1): 'lantern', (8, 1): 'drum', (0, 3): 'well', (8, 3): 'haystack', (0, 6): 'fence_white', (1, 6): 'fence_white', (2, 6): 'fence_white',
         (3, 3): 'flowerpot', (9, 6): 'lantern', (7, 6): 'butterfly1', (2, 4): 'leaf1', (6, 1): 'note1'},
        {(5, 1): 'npc_musicien', (4, 3): 'hero_down0', (6, 3): 'npc_chevalier', (2, 3): 'npc_prince', (7, 5): 'npc_magicienne',
         (1, 4): 'npc_mamie', (3, 5): 'npc_farfadet', (9, 3): 'npc_lutin', (8, 7): 'npc_princesse'})
    mock(spr, pal, ch, 'scene_forest_animals.png', {'g': 'grass', 'h': 'grass2', 'd': 'grass_dark', 'p': 'path_dirt', 'n': 'snow'}, [
        'ddddgggghg',
        'dgggpppggg',
        'gghgpgggng',
        'ggggpgghnn',
        'ggppphggnn',
        'ggpggggnnn',
        'hgpgggnnnn',
        'ggpggnnnnn'],
        {(0, 0): 'tree', (1, 0): 'pine', (3, 0): 'tree', (8, 1): 'blossom_tree', (2, 3): 'flowers', (7, 2): 'mushroom', (0, 5): 'bush',
         (6, 1): 'butterfly2', (3, 5): 'butterfly1', (9, 1): 'leaf2', (1, 2): 'firefly2', (8, 4): 'snow1', (8, 6): 'snow2', (5, 6): 'roses', (9, 7): 'pine'},
        {(5, 2): 'hero_down0', (3, 2): 'npc_ourson', (6, 4): 'npc_herisson', (0, 3): 'npc_ecureuil', (4, 6): 'npc_papillon',
         (6, 7): 'npc_abeille', (9, 5): 'npc_farfadet', (1, 6): 'npc_lapin'})

def tiling(tiles, spr, pal, ch, fname):
    big = Image.new('RGBA', (3 * 272, ((len(tiles) + 2) // 3) * 300), (60, 50, 80, 255))
    d = ImageDraw.Draw(big)
    for i, n in enumerate(tiles):
        blk = Image.new('RGBA', (64, 64))
        t = render(spr[n], pal, ch, 1)
        for yy in range(4):
            for xx in range(4): blk.alpha_composite(t, (xx * 16, yy * 16))
        blk = blk.resize((256, 256), Image.NEAREST)
        x, y = (i % 3) * 272, (i // 3) * 300
        big.paste(blk, (x + 8, y + 8)); d.text((x + 8, y + 270), n, fill=(255, 255, 255, 255))
    big.save(os.path.join(OUT, fname))


# ---- extension 3 (cirque, recif, dragons, bibliotheque, landmarks, treasures) ----
NEW3_TILES = ['sawdust', 'ring_path', 'seabed', 'reef_path', 'warm_rock', 'ember_path', 'lava1', 'lava2', 'wood_floor', 'rug']
NEW3_OBJS = ['tent_small', 'balloon', 'popcorn', 'ball_big', 'podium', 'seaweed', 'anemone', 'giant_shell', 'sunken_column', 'pearl_clam',
             'rock_reef', 'dragon_egg', 'gem_cluster', 'volcano_rock', 'nest', 'ember_flower', 'bookshelf', 'book_pile', 'candle', 'globe',
             'reading_chair', 'scroll', 'desk']
NEW3_LM = ['lm_big_tree', 'lm_mushroom_house', 'lm_swan_fountain', 'lm_crystal_tower', 'lm_cake_castle', 'lm_fountain_big', 'lm_lighthouse',
           'lm_cloud_palace', 'lm_bandstand', 'lm_carousel', 'lm_reef_arch', 'lm_volcano', 'lm_book_tower']
NEW3_TR = ['tr_' + t for t in (
    'trefle coccinelle_or couronne_fleurs gland_or lanterne_luciole champignon_cristal plume_cygne perle_lac nenuphar_or '
    'flocon_eternel cristal_coeur edelweiss sucette_arcenciel macaron_magique bonbon_etoile rose_eternelle cle_jardin eventail '
    'conque_chantante perle_rose bouteille_message plume_pegase goutte_arcenciel harpe_mini grelot violon_mini chausson_danse '
    'billet_or balle_jongle chapeau_magicien hippocampe_or corail_rose coffre_pirate oeuf_dragon ecaille_or pierre_feu '
    'livre_secret plume_encre loupe').split()]
NEW3_NPC = ['npc_' + t for t in ('acrobate jongleuse otarie elephanteau presentateur dauphin hippocampe meduse poisson baleine dragonne '
                                 'salamandre phenix bibliothecaire livre souris inspectrice jardinier pirate panda').split()]
NEW3_ALL = NEW3_TILES + NEW3_OBJS + NEW3_LM + NEW3_TR + NEW3_NPC
LM_HOME = {'prairie': ('lm_big_tree', 'grass'), 'foret': ('lm_mushroom_house', 'grass_dark'), 'lac': ('lm_swan_fountain', 'grass2'),
           'montagne': ('lm_crystal_tower', 'snow'), 'bonbons': ('lm_cake_castle', 'candy'), 'jardins': ('lm_fountain_big', 'lawn'),
           'plage': ('lm_lighthouse', 'sand'), 'nuages': ('lm_cloud_palace', 'cloud'), 'village': ('lm_bandstand', 'village_grass'),
           'cirque': ('lm_carousel', 'sawdust'), 'recif': ('lm_reef_arch', 'seabed'), 'dragons': ('lm_volcano', 'warm_rock'),
           'bibliotheque': ('lm_book_tower', 'wood_floor')}

def sheet_big(names, spr, pal, ch, fname, grounds=None, cols=5, scale=4):
    cw, chh = 32 * scale + 16, 32 * scale + 30
    rows = (len(names) + cols - 1) // cols
    im = Image.new('RGBA', (cols * cw + 8, rows * chh + 8), (60, 50, 80, 255))
    d = ImageDraw.Draw(im)
    for i, n in enumerate(names):
        x, y = 8 + (i % cols) * cw, 8 + (i // cols) * chh
        sz = 32 * scale
        if grounds:
            base = Image.new('RGBA', (32, 32))
            t = render(spr[grounds[i]], pal, ch, 1)
            for a in (0, 16):
                for b in (0, 16): base.alpha_composite(t, (a, b))
            base = base.resize((sz, sz), Image.NEAREST)
        else:
            base = checker(sz, sz)
        base.alpha_composite(render(spr[n], pal, ch, scale))
        im.paste(base, (x, y))
        d.text((x, y + sz + 4), n, fill=(255, 255, 255, 255))
    im.save(os.path.join(OUT, fname))

def ext3(spr, pal, hc):
    have = lambda L: [n for n in L if n in spr]
    if not have(NEW3_ALL): return
    sheet(have(NEW3_TILES), spr, pal, hc, 'sheet10_ext3_tiles.png', cols=5)
    tiling(have(NEW3_TILES), spr, pal, hc, 'sheet10b_ext3_tiling.png')
    sheet(have(NEW3_OBJS), spr, pal, hc, 'sheet11_ext3_objects.png')
    gmap = {**{n: 'sawdust' for n in NEW3_OBJS[:5]}, **{n: 'seabed' for n in NEW3_OBJS[5:11]}, **{n: 'warm_rock' for n in NEW3_OBJS[11:16]},
            **{n: 'wood_floor' for n in NEW3_OBJS[16:]}}
    objs = have(NEW3_OBJS)
    # objects on their home ground
    cw, chh = 16 * S + 16, 16 * S + 30
    im = Image.new('RGBA', (8 * cw + 8, ((len(objs) + 7) // 8) * chh + 8), (60, 50, 80, 255)); d = ImageDraw.Draw(im)
    for i, n in enumerate(objs):
        x, y = 8 + (i % 8) * cw, 8 + (i // 8) * chh
        b = render(spr[gmap[n]], pal, hc); b.alpha_composite(render(spr[n], pal, hc)); im.paste(b, (x, y))
        d.text((x, y + 16 * S + 4), n, fill=(255, 255, 255, 255))
    im.save(os.path.join(OUT, 'sheet11b_ext3_objects_on_ground.png'))
    sheet_big(have(NEW3_LM), spr, pal, hc, 'sheet12_landmarks.png')
    sheet_big([LM_HOME[k][0] for k in LM_HOME], spr, pal, hc, 'sheet12b_landmarks_on_ground.png', grounds=[LM_HOME[k][1] for k in LM_HOME])
    sheet(have(NEW3_TR), spr, pal, hc, 'sheet13_treasures.png', cols=10)
    # treasures as album cards / reward pop-up (light card background)
    trs = have(NEW3_TR)
    cw = 16 * 5 + 12
    im = Image.new('RGBA', (10 * cw + 8, ((len(trs) + 9) // 10) * cw + 8), (255, 240, 248, 255))
    for i, n in enumerate(trs):
        im.alpha_composite(render(spr[n], pal, hc, 5), (8 + (i % 10) * cw, 8 + (i // 10) * cw))
    im.save(os.path.join(OUT, 'sheet13b_treasures_on_card.png'))
    sheet(have(NEW3_NPC), spr, pal, hc, 'sheet14_ext3_characters.png', cols=10)
    npc_ground = {n: 'sawdust' for n in NEW3_NPC[:5]}
    npc_ground.update({n: 'seabed' for n in NEW3_NPC[5:10]}); npc_ground.update({n: 'warm_rock' for n in NEW3_NPC[10:13]})
    npc_ground.update({n: 'wood_floor' for n in NEW3_NPC[13:16]}); npc_ground.update({n: 'village_grass' for n in NEW3_NPC[16:]})
    npcs = have(NEW3_NPC)
    cw, chh = 16 * S + 16, 16 * S + 30
    im = Image.new('RGBA', (10 * cw + 8, ((len(npcs) + 9) // 10) * chh + 8), (60, 50, 80, 255)); d = ImageDraw.Draw(im)
    for i, n in enumerate(npcs):
        x, y = 8 + (i % 10) * cw, 8 + (i // 10) * chh
        b = render(spr[npc_ground[n]], pal, hc); b.alpha_composite(render(spr[n], pal, hc)); im.paste(b, (x, y))
        d.text((x, y + 16 * S + 4), n, fill=(255, 255, 255, 255))
    im.save(os.path.join(OUT, 'sheet14b_ext3_characters_on_ground.png'))
    sheet(['hero_down0', 'npc_princesse', 'npc_reine', 'npc_fee', 'npc_danseuse', 'npc_marchand', 'npc_boulanger', 'npc_lutin', 'npc_sirene',
           'npc_musicien', 'npc_chevalier', 'npc_prince', 'npc_magicienne', 'npc_mamie', 'npc_farfadet'] + have(NEW3_NPC[:1] + NEW3_NPC[1:2] + ['npc_presentateur', 'npc_bibliothecaire', 'npc_inspectrice', 'npc_jardinier', 'npc_pirate']),
          spr, pal, hc, 'sheet14c_all_humans_lineup.png', cols=11, ground='village_grass')
    # 10x8 mock scenes
    mock(spr, pal, hc, 'scene_cirque.png', {'s': 'sawdust', 'r': 'ring_path', 'g': 'village_grass'}, [
        'ggggrggggg',
        'gsssrsssgg',
        'gsssrssssg',
        'rrrrrrrrrr',
        'gssssrsssg',
        'gssssrsssg',
        'gssssrsssg',
        'ggggsrssgg'],
        {(0, 0): 'tent_small', (8, 0): 'tent_small', (2, 1): 'lm_carousel', (6, 1): 'balloon', (7, 1): 'balloon', (9, 2): 'popcorn',
         (1, 5): 'ball_big', (7, 4): 'podium', (8, 6): 'podium', (3, 6): 'popcorn', (0, 7): 'balloon', (9, 7): 'tent_small'},
        {(5, 4): 'hero_down0', (7, 3): 'npc_otarie', (2, 4): 'npc_acrobate', (4, 6): 'npc_jongleuse', (7, 5): 'npc_presentateur',
         (8, 4): 'npc_elephanteau', (5, 1): 'npc_panda'})
    mock(spr, pal, hc, 'scene_recif.png', {'s': 'seabed', 'p': 'reef_path'}, [
        'sssspsssss',
        'sssspsssss',
        'sssspppppp',
        'sssspsssss',
        'pppppsssss',
        'sssspsssss',
        'sssspsssss',
        'sssspsssss'],
        {(6, 0): 'lm_reef_arch', (0, 0): 'seaweed', (1, 0): 'seaweed', (3, 1): 'anemone', (9, 0): 'rock_reef', (0, 6): 'giant_shell',
         (2, 6): 'sunken_column', (7, 6): 'pearl_clam', (9, 4): 'seaweed', (8, 7): 'anemone', (1, 3): 'rock_reef', (6, 4): 'bubble1', (3, 7): 'bubble2'},
        {(4, 3): 'hero_down0', (2, 2): 'npc_dauphin', (6, 3): 'npc_hippocampe', (8, 5): 'npc_meduse', (2, 5): 'npc_poisson', (6, 6): 'npc_baleine',
         (9, 2): 'npc_pirate', (1, 1): 'npc_sirene'})
    mock(spr, pal, hc, 'scene_dragons.png', {'r': 'warm_rock', 'e': 'ember_path', 'l': 'lava1', 'L': 'lava2'}, [
        'rrrrerrrrr',
        'rrrrerrrll',
        'rrrrerrlll',
        'eeeeeerrll',
        'rrrrrerrrL',
        'rrlllerrrr',
        'rlLLlerrrr',
        'rrlllerrrr'],
        {(0, 0): 'lm_volcano', (6, 0): 'gem_cluster', (7, 1): 'volcano_rock', (3, 1): 'ember_flower', (8, 4): 'nest', (6, 6): 'dragon_egg',
         (9, 6): 'gem_cluster', (0, 4): 'volcano_rock', (3, 4): 'ember_flower', (1, 7): 'ember_flower', (7, 7): 'volcano_rock'},
        {(4, 3): 'hero_down0', (7, 3): 'npc_dragonne', (8, 2): 'npc_dragonnet', (2, 3): 'npc_salamandre', (6, 5): 'npc_phenix', (8, 5): 'npc_jardinier'})
    mock(spr, pal, hc, 'scene_bibliotheque.png', {'w': 'wood_floor', 'r': 'rug'}, [
        'wwwwrwwwww',
        'wwwwrwwwww',
        'wwwwrwwwww',
        'rrrrrrrrrr',
        'wwwwrwwwww',
        'wwwwrwwwww',
        'wwwwrwwwww',
        'wwwwrwwwww'],
        {(0, 0): 'bookshelf', (1, 0): 'bookshelf', (2, 0): 'bookshelf', (6, 0): 'bookshelf', (7, 0): 'bookshelf', (8, 0): 'lm_book_tower',
         (3, 0): 'candle', (5, 0): 'globe', (1, 5): 'desk', (2, 5): 'reading_chair', (0, 5): 'candle', (7, 5): 'book_pile', (8, 6): 'scroll',
         (0, 2): 'book_pile', (9, 4): 'candle', (6, 7): 'reading_chair', (2, 7): 'globe'},
        {(4, 2): 'hero_down0', (3, 4): 'npc_bibliothecaire', (6, 2): 'npc_livre', (1, 2): 'npc_souris', (6, 4): 'npc_inspectrice'})
    # several landmarks in their home kingdoms: 2x2 landmark on a 4x3 patch of its ground each
    keys = list(LM_HOME)
    cols = 5
    rows = (len(keys) + cols - 1) // cols
    W, H = cols * 4, rows * 3
    im = Image.new('RGBA', (W * 16, H * 16), (0, 0, 0, 255))
    for i, k in enumerate(keys):
        lm, gr = LM_HOME[k]
        ox, oy = (i % cols) * 4, (i // cols) * 3
        t = render(spr[gr], pal, hc, 1)
        for yy in range(3):
            for xx in range(4): im.alpha_composite(t, ((ox + xx) * 16, (oy + yy) * 16))
        im.alpha_composite(render(spr[lm], pal, hc, 1), ((ox + 1) * 16, oy * 16 + 8))
        if i == 0: im.alpha_composite(render(spr['hero_down0'], pal, hc, 1), ((ox + 3) * 16, (oy + 1) * 16 + 8))
    im.resize((W * 16 * 3, H * 16 * 3), Image.NEAREST).save(os.path.join(OUT, 'scene_landmarks.png'))

ORDER_TILES = ['grass', 'grass2', 'grass_dark', 'sand', 'snow', 'candy', 'lawn', 'marble', 'path_dirt', 'path_stone',
               'path_ice', 'water1', 'water2', 'bridge', 'carpet']

def main():
    pal, hc = load_palette()
    spr = load_sprites()
    validate(spr, pal)
    names = [n for n in spr if n not in NEW_ALL and n not in NEW3_ALL]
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
    # extension 2 sheets
    have = lambda L: [n for n in L if n in spr]
    sheet(have(NEW_TILES), spr, pal, hc, 'sheet6_new_tiles.png', cols=6)
    sheet(have(NEW_OBJS), spr, pal, hc, 'sheet7_new_objects.png')
    sheet(have(NEW_OBJS), spr, pal, hc, 'sheet7b_new_objects_on_grass.png', ground='village_grass')
    sheet(have(NEW_CRIT), spr, pal, hc, 'sheet8_critters_on_grass.png', cols=6, ground='grass')
    sheet(have(NEW_CRIT), spr, pal, hc, 'sheet8b_critters_on_water_snow.png', cols=6, ground='water1')
    sheet(have(NEW_CRIT), spr, pal, hc, 'sheet8c_critters_on_snow.png', cols=6, ground='snow')
    sheet(have(NEW_NPC), spr, pal, hc, 'sheet9_new_characters.png')
    sheet(have(NEW_NPC), spr, pal, hc, 'sheet9b_new_characters_on_grass.png', ground='grass')
    sheet(['hero_down0', 'npc_princesse', 'npc_reine', 'npc_fee', 'npc_danseuse', 'npc_marchand', 'npc_boulanger', 'npc_lutin']
          + have(['npc_sirene', 'npc_musicien', 'npc_chevalier', 'npc_prince', 'npc_magicienne', 'npc_mamie', 'npc_farfadet']),
          spr, pal, hc, 'sheet9c_all_humans_lineup.png', ground='village_grass')
    tiling(have(NEW_TILES), spr, pal, hc, 'sheet6b_new_tiling.png')
    biome_scenes(spr, pal, hc)
    ext3(spr, pal, hc)
    print('OK', len(spr), 'sprites')

if __name__ == '__main__':
    main()
