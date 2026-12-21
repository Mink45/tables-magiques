#!/usr/bin/env python3
"""Source of all pixel-art sprites. Run: python3 tools/build_sprites.py
Writes src/js/sprites.js (window.SPRITE_DATA = {...};)."""
import json, os, sys, math
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTF = os.path.join(ROOT, 'src/js/sprites.js')
ART = {}

def A(name, s):
    rows = [r.strip() for r in s.strip('\n').split('\n') if r.strip()]
    rows = [r.split()[0] for r in rows]
    ART[name] = rows

def blank(c='.', n=16): return [[c] * n for _ in range(n)]
def stamp(g, x, y, pat, wrap=True):
    n = len(g)
    for j, r in enumerate(pat):
        for i, c in enumerate(r):
            if c == '.': continue
            xx, yy = x + i, y + j
            if wrap: xx %= n; yy %= n
            elif not (0 <= xx < n and 0 <= yy < n): continue
            g[yy][xx] = c
def fin(g): return [''.join(r) for r in g]
def mirror(rows): return [r[::-1] for r in rows]
def shift(rows, dx, dy=0):
    n = len(rows)
    return [''.join(rows[(y - dy) % n][(x - dx) % n] for x in range(n)) for y in range(n)]

# ---------------------------------------------------------------- tiles
def tile(base, stamps):
    g = blank(base)
    for x, y, p in stamps: stamp(g, x, y, p)
    return fin(g)

TUFT = ['l.l', 'VlV']
TUFT2 = ['.l', 'lV']
ART['grass'] = tile('v', [(2, 2, TUFT), (11, 1, TUFT2), (7, 6, TUFT2), (13, 8, TUFT), (4, 11, TUFT2), (9, 13, TUFT), (0, 7, ['l', 'V'])])
DAISY = ['.w.', 'wyw', '.V.']
ART['grass2'] = tile('v', [(2, 3, DAISY), (11, 2, TUFT2), (8, 9, ['.q.', 'qyq', '.V.']), (13, 12, DAISY), (5, 13, TUFT), (13, 6, TUFT2), (1, 9, ['l', 'V'])])
ART['grass_dark'] = tile('V', [(2, 2, ['v.v', 'DvD']), (11, 1, ['.v', 'vD']), (7, 7, ['nN']), (13, 9, ['v.v', 'DvD']), (3, 12, ['.v', 'vD']), (10, 13, ['D']), (6, 4, ['D']), (14, 4, ['Y'])])
ART['sand'] = tile('e', [(2, 2, ['E']), (9, 1, ['EE']), (6, 6, ['w']), (13, 5, ['E']), (3, 9, ['EE']), (11, 10, ['E']), (8, 13, ['W']), (14, 14, ['E']), (1, 14, ['E'])])
ART['snow'] = tile('W', [(2, 3, ['g.g', '.g.']), (10, 2, ['w']), (12, 7, ['gg']), (5, 9, ['w']), (1, 12, ['m']), (9, 12, ['g.g', '.g.']), (14, 13, ['w'])])
ART['candy'] = tile('q', [(2, 2, ['p', '.p']), (9, 1, ['u.', '.u']), (13, 5, ['c', '.c']), (5, 7, ['y.', '.y']), (11, 10, ['p.', '.p']), (2, 12, ['c.', '.c']), (8, 13, ['u.', '.u']), (14, 13, ['w'])])
ART['lawn'] = tile('l', [(x, y, ['v']) for y in (1, 5, 9, 13) for x in ((1, 5, 9, 13) if y % 8 == 1 else (3, 7, 11, 15))])
mar = blank('W')
for i in range(16): mar[15][i] = 'g'; mar[i][15] = 'g'; mar[0][i] = 'w' if i < 15 else 'g'; mar[i][0] = 'w' if i < 15 else 'g'
stamp(mar, 3, 4, ['m', '.m', '..m.', '...mm', '.....m'], wrap=False)
stamp(mar, 9, 10, ['m', '.mm', '...m'], wrap=False)
ART['marble'] = fin(mar)
ART['path_dirt'] = tile('E', [(2, 3, ['ee']), (10, 2, ['n']), (6, 7, ['e']), (13, 8, ['nN']), (4, 12, ['N']), (9, 13, ['ee']), (14, 13, ['e']), (1, 8, ['n'])])
STONE = ['.WWWWW.', 'Wgggggg', 'Wgggggg', 'Wgggggg', 'Wgggggg', 'ggggggg', '.ggggg.']
ART['path_stone'] = tile('G', [(0, 0, STONE), (8, 0, STONE), (4, 8, STONE), (12, 8, STONE)])
ART['path_ice'] = tile('c', [(2, 2, ['w..', '.w.', '..w']), (10, 6, ['w.', '.w']), (5, 10, ['ww.', '..w']), (12, 12, ['m']), (8, 1, ['m']), (1, 13, ['w']), (13, 2, ['w'])])
W = ['.cc.', 'c..c']
ART['water1'] = tile('b', [(1, 2, W), (9, 5, W), (4, 10, W), (12, 13, W), (14, 1, ['B']), (6, 7, ['B']), (1, 15, ['B']), (10, 10, ['B'])])
ART['water2'] = shift(ART['water1'], 2, 1)
br = []
for y in range(16):
    k = y % 4
    plank = {0: 'E' * 12, 1: 'n' * 12, 2: 'n' * 12, 3: 'N' * 12}[k]
    plank = list(plank)
    if k in (1, 2): plank[2 + (y // 4) * 3 % 9] = 'N' if k == 1 else 'n'
    if k == 0: plank[(y // 4) * 5 % 11 + 1] = 'e'
    br.append('kN' + ''.join(plank) + 'Nk')
ART['bridge'] = br
diamond = {0: '....p.....', 1: '...pqp....', 2: '....p.....'}
ART['carpet'] = ['RYy' + diamond.get((y + 2) % 8, '..........').replace('.', 'r') + 'yYR' for y in range(16)]

# ---------------------------------------------------------------- objects
A('tree', '''
................
.....kkkkkk.....
...kkllllvvkk...
..kllllllvvvVk..
.klllvvvvvvlVVk.
.kllvvvvvvlvvVk.
kllvvVvvvvvvvVVk
klvvvvvvvVvvVVVk
kvvvvvlvvvvvVVVk
kvvvVvvvvvVVVVDk
.kVvvvvvvVVVVDk.
.kDVVVVVVVVVDDk.
..kkDDkknNkkkk..
......knnNk.....
......knnNk.....
.....kkkkkkk....
''')
A('pine', '''
.......kk.......
......kvVk......
.....kvvVDk.....
....kvVVVDDk....
.....kVVVDk.....
....kvVVVVDk....
...kvvVVVVDDk...
..kvvVVVVVVDDk..
...kkVVVVVDkk...
...kvVVVVVVDk...
..kvvVVVVVVDDk..
.kvvVVVVVVVVDDk.
.kDDDDDDDDDDDDk.
..kkkkknNkkkkk..
......knNk......
.....kkkkkk.....
''')
A('blossom_tree', '''
................
.....kkkkkk.....
...kkqqqqppkk...
..kqqwqqpppPk...
.kqqqppppwpPPk..
.kqwppppppppPk..
kqqppPpppwppPPk.
kqpppppppPppPPPk
kppwpppqpppPPPPk
kppPpppppwpPPPRk
.kPppppppPPPPRk.
.kRPPPPPPPPPRRk.
..kkRRkknNkkkk..
......knnNk.....
......knnNk.....
.....kkkkkkk....
''')
A('bush', '''
................
................
................
................
................
................
......kkkk......
....kkllvvkk....
...kllvvvvvVk...
..kllvvlvvvvVk..
.kllvvvvvvlvVVk.
.klvvvvvvvvvVVk.
.kvvvlvvvvvVVVk.
.kVvvvvvvvVVVDk.
..kVVVVVVVVDDk..
...kkkkkkkkkk...
''')
A('flowers', '''
................
................
................
................
................
................
................
......kk........
.....kppk..kk...
....kpyypkkyyk..
....kpyypkyooyk.
..k..kppk.kyyk..
.kqk..kVk..kk...
kqyqk..V...Vl...
.kqk..lVl.lV....
..VVlVVVVVVVl...
''')
A('roses', '''
................
................
................
................
................
................
......kkk.......
.....krrRk......
..kkkkRrrkkkk...
.krrRkkRkkrrRk..
.krRrkvlvkRrRk..
..kRkvvvvVkRk...
.kvlvvVvvlvvVk..
.kvvVvvvvvvVVk..
..kVVVVVVVVVk...
...kkkkkkkkk....
''')
A('mushroom', '''
................
................
................
................
................
................
.....kkkkkk.....
...kkrrwwrrkk...
..krrrrwwrrrRk..
.krwwrrrrrrwwRk.
.krwwrrrrrrwRRk.
.kRrrrrrrrrRRRk.
..kkkkkkkkkkkk..
....kWkWWkgk....
....kWpWWpgk....
.....kkkkkk.....
''')
A('rock', '''
................
................
................
................
................
................
................
................
................
.....kkkkk......
...kkgWWggkk....
..kgWWgggggGk...
.kgWggggggGGGk..
.kggggggGGGGGk..
.kGgggGGGGGGKk..
..kkkkkkkkkkk...
''')
A('crystal', '''
................
................
.......kk.......
......kmuk......
......kmuUk.....
.....kwmuUk.....
.....kmmuUk.....
.k...kmmuUk..k..
kck..kmmuUk.kck.
kcbk.kmuuUk.kcbk
kwcbkkmuuUkkwcbk
kccbkkmuuUkkccbk
.kcbkkmuuUkkcbk.
.kcBkkmuUUkkcBk.
..kkGGGGGGGGkk..
...kkkkkkkkkk...
''')
A('candy_cane', '''
................
........kkkkk...
.......kwrrwrk..
......kwrkkkrwk.
......krwk.kwrk.
......kwrk..kk..
......krwk......
......kwrk......
......krwk......
......kwrk......
......krwk......
......kwrk......
......krwk......
......kwrk......
......krRk......
.......kk.......
''')
A('cupcake', '''
................
................
................
................
.......kk.......
......kwrk......
....kkkrRkkk....
...kqqqkkqqqk...
..kqwqqcqqyqqk..
..kqqyqqqpqqpk..
.kqqqqqqqqqqppk.
.kkpqqppqqpppkk.
..kuUmuUmuUmuk..
..kuUmuUmuUmUk..
...kUmuUmuUUk...
....kkkkkkkk....
''')
A('hedge', '''
................
.kkkkkkkkkkkkkk.
kllllllllvllllvk
klvvlvvvvvvlvvvk
klvvvvvlvvvvvvVk
kvvlvvvvvvvlvvVk
kvvvvvlvvvvvvVVk
kvvvvvvvvvvvvVVk
kVvVvVVvVvVVvVVk
kVVVVDVVVVVDVVDk
kVDVVVVVDVVVVDDk
kVVVVVDVVVVDVVDk
kDVVDVVVVDVVVDDk
kVVVVVVDVVVVDDDk
kDDVDDDDDDDDDDDk
.kkkkkkkkkkkkkk.
''')
A('fence', '''
................
................
................
..kk........kk..
.kenk......kenk.
.kenk......kenk.
kkkkkkkkkkkkkkkk
eeeeEeeeeeeEeeee
nnnnnnnNnnnnnnnn
kkkkkkkkkkkkkkkk
.kenk......kenk.
kkkkkkkkkkkkkkkk
eeeeeeeEeeeeeeEe
nnnNnnnnnnnnnNnn
kkkkkkkkkkkkkkkk
.kNNk......kNNk.
''')
A('reeds', '''
................
................
....k...........
...knk.....k....
...knk....knk...
...kNk..k.knk...
...kNk.knkkNk...
....v..knk.v....
..l.v..kNk.v.l..
..l.v...v..v.l..
..lvv.l.v..vvl..
.l.v..l.v.lv.lv.
.lvv..lvv.lv.lv.
.lv..lvvvlv..vV.
lVv.lvVvVvVvvVV.
VVVvVVVVVVVVVVVV
''')
A('lilypad', '''
................
................
................
................
................
................
...........kk...
..........kppk..
....kkkk.kpqqpk.
..kklllvkkpyypk.
.klllvvvkkkppkk.
klllvvvvvvvvkVVk
klvvvvvvvvvvVVVk
.kVvvvvvvvvVVVk.
..kkVVVVVVVVkk..
....kkkkkkkk....
''')
A('pillar', '''
..kkkkkkkkkkkk..
.kWwwwwwwwwwWgk.
.kggggggggggGGk.
..kkkkkkkkkkkk..
...kwWWgWWgGk...
...kwWWgWWgGk...
...kwWWgWWgGk...
...kwWWgWWgGk...
...kwWWgWWgGk...
...kwWWgWWgGk...
...kwWWgWWgGk...
...kwWWgWWgGk...
..kkkkkkkkkkkk..
.kWwwwwwwwwwWgk.
.kggggggggggGGk.
.kkkkkkkkkkkkkk.
''')
A('fountain', '''
................
.......kk.......
......kcwk......
....cckwckcc....
...c..kcbk..c...
..c...kWgk...c..
..b...kWgk...b..
..b..kWWggk..b..
.kkkkkkkkkkkkkk.
kWwwwwwwwwwwwwgk
kgccwcccccccbbgk
kgbccccwcccbbBGk
kWWWWWWWWWWWWggk
kWgggggggggggGGk
kggggggggggGGGGk
.kkkkkkkkkkkkkk.
''')
A('sign', '''
................
................
................
................
.kkkkkkkkkkkkkk.
keeeeeeeeeeeeeEk
keNNeNNNeNNNeEnk
keeeeeeeeeeeeEnk
keNNNeNNeNNeeEnk
kEEEEEEEEEEEEnnk
.kkkkkknNkkkkkk.
......knNk......
......knNk......
......knNk......
.....kknNkk.....
.....kkkkkk.....
''')
A('chest_closed', '''
................
................
................
................
................
..kkkkkkkkkkkk..
.kYEEEEEEEEEEYk.
.kYeeeeeeeeeEYk.
.kYnnnnnnnnnnYk.
.kkkkkkyykkkkkk.
.kYnnnnyYnnnnYk.
.kYnnnnkknnnnYk.
.kYnnnnnnnnnNYk.
.kYNnnnnnnnNNYk.
.kYYYYYYYYYYYYk.
..kkkkkkkkkkkk..
''')
A('chest_open', '''
................
................
..kkkkkkkkkkkk..
.kYnnnnnnnnnnYk.
.kYNNNNNNNNNNYk.
.kkkkkkkkkkkkkk.
.kKyYwyKKyYKyKk.
.kyYyyYyyyYyYYk.
.kkkkkkkkkkkkkk.
.kYnnnnyYnnnnYk.
.kYnnnnkknnnnYk.
.kYnnnnnnnnnNYk.
.kYNnnnnnnnNNYk.
.kYNNnnnnnNNNYk.
.kYYYYYYYYYYYYk.
..kkkkkkkkkkkk..
''')
A('portal', '''
....kkkkkkkk....
..kkWWWccWWgkk..
.kWWWkkkkkkgGGk.
.kWWkmmmmmmkGGk.
kWWkmmuuuummkGGk
kWkmuuuqquuumkGk
kWkmuupwwpuumkGk
kWkmupwqqwpumkGk
kgkmupwqqwpumkGk
kWkmuupwwpuumkGk
kWkmuuuppuuumkGk
kWkmmuuuuuummkGk
kgkmwmuuuumwmkGk
kWkmmmmmmmmmmkGk
kWkqmqmqmqmqmkGk
kkkkkkkkkkkkkkkk
''')
A('star', '''
................
.......kk.......
......kyyk......
......kwyk......
.....kwyyYk.....
.kkkkkwyyyYkkkk.
.kyyywyyyyyyyYk.
..kyyyyyyyyyYk..
...kyykyykyYk...
....kpyyyypk....
....kyyyyyYk....
...kyyyYyyyYk...
...kyyYkkyyYk...
..kyyYk..kyyYk..
..kYYk....kYYk..
..kkk......kkk..
''')
A('gem', '''
................
................
................
....kkkkkkkk....
...kwccwccbbk...
..kwcccwcbbbBk..
.kwwccccccbbbBk.
..kccccccbbbBk..
...kcccccbbBk...
....kccccbBk....
.....kccbBk.....
......kcBk......
.......kk.......
................
................
................
''')
A('heart', '''
................
................
................
..kkkk....kkkk..
.kpwrrk..krrrRk.
kpwrrrrkkrrrrRRk
kprrrrrrrrrrrRRk
krrrrrrrrrrrRRRk
.krrrrrrrrrRRRk.
..krrrrrrrRRRk..
...krrrrrRRRk...
....krrrRRRk....
.....krRRRk.....
......krRk......
.......kk.......
................
''')
def sparkle(L, diag):
    g = blank()
    cx, cy = 7, 8
    for d in range(1, L + 1):
        c = 'y' if d < L else 'Y'
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            g[cy + dy * d][cx + dx * d] = c
    g[cy][cx] = 'w'
    for dx, dy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        if diag: g[cy + dy * diag][cx + dx * diag] = 'w'
    if L >= 4:
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            g[cy + dy][cx + dx] = 'w'
    return fin(g)
ART['sparkle1'] = sparkle(2, 0)
ART['sparkle2'] = sparkle(5, 3)
# lollipop: procedural swirl
import math
def lollipop():
    g = blank()
    cx, cy, R = 7.5, 6.0, 5.6
    inside = lambda x, y: (x - cx) ** 2 + (y - cy) ** 2 <= R * R
    for y in range(16):
        for x in range(16):
            if inside(x, y):
                dx, dy = x - cx, y - cy
                r = math.hypot(dx, dy); a = math.atan2(dy, dx)
                t = (r / 1.6 + a / (2 * math.pi) * 2) % 2
                c = 'p' if t < 1 else 'w'
                if dx + dy > 3.5: c = {'p': 'P', 'w': 'q'}[c]
                g[y][x] = c
    for y in range(16):
        for x in range(16):
            if g[y][x] == '.' and any(0 <= x + a < 16 and 0 <= y + b < 16 and g[y + b][x + a] not in '.k' for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                g[y][x] = 'k'
    for y in range(12, 16):
        g[y][6] = 'k'; g[y][7] = 'W'; g[y][8] = 'g'; g[y][9] = 'k'
    g[15][7] = 'k'; g[15][8] = 'k'
    return fin(g)
ART['lollipop'] = lollipop()

# ---------------------------------------------------------------- hero (channel digits)
HEAD_DOWN = '''
................
.....kkkkkk.....
....k1w1111k....
...k1w111112k...
..k1111111112k..
..k1123333211k..
..k13kw33kw31k..
..k13kk33kk31k..
..k2p334433p2k..
..k22k4444k22k..
'''
A('hero_down0', HEAD_DOWN + '''
...kk557756kk...
..k5k555556k6k..
..k3k555566k4k..
...k77777777k...
....k44kk44k....
....kUUkkUUk....
''')
A('hero_down1', HEAD_DOWN + '''
...kk557756kk...
..k3k555556k6k..
...kk555566k4k..
...k77777777k...
....kUUkk44k....
.....kk.kUUk....
''')
HEAD_UP = '''
................
.....kkkkkk.....
....k1w1111k....
...k1w111112k...
..k1111111112k..
..k1111111122k..
..k1121111222k..
..k1121112122k..
..k2121121222k..
..k2221212222k..
'''
A('hero_up0', HEAD_UP + '''
...kk555556kk...
..k5k555556k6k..
..k3k555566k4k..
...k77777777k...
....k44kk44k....
....kUUkkUUk....
''')
A('hero_up1', HEAD_UP + '''
...kk555556kk...
..k5k555556k3k..
..k3k555566kkk..
...k77777777k...
....k44kkUUk....
....kUUk.kk.....
''')
HEAD_SIDE = '''
................
.....kkkkkk.....
....k1w11111k...
...k1w1111111k..
..k11111111111k.
..k1111123333k..
..k2111233kw3k..
..k2111433kk33k.
..k2212333p4k...
..k22222k444k...
'''
A('hero_side0', HEAD_SIDE + '''
...kk555557k....
....k556555k....
....k563556k....
....k777777k....
.....k4444k.....
.....kUUUUUk....
''')
A('hero_side1', HEAD_SIDE + '''
...kk555557k....
....k555565k....
....k555536k....
....k777777k....
....k44kk44k....
...kUUk..kUUk...
''')


# ---------------------------------------------------------------- NPCs
def person(m, head=None, body=None, over=None, under=None):
    """Build an NPC from the hero head template. m maps channel digits -> palette chars."""
    rows = (head or HEAD_DOWN).strip('\n').split('\n') + body.strip('\n').split('\n')
    rows = [r.strip() for r in rows if r.strip()]
    rows = [''.join(m.get(c, c) for c in r) for r in rows]
    g = [list(r) for r in rows]
    if over:
        for y, r in enumerate([x.strip() for x in over.strip('\n').split('\n')]):
            for x, c in enumerate(r):
                if c != '.': g[y][x] = m.get(c, c)
    if under:  # only paints transparent cells
        for y, r in enumerate([x.strip() for x in under.strip('\n').split('\n')]):
            for x, c in enumerate(r):
                if c != '.' and g[y][x] == '.': g[y][x] = c
    return fin(g)

SK = {'3': 's', '4': 'S'}
ART['npc_princesse'] = person(dict(SK, **{'1': 'y', '2': 'Y', '5': 'p', '6': 'P', '7': 'q'}), body="""
..k2k557755k2k..
..k22k5556k22k..
..kk55757556kk..
.k555575755566k.
k55555555556666k
.kkkkkkkkkkkkkk.
""", over="""
.......kk.......
......kppk......
....kWWWWWWk....
""")
ART['npc_reine'] = person(dict(SK, **{'1': 'n', '2': 'N', '5': 'r', '6': 'R', '7': 'y'}), body="""
..kWWk5775kWWk..
..kuuk5555kUUk..
..kuuk3556kUUk..
.kuuuk5556kUUUk.
.kuuUk5566kUUUk.
.kkkkkkkkkkkkkk.
""", over="""
....k..kk..k....
...kykkyykkyk...
...kyyyrryyyk...
...kYYYYYYYYk...
""")
ART['npc_fee'] = person(dict(SK, **{'1': 'p', '2': 'P', '5': 'c', '6': 'b', '7': 'y'}), body="""
...kk557755kk...
..k3k555556k6k..
..kkk575756k4k..
...kcbcbcbcbk...
....k44kk44k....
....kbbkkbbk....
""", under="""
................
................
................
................
................
................
k..............k
kmk..........kmk
kwmk........kmwk
kmmk........kmmk
kmmmk......kmmmk
kwmk........kmwk
kmk..........kmk
.k............k.
""")
ART['npc_danseuse'] = person(dict(SK, **{'1': 'n', '2': 'N', '5': 'p', '6': 'P', '7': 'w'}), body="""
.k33kk5775kk33k.
..kk.k5556k.kk..
.kwqqwqqwqqwqqk.
..kqgqqgqqgqgk..
.....k3kk3k.....
.....kpkkpk.....
""", over="""
......kkkk......
.....knnnNk.....
...........kpk..
""")
ART['npc_marchand'] = person(dict(SK, **{'1': 'N', '2': 'K', '5': 'v', '6': 'V', '7': 'y'}), body="""
...kk557756kk...
..k5k555556kkkk.
..k3k555566kEeEk
...kNNNyNNNkeeEk
....kNNkkNNkEEEk
....kKKkkKKkkkk.
""", over="""
.....kkkkkk.....
....knnnnnNk....
...knnnnnnnNk...
..kRrrrrrrrRRk..
kkNnnnnnnnnnNNkk
.kkkkkkkkkkkkkk.
................
................
......NNNN......
""")
ART['npc_boulanger'] = person(dict(SK, **{'1': 'n', '2': 'N', '5': 'W', '6': 'g', '7': 'y'}), body="""
...kk5ww5w5kk...
.kEk55wwww6k6k..
kEek3kwwwwk4k...
.kEk.kwwwwk.....
....kNNkkNNk....
....kKKkkKKk....
""", over="""
....kkkkkkkk....
...kwwwwwwwgk...
...kwwwwwwggk...
....kWWWWWgk....
....kkkkkkkk....
................
................
................
..k2p3NNNN3p2k..
""")
ART['npc_lutin'] = person(dict(SK, **{'1': 'W', '2': 'g', '5': 'v', '6': 'V', '7': 'Y'}), body="""
..kk5kwwwwk5kk..
..k5kkwwwwk56k..
..k3k5kwwk56k4k.
...k77777777k...
....kNNkkNNk....
....kNNkkNNk....
""", over="""
.......kk.......
......krRk......
.....krrrRk.....
....krrrrrRk....
..kkrrrrrrrRkk..
.kkkkkkkkkkkkkk.
................
................
..k2p3wwww3p2k..
..k2kwwwwwwk2k..
""")
A('npc_troll', """
......kkkk......
.....koooOk.....
...kkkkoOkkkk...
..kllllllllvVk..
.kllllllllllvVk.
.kllwkllllwkvVk.
.kllkkllllkkvVk.
.klpllvvvvlpvVk.
.kllllVVVVllvVk.
.kvllkkkkkklVVk.
..kvvvvvvvvVVk..
kvvknnnnnnNNkVVk
kvvknnynnnNNkVVk
klvkNNNNNNNNklVk
.kk.kvvkkvVk.kk.
....kVVkkVDk....
""")
A('npc_hibou', """
................
..kk........kk..
..kNk......kNk..
..knNkkkkkkNnk..
.knnnnnnnnnnnnk.
.knkkkknnkkkknk.
.knkwwknnkwwknk.
.knkwkkookwkknk.
.knnkkkOOkkkknk.
.knneeeeeeeennk.
.kneeEeeEeeEenk.
.kNneeEeeEeenNk.
.kNnneeeeeennNk.
..kNNnnnnnnNNk..
...kkkkkkkkkk...
....kook.kook...
""")
A('npc_renard', """
................
................
...k........k...
..kNk......kNk..
..koNkkkkkkNOk..
.kooooooooooOOk.
.kookwooookwoOk.
.kWokkooookkoWk.
..kWWWWkkWWWWk..
...kkWWWWWWkk...
...kooWWWWOOk...
..koooWWWWOOk.kk
..koooWWWWOOkkWk
..kooooooOOOkoWk
..kNNooooONNkOOk
...kkkkkkkkkkkk.
""")
A('npc_lapin', """
....kk....kk....
...kWqk..kWqk...
...kWqk..kWqk...
...kWqk..kWqk...
...kWqk..kWqk...
..kkWWWkkWWWgk..
.kWWWWWWWWWWWgk.
.kWWkwWWWWkwWgk.
.kWWkkWWWWkkWgk.
.kWqWWWppWWWqgk.
..kWWWWkkWWWgk..
..kkWWWWWWWWkk..
.kWWWkWWWWkWWgk.
.kWWWWqWWqWWggk.
.kgWWkWWWWkWggk.
..kkkkkkkkkkkk..
""")
A('npc_chaton', """
................
..k..........k..
..kk........kk..
..kpk......kpk..
..kgpkkkkkkpGk..
.kgggGgGgGgggGk.
.kggkwggggkwgGk.
.kggkkggggkkgGk.
kkgqgggppgggqGkk
.kgggggkkggggGk.
..kkgggggggGkk..
..krrrryyrrrRk..
..kgggggggggGk.k
.kggWgggggWgGkGk
.kgWWgggggWWGkGk
..kkkkkkkkkkkkk.
""")
A('npc_dragonnet', """
................
...k........k...
...kyk....kyk...
...kYkkkkkkYk...
..kuuuuuuuuuUk..
.kuuuuuuuuuuUUk.
.kuukwuuuukwuUk.
.kuukkuuuukkuUk.
.kupuuuuuuupuUk.
..kuumkmmkmuUk..
...kkuuuuuUkk...
kpkkuyyyyyyukkpk
kppkuyeyyeyuUkpk
.kkkuyyyyyyUUkk.
...kuuyyyyuUUkUk
...kUUkkkkUUkkk.
""")
A('npc_grenouille', """
......k..k......
.....kykkyk.....
.....kyyyyk.....
..kkkkYrrYkkkk..
.kwwwkllllkwwwk.
.kwkwkllllkwkwk.
.klkkkllllkkkvk.
klllllllllllvvVk
klpkllllllkpvvVk
kvllkkkkkkvvvVVk
.kvvvvvvvvvvVVk.
.kvleeeeeeevVk..
kvkveeeeeeevkVk.
klkvveeeeevvkVk.
kllkkvvvvvvkklVk
.kkkk.kkkk.kkkk.
""")
A('npc_cygne', """
................
........kkkk....
.......kWWWWk...
.......kWWkWkk..
.......kWWWWkook
.......kgWWWkkk.
........kgWk....
.......kWWgk....
......kWWgk.....
.kk...kWWgk.....
.kWk..kWWWkk....
.kWWkkWWWWWWkk..
.kWWWWWgWWgWWgk.
.kgWWWWWgWWWggk.
..kggWWWWWggGk..
...kkkkkkkkkk...
""")
A('npc_licorne', """
............k...
........k..kyk..
.....kk.kqkYk...
....kppkkWWWWk..
...kpuukWWWkwWk.
...kucckWWWkkWWk
...kcykWWWWWpWWk
...kylkWWWWWWWgk
....kokWWWkkkkk.
.kk.kWWWWWWWWk..
kppkWWWWWWWWWWk.
kuckWWWWWWWWWgk.
.kykgWWWWWWWggk.
..kkkWgkkkkWgk..
....kWgk..kWgk..
....kYYk..kYYk..
""")


# ---------------------------------------------------------------- hero accessories
def pad(s):
    rows = [r.strip() for r in s.strip('\n').split('\n') if r.strip()]
    return rows + ['.' * 16] * (16 - len(rows))
def hshift(rows, dx):
    return [(('.' * dx) + r[:16 - dx]) if dx >= 0 else (r[-dx:] + '.' * (-dx)) for r in rows]

CROWN = pad("""
....k..kk..k....
...kykkyykkyk...
...kwyyrryyyk...
...kYYYYYYYYk...
""")
ART['acc_couronne_down'] = CROWN
ART['acc_couronne_up'] = pad("""
....k..kk..k....
...kykkyykkyk...
...kwyyyyyyyk...
...kYYYYYYYYk...
""")
ART['acc_couronne_side'] = pad("""
....k..kk..k....
...kykkyykkyk...
...kwyyyyyryk...
...kYYYYYYYYk...
""")
ART['acc_diademe_down'] = pad("""
................
.......kk.......
......kqpk......
...kkkkpPkkkk...
..kWWwWkkWwWWk..
""")
ART['acc_diademe_up'] = pad("""
................
................
................
...kkkkkkkkkk...
..kWWgWWWWgWWk..
""")
ART['acc_diademe_side'] = pad("""
................
.........kk.....
........kqpk....
...kkkkkkpPkk...
..kWWgWWWkkWWk..
""")
BOW = ["kk.....kk", "kqk...kPk", "kqpkkkpPk", "kqpkqkpPk", "kppkkkPPk", "kpk...kPk", "kk.....kk"]
def place(pat, x, y):
    g = blank(); stamp(g, x, y, pat, wrap=False); return fin(g)
ART['acc_noeud_down'] = place(BOW, 7, 0)
ART['acc_noeud_up'] = place(BOW, 0, 0)
ART['acc_noeud_side'] = place(BOW, 1, 0)
FLOWER = [".kk.kk.", "kqpkpPk", ".kpypk.", "kppkPPk", ".kk.kk."]
ART['acc_fleur_down'] = place(FLOWER, 0, 2)
ART['acc_fleur_up'] = place(FLOWER, 9, 2)
ART['acc_fleur_side'] = place(FLOWER, 1, 3)
ART['acc_oreilles_down'] = pad("""
..k.........k...
..kk.......kk...
..kpk.....kpk...
..kupk...kpuk...
""")
ART['acc_oreilles_up'] = pad("""
..k.........k...
..kk.......kk...
..kuk.....kuk...
..kuUk...kUuk...
""")
ART['acc_oreilles_side'] = pad("""
...k......k.....
...kk.....kk....
...kpk....kpk...
...kupk...kupk..
""")
HAT = pad("""
.......kk.......
......kuUk......
.....kuyuUk.....
....kuuuuUUk....
.kUUUUUUUUUUUUk.
..kkkkkkkkkkkk..
""")
ART['acc_chapeau_down'] = HAT
ART['acc_chapeau_up'] = pad("""
.......kk.......
......kuUk......
.....kuuuUk.....
....kuuuuUUk....
.kUUUUUUUUUUUUk.
..kkkkkkkkkkkk..
""")
ART['acc_chapeau_side'] = pad("""
.....kk.........
.....kUk........
.....kuUkk......
....kuuyuUk.....
.kUUUUUUUUUUUUk.
..kkkkkkkkkkkk..
""")
ART['acc_corne_down'] = pad("""
........k.......
.......kyk......
.......kwYk.....
......kyYyk.....
..kqppkYyYkpPk..
""")
ART['acc_corne_up'] = pad("""
.......k........
......kyk.......
.....kYyk.......
.....kyYyk......
..kppppppppPPk..
""")
ART['acc_corne_side'] = pad("""
..........k.....
.........kyk....
.........kwYk...
........kyYyk...
..kqppppkYyYkk..
""")

# ---------------------------------------------------------------- UI icons
def outline(g, col='k', diag=False):
    n = len(g); add = []
    nb = ((1, 0), (-1, 0), (0, 1), (0, -1)) + (((1, 1), (-1, 1), (1, -1), (-1, -1)) if diag else ())
    for y in range(n):
        for x in range(n):
            if g[y][x] == '.' and any(0 <= x + a < n and 0 <= y + b < n and g[y + b][x + a] not in '.' + col for a, b in nb):
                add.append((x, y))
    for x, y in add: g[y][x] = col
    return g

st = [list(r) for r in ART['star']]
st[8] = list('...kyyyyyyyYk...'); st[9] = list('....kyyyyyyk....')
ART['ic_star'] = fin(st)
ART['ic_gem'] = shift(ART['gem'], 0, 2)
ART['ic_heart'] = shift(ART['heart'], 0, -1)
A('ic_crown', """
................
................
..k....kk....k..
.kyk..kyyk..kyk.
.kwyk.kyyk.kyyk.
.kwyykyyyykyyyk.
.kyyyyyyyyyyyYk.
.kyyryyccyyryYk.
.kyyyyyyyyyyyYk.
.kYYYYYYYYYYYYk.
.kkkkkkkkkkkkkk.
................
................
................
................
................
""")
ART['ic_crown'] = shift(ART['ic_crown'], 0, 2)
def clock():
    g = blank(); c = 7.5
    for y in range(16):
        for x in range(16):
            d = math.hypot(x - c, y - c)
            if d <= 6.6: g[y][x] = 'w' if d <= 4.9 else ('u' if (x + y) < 16 else 'U')
            if 4.9 < d <= 6.6 and x + y < 10: g[y][x] = 'm'
    for x, y in ((7, 3), (8, 3), (7, 12), (8, 12), (3, 7), (3, 8), (12, 7), (12, 8)): g[y][x] = 'G'
    for y in range(4, 9): g[y][7] = 'k'
    for x in range(8, 11): g[8][x] = 'k'
    g[7][7] = 'k'; g[8][7] = 'r'; g[8][8] = 'k'
    for y in range(9, 12):
        for x in range(9, 12):
            if g[y][x] == 'w' and math.hypot(x - c, y - c) > 3.9: g[y][x] = 'g'
    return fin(outline(g))
ART['ic_clock'] = clock()
A('ic_book', """
................
..kkkkkkkkkkkk..
..kBcbbbbbbbbk..
..kBcbbbbbbbbk..
..kBbbbbybbbbk..
..kBbbbyyybbbk..
..kBbyyyyyyybk..
..kBbbyyyyybbk..
..kBbbykbkybbk..
..kBbbbbbbbbbk..
..kBbbbbbbbbbk..
..kBbbbbbbbbBk..
..kKWWWWWWWWWk..
..kKgggggggggk..
..kkkkkkkkkkkk..
................
""")
A('ic_music', """
................
................
.....kkkkkkkkkk.
.....kqpppppppk.
.....kpkkkkkkpk.
.....kpk....kpk.
.....kpk....kpk.
.....kpk....kpk.
.....kpk....kpk.
..kkkkpk.kkkkpk.
.kqppppkkqppppk.
.kpppppkkpppppk.
.kppppPkkppppPk.
..kkkkk..kkkkk..
................
................
""")
mu = [list(r) for r in ART['ic_music']]
for i in range(1, 15):
    for w in (0, 1):
        x, y = i + w, i
        if 0 <= x < 16: mu[y][x] = 'r'
g = outline([[c if c == 'r' else '.' for c in r] for r in mu])
for y in range(16):
    for x in range(16):
        if g[y][x] != '.': mu[y][x] = g[y][x]
ART['ic_mute'] = fin(mu)
A('ic_home', """
................
.......kk.......
......kqpk......
.....kqpppk.....
....kqpppppk....
...kqpppppppk...
..kqpppppppPPk..
.kPPPPPPPPPPPPk.
..kWWWWWWWWWgk..
..kWccWkkWccgk..
..kWccknnkccgk..
..kWWWknnkWWgk..
..kWWWknykWWgk..
..kgggknnkgggk..
..kkkkkkkkkkkk..
................
""")
def mapicon():
    g = blank()
    for y in range(2, 14):
        for x in range(1, 15):
            off = 1 if (x // 5) % 2 == 1 else 0
            if 2 + off <= y <= 13 - (1 - off):
                g[y][x] = 'e' if (x // 5) % 2 == 0 else 'E'
    for x, y in ((2, 4), (3, 4), (2, 5), (3, 5), (4, 5), (3, 6), (11, 10), (12, 10), (12, 11), (11, 11), (7, 11)):
        if g[y][x] != '.': g[y][x] = 'v' if g[y][x] == 'e' else 'V'
    for x, y in ((3, 9), (5, 9), (6, 7), (8, 7), (9, 6)): g[y][x] = 'r'
    for d in range(-1, 2): g[5 + d][11 + d] = 'r'; g[5 + d][11 - d] = 'r'
    g[5][11] = 'R'
    return fin(outline(g))
ART['ic_map'] = mapicon()
A('ic_lock', """
................
.....kkkkkk.....
....kgWWWWgk....
...kgkkkkkkGk...
...kgk....kGk...
...kgk....kGk...
.kkkkkkkkkkkkkk.
.kwyyyyyyyyyyYk.
.kyyyyykkyyyyYk.
.kyyyyykkyyyyYk.
.kyyyyykkyyyyYk.
.kyyyyyyyyyyyYk.
.kYYYYYYYYYYYYk.
.kkkkkkkkkkkkkk.
................
................
""")
A('ic_check', """
................
................
............kk..
...........kllk.
..........kllVk.
.........kllVk..
.kk.....kllVk...
kllk...kllVk....
kVllk.kllVk.....
.kVllkllVk......
..kVlllVk.......
...kVlVk........
....kVk.........
.....k..........
................
................
""")
def cross():
    g = blank()
    for y in range(2, 14):
        for x in range(2, 14):
            if abs(x - y) <= 1 or abs(x + y - 15) <= 1:
                g[y][x] = 'R' if (x + y > 17 and abs(x + y - 15) > 1) or (abs(x - y) <= 1 and x + y > 17) else 'r'
    return fin(outline(g))
ART['ic_cross'] = cross()
A('ic_trophy', """
................
...kkkkkkkkkk...
.kkkwyyyyyyYkkk.
kYkkwyyyyyyYkkYk
kYkkyyyyyyyYkkYk
.kYkyyyyyyyYkYk.
..kkyyyyyyyYkk..
...kYyyyyyYYk...
....kYyyyYYk....
.....kkYYkk.....
......kyYk......
......kyYk......
....kkyyyYkk....
...kyyyyyyYYk...
...kYYYYYYYYk...
...kkkkkkkkkk...
""")
A('ic_shop', """
................
......kkkk......
.....kUUUUk.....
....kUk..kUk....
..kkkUkkkkUkkk..
..kqpkppppkpPk..
..kqppppppppPk..
..kqpkwkkwkpPk..
..kqpkwwwwkpPk..
..kqppkwwkppPk..
..kqpppkkpppPk..
..kqppppppppPk..
..kpppppppppPk..
..kPPPPPPPPPPk..
..kkkkkkkkkkkk..
................
""")

# ---------------------------------------------------------------- app icon 32x32
def app_icon():
    N = 32
    g = [['.'] * N for _ in range(N)]
    E = lambda x, y, cx, cy, rx, ry: ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
    ch = [['.'] * N for _ in range(N)]
    rainbow = 'poylcu'
    for y in range(N):
        for x in range(N):
            if E(x, y, 11.5, 18.5, 8.5, 12.5) and x < 18:
                ch[y][x] = rainbow[((x + y) // 3) % 6]
            if E(x, y, 9.0, 27.0, 5.0, 4.0):
                ch[y][x] = rainbow[((x + y) // 3) % 6]
    # ears
    for y in range(5, 14):
        for x in range(N):
            for tx, bx0, bx1 in ((9, 7, 13), (23, 19, 25)):
                t = (y - 5) / 8.0
                lo = tx + (bx0 - tx) * t; hi = tx + (bx1 - tx) * t
                if lo - 0.5 <= x <= hi + 0.5:
                    ch[y][x] = 'p' if lo + 1.2 <= x <= hi - 1.2 and y > 7 else 'W'
    for y in range(N):
        for x in range(N):
            if E(x, y, 16.5, 19.0, 9.5, 9.0):
                ch[y][x] = 'g' if (x - 16.5) + (y - 19) > 9 else 'W'
                if (x - 16.5) + (y - 19) < -5: ch[y][x] = 'w'
            if E(x, y, 17.0, 24.5, 7.5, 4.6):
                ch[y][x] = 'q' if (x - 17) + (y - 24.5) < 4 else 'p'
    # horn
    for y in range(1, 12):
        t = (y - 1) / 10.0; half = 0.4 + 2.6 * t
        for x in range(N):
            if abs(x - 16.5) <= half:
                ch[y][x] = 'y' if ((y + (x > 16.5)) // 2) % 2 == 0 else 'Y'
    # forelock over forehead
    for y in range(9, 15):
        for x in range(9, 17):
            if E(x, y, 12.5, 12.8, 3.6, 2.4) and not (x >= 15 and y < 12):
                ch[y][x] = rainbow[((x + y) // 2) % 6]
    # eyes
    for cx in (12, 21):
        for y in range(16, 21):
            for x in range(cx - 1, cx + 2):
                if not ((y in (16, 20)) and x != cx): ch[y][x] = 'k'
        ch[17][cx] = 'w'; ch[17][cx + 1 if cx == 12 else cx + 1] = 'w' if False else ch[17][cx + 1]
        ch[18][cx - 1] = 'w' if False else ch[18][cx - 1]
        ch[16][cx - 2] = 'k'; ch[15][cx - 2] = 'k'  # lash
    ch[17][12] = 'w'; ch[17][21] = 'w'; ch[19][11] = 'U'; ch[19][20] = 'U'
    for x, y in ((8, 21), (9, 21), (24, 21), (25, 21)): ch[y][x] = 'p'
    for x, y in ((14, 24), (19, 24)): ch[y][x] = 'P'
    for x in range(15, 19): ch[27][x] = 'P'
    ch[26][14] = 'P'; ch[26][19] = 'P'
    # outline
    for y in range(N):
        for x in range(N):
            if ch[y][x] == '.' and any(0 <= x + a < N and 0 <= y + b < N and ch[y + b][x + a] not in '.k' for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                g[y][x] = 'k'
    # background gradient lavender -> pink with dither
    for y in range(N):
        for x in range(N):
            if g[y][x] == 'k': continue
            if ch[y][x] != '.': g[y][x] = ch[y][x]; continue
            if y < 11: c = 'm'
            elif y < 16: c = 'q' if (x + y) % 2 == 0 and (y > 12 or (x % 4 == 0)) else 'm'
            else: c = 'q'
            g[y][x] = c
    # star top-right, sparkle top-left, tiny x bottom-right
    star = ["...k...", "..kyk..", "kkkykkk", "kyywyyk", ".kyyyk.", ".kyky k".replace(' ', 'k'), ".kk.kk."]
    star = ["...k...", "..kyk..", "kkkykkk", "kyywyYk", ".kyyYk.", ".kykYk.", ".kk.kk."]
    for j, r in enumerate(star):
        for i2, c in enumerate(r):
            if c != '.': g[1 + j][25 + i2] = c
    for (x, y) in ((4, 4), (4, 2), (4, 6), (2, 4), (6, 4)): g[y][x] = 'w'
    g[3][4] = 'w'; g[5][4] = 'w'; g[4][3] = 'w'; g[4][5] = 'w'
    X = ["kk...kk", "kUk.kUk", ".kUkUk.", "..kUk..", ".kUkUk.", "kUk.kUk", "kk...kk"]
    for j, r in enumerate(X):
        for i2, c in enumerate(r):
            if c != '.': g[24 + j][24 + i2] = c
    return [''.join(r) for r in g]
ART['app_icon'] = app_icon()

# >>> EXT2 (generated section start)

# ================================================================ EXTENSION 2: new biomes, critters, characters
def shape(fn, n=16, auto=True):
    g = blank()
    for y in range(n):
        for x in range(n):
            c = fn(x, y)
            if c: g[y][x] = c
    if auto: outline(g)
    return fin(g)

# ---------------------------------------------------------------- new ground tiles
PUFF = ['.www..', 'w....m', '.mmmm.']
ART['cloud'] = tile('W', [(0, 1, PUFF), (8, 5, PUFF), (2, 10, PUFF), (11, 12, ['w', '.m']), (13, 1, ['g']), (6, 14, ['g']), (14, 9, ['m'])])
BANDS = 'qqqyyylllcccmmmm'
ART['path_rainbow'] = [''.join(BANDS[x] for x in range(16)) for y in range(16)]
pr = [list(r) for r in ART['path_rainbow']]
for x, y in ((4, 2), (9, 6), (13, 11), (1, 9), (6, 13), (11, 1)): pr[y][x] = 'w'
for x, y in ((2, 5), (12, 14), (7, 10)): pr[y][x] = 'W'
ART['path_rainbow'] = fin(pr)
gold = blank('y')
for x in range(16): gold[0][x] = 'Y'; gold[8][x] = 'Y'
for y in range(16): gold[y][(4 if y < 8 else 12)] = 'Y'
for x, y in ((9, 6), (1, 13), (14, 3), (7, 11)): gold[y][x] = 'Y'
STAR4 = ['.w.', 'w.w', '.w.']
stamp(gold, 7, 2, STAR4); stamp(gold, 14, 10, STAR4)
for x, y in ((2, 5), (6, 14), (10, 12), (13, 6)): gold[y][x] = 'w'
for x, y in ((8, 3), (15, 11)): gold[y][x] = 'y'
ART['path_gold'] = fin(gold)
ART['wet_sand'] = tile('E', [(2, 2, ['n']), (9, 1, ['nn']), (6, 6, ['e']), (12, 5, ['ee', '..e']), (3, 9, ['n']), (11, 10, ['N']),
                             (8, 13, ['e']), (14, 14, ['n']), (1, 13, ['ee']), (5, 3, ['ee']), (14, 8, ['n'])])
ART['village_grass'] = tile('v', [(1, 1, ['l.l', '.l.']), (9, 2, ['y']), (12, 4, ['l', 'l']), (5, 6, ['.o.', 'oyo', '.V.']), (14, 9, ['y']),
                                  (2, 11, ['l', 'l']), (8, 12, ['l.l', '.l.']), (12, 13, ['.y.', 'yoy', '.V.']), (0, 6, ['l']), (6, 2, ['l']), (4, 15, ['y'])])
cob = blank('n')
def stone(g, x, y, w, h, c='E'):
    for j in range(h):
        for i in range(w):
            if (i in (0, w - 1)) and (j in (0, h - 1)): continue
            ch = c
            if j == 0 or (i == 0 and j < h - 1): ch = 'e'
            if j == h - 1 or i == w - 1: ch = 'O' if c == 'E' else 'E'
            g[(y + j) % 16][(x + i) % 16] = ch
for x, y, w, h, c in ((0, 0, 5, 4, 'E'), (5, 0, 6, 4, 'e'), (11, 0, 5, 4, 'E'), (13, 4, 6, 4, 'e'), (3, 4, 5, 4, 'E'), (8, 4, 5, 4, 'E'),
                      (0, 8, 4, 4, 'E'), (4, 8, 6, 4, 'e'), (10, 8, 6, 4, 'E'), (2, 12, 5, 4, 'E'), (7, 12, 5, 4, 'E'), (12, 12, 6, 4, 'e')):
    stone(cob, x, y, w, h, c)
ART['cobble_warm'] = fin(cob)

# ---------------------------------------------------------------- new objects
A('palm', '''
................
...kkkk..kkkk...
.kkllllkkllllkk.
kllvvvvllvvvvllk
klvVkkvvvvkkVvlk
kvVk.kNnNnk.kVvk
kVk.kvNyNNvk.kVk
.k.kvVkNNkVvk.k.
...kvVkenkkVvk..
...kVk.kenk.kVk.
....k..knNk..k..
......knNk......
......kenk......
......knNk......
.....knnNNk.....
.....kkkkkk.....
''')
def _shell(x, y):
    cx, cy = 7.5, 10.0
    dx, dy = x - cx, y - cy
    if y <= 13 and dx * dx / 30 + dy * dy / 14 <= 1:
        c = 'q' if (x % 2 == 0) else 'p'
        if dx + dy > 3: c = 'p' if c == 'q' else 'P'
        if dx + dy < -5 and c == 'q': c = 'w'
        return c
    if 13 <= y <= 14 and 5 <= x <= 10: return 'P' if x > 7 else 'p'
    return None
ART['shell'] = shape(_shell)
def _starfish(x, y):
    cx, cy = 7.5, 10.0
    dx, dy = x - cx, y - cy
    r = math.hypot(dx, dy * 1.1); a = math.atan2(dy, dx) + math.pi / 2
    lim = 2.0 + 4.2 * (abs(math.cos(5 * a / 2)) ** 3)
    if r <= lim and r <= 6.2:
        c = 'o'
        if dx + dy > 2.0: c = 'O'
        if r < 1.3: c = 'y'
        if (x * 3 + y) % 5 == 0 and c == 'o' and r > 2.2: c = 'y'
        return c
    return None
ART['starfish'] = shape(_starfish)
A('sandcastle', '''
..........kkk...
..........krrk..
..........krk...
...kkkk.kkkk....
...keEk.kenk....
...keEEkeEnk....
...keEEEEEnk....
...keEEEEEnk....
kkkkeEEEEEnkkkk.
kenkeEEEEEnkenk.
kenkeEEkeEnkenk.
kenkeEkNkenkenk.
kEnkeEkNkeEkEnk.
keEEEEkNkeEEEEnk
kEEEEEEEEEEEEnnk
.kkkkkkkkkkkkkk.
''')
A('coral', '''
................
................
...kk......kk...
..kpPk....kpPk..
..kpPk.kk.kpPk..
..kppk.kpPkpPk..
.kkpPkkkpPkpkk..
kpPkpPkpPkpPk.k.
kpPkppkppkpPkkpk
.kppppkpPpppkpPk
..kpppppppppppk.
...kpPpppppPPk..
....kpppppPPk...
.....kpppPPk....
....kggggggGk...
....kkkkkkkkk...
''')
A('boat', '''
................
................
................
................
............kk..
...........knk..
..........knk...
.........knk....
kk......knk...kk
kekkkkkknkkkkkek
kneeeeeeeeeeeenk
.knnnnnnnnnnnnk.
.kwwwwwwwwwwwgk.
..kbbbbbbbbbBk..
...kNNNNNNNNk...
....kkkkkkkk....
''')
def _umbrella(x, y):
    cx, cy = 7.5, 7.5
    dx, dy = x - cx, y - cy
    if y <= 7 and (dx / 7.4) ** 2 + ((y - 7.6) / 6.2) ** 2 <= 1 and y >= 1:
        a = math.atan2(-(y - 9.5), dx)
        seg = int((a / math.pi) * 6) % 2
        c = 'r' if seg == 0 else 'w'
        if dx > 2.5 or y >= 6: c = {'r': 'R', 'w': 'W'}[c] if dx > 2.5 else c
        if y == 7 and x % 3 == 1: return None
        return c
    if 7 <= x <= 8 and 8 <= y <= 14: return 'W' if x == 7 else 'g'
    if y == 15 and 5 <= x <= 10: return None
    return None
ART['umbrella'] = shape(_umbrella)
A('cloud_puff', '''
................
................
................
................
................
......kkkk......
.....kwwWWk.....
..kkkwWWWWWkkk..
.kwwWWWWWWWmwWk.
kwWWWmWWWWmmWWmk
kWWWmmWWWWWmWWmk
kWWWWWWWWWWWWWmk
kmWWWWWWWWWWWmmk
.kmmWWWWWWWWmmk.
..kkmmmgmmmmkk..
....kkkkkkkk....
''')
def _rainbow(x, y):
    cx, cy = 7.5, 14.5
    r = math.hypot(x - cx, (y - cy) * 1.05)
    if y <= 13 and 2.4 <= r <= 7.6:
        return 'rolbuU'[min(5, int((7.6 - r) / 0.87))]
    return None
rb = [list(r) for r in shape(_rainbow, auto=False)]
for (x, y, p) in ((0, 11, ['.ww.', 'wWWm', '.mm.']), (12, 11, ['.ww.', 'wWWm', '.mm.'])): stamp(rb, x, y, p, wrap=False)
ART['rainbow_arch'] = fin(outline(rb))
A('star_lamp', '''
.......kk.......
......kyyk......
...kkkkwykkkk...
...kyywyyyyYk...
....kyyyyyYk....
....kyyykyyk....
...kyYk..kYYk...
....kk.kk.kk....
......kKKk......
.......kKk......
.......kKk......
.......kKk......
.......kKk......
......kKKKk.....
.....kKUUUKk....
.....kkkkkkk....
''')
def _moonrock(x, y):
    if ((x - 7.5) / 6.6) ** 2 + ((y - 11.2) / 4.6) ** 2 > 1 or y > 14: return None
    c = 'u'
    if (x - 7.5) + (y - 11) * 1.4 < -4: c = 'm'
    if (x - 7.5) + (y - 11) * 1.4 > 4: c = 'U'
    for a, b, r in ((5, 11, 1.2), (10, 10, 1.0), (8.5, 13, 0.8)):
        if (x - a) ** 2 + (y - b) ** 2 <= r * r: c = 'U' if c != 'U' else 'K'
    return c
mr = [list(r) for r in shape(_moonrock)]
mr[7][12] = 'w'; mr[6][12] = 'y'; mr[8][12] = 'y'; mr[7][11] = 'y'; mr[7][13] = 'y'
ART['moon_rock'] = fin(mr)
A('harp', '''
................
..kk............
.kyYk...kkk.....
.kyYkkkkyyYk....
.kyYkyyyykkYkk..
.kyYkkkkkkkyYYk.
.kyYkw.w.w.kyYk.
.kyYkw.w.wkyYk..
.kyYkw.w.kyYk...
.kyYkw.wkyYk....
.kyYkw.kyYk.....
.kyYkwkyYk......
.kyYkkyYk.......
.kyYkyYk........
kyyyYYYYk.......
kkkkkkkkk.......
''')
A('cottage', '''
..........kkk...
..........knNk..
.......kk.knNk..
......krrkkkkk..
.....krwrrRk....
....krwrrrrRk...
...krwrrrrrrRk..
..krrrrrrrrrrRk.
.krrrrrrrrrrrRRk
kkkkkkkkkkkkkkkk
.kWWWWWkkWWWWgk.
.kWwcWknnkWwcgk.
.kWcbWknNkWcbgk.
.kWppWkynkWppgk.
.kggggknNkgggGk.
.kkkkkkkkkkkkkk.
''')
A('lantern', '''
................
..kkkkkkkkk.....
.knnnnnnnnNk....
.knNkkkkkknk....
.knNk....kkk....
.knNk...krrRk...
.knNk..krwyrRk..
.knNk..kryyrRk..
.knNk..krrrrRk..
.knNk...kRRRk...
.knNk....kkk....
.knNk.....k.....
.knNk...........
.knNk...........
knnNNk..........
kkkkkk..........
''')
A('well', '''
................
.....kkkkkk.....
...kkrrrrrRkk...
..krrrrrrrrrRk..
.kkkkkkkkkkkkkk.
..knk..k...knk..
..knk..k...knk..
..knk.knk..knk..
..knk.kNk..knk..
.kkkkkkkkkkkkkk.
kWWgWWWgWWWgWWgk
kggGggGggGggGGGk
kWgWWWgWWWgWWWGk
kggGggGggGggGGGk
kgggggggggggGGGk
.kkkkkkkkkkkkkk.
''')
A('market_stall', '''
................
kkkkkkkkkkkkkkkk
kwwrrwwrrwwrrwwk
kwwrrwwrrwwrrRRk
kwkrrkwkrrkwkRRk
.k.kk.k.kk.k.kk.
.knk........knk.
.knk........knk.
.knkkkkkkkkkknk.
kkrrkyykllkoOkkk
kEeeeeeeeeeeeeEk
knnnnnnnnnnnnNNk
knNnnNnnNnnNnNNk
knnnnnnnnnnnnNNk
kNNNNNNNNNNNNNNk
kkkkkkkkkkkkkkkk
''')
A('flowerpot', '''
................
................
....kk....kk....
...kppk..kyyk...
...kpwpk.kyoyk..
...kkppkkkyyk...
.kk..kkVkkkk....
kqqk..kVk.kk....
.kqqk.kVkkvVk...
..kkk.kVkvVk....
.kkkkkkkkkkkkk..
.kOooooooooOOk..
..kkkkkkkkkkk...
...koooooooOk...
...kOoooooOOk...
....kkkkkkkk....
''')
A('haystack', '''
................
................
................
.......kk.......
.....kkyykk.....
....kyyyyYYk....
...kyyyyYYYYk...
..kyyyYYYYYYOk..
..kyyYYYYYYYOk..
.kyyYYyYYYYOOOk.
.kyYYYYYYyYYOOk.
.kYYYyYYYYYOOOk.
kyYYYYYYYYOOOOOk
kYYYyYYYYYYOOOOk
kOOOOOOOOOOOOOOk
.kkkkkkkkkkkkkk.
''')
A('drum', '''
................
................
..kk........kk..
..knk......knk..
...knk....knk...
....knk..knk....
.....kkkkkk.....
...kkWWWWWWkk...
..kWwwwwwwwwgk..
..kgWWWWWWWggk..
..kyrrrrrrrRyk..
..krwrrrrwrRRk..
..krrwrrwrrRRk..
..krrrwwrrrRRk..
..kyRRRRRRRRyk..
...kkkkkkkkkk...
''')
A('windmill', '''
..kk.......kk...
..kWk.....kWk...
...kWk...kWk....
....kWkkkWk.....
.....kkrrk......
....kWkrkkWk....
...kWk.kk.kWk...
..kWk.kWgk.kWk..
..kk.kWWWgk.kk..
.....kWWWgk.....
....kWWkWggk....
....kWkykggk....
...kWWkkkWggk...
...kWWknkWggk...
...kWWknkWGGk...
...kkkkkkkkkk...
''')
A('fence_white', '''
................
..kk.......kk...
.kwgk.....kwgk..
.kWgk.....kWgk..
.kWgk.....kWgk..
.kWgk.....kWgk..
kkkkkkkkkkkkkkkk
WWWWwWWWWWWWwWWW
gggggggGgggggggg
kkkkkkkkkkkkkkkk
.kWgk.....kWgk..
kkkkkkkkkkkkkkkk
WWWWWWwWWWWWWWwW
gggGgggggggggGgg
kkkkkkkkkkkkkkkk
.kggk.....kggk..
''')

# ---------------------------------------------------------------- ambient critters (2 frames, mostly transparent)
def critter(pats):
    g = blank()
    for x, y, p in pats: stamp(g, x, y, p, wrap=False)
    return fin(g)
BF1 = ['..k...k..', 'kk.k.k.kk', 'kqpkkkpqk', 'kpypkpypk', '.kppkppk.', 'kpPkkkPpk', '.kk...kk.']
BF2 = ['...k.k...', '..kkkkk..', '.kqpkpqk.', '.kpykypk.', '..kpkpk..', '..kPkPk..', '...kkk...']
ART['butterfly1'] = critter([(3, 5, BF1)])
ART['butterfly2'] = critter([(3, 4, BF2)])
FF1 = ['..l..', '.lyl.', 'lywyl', '.lyl.', '..l..']
FF2 = ['.....', '..y..', '.yYy.', '..y..', '.....']
ART['firefly1'] = critter([(4, 4, FF1), (11, 10, ['y'])])
ART['firefly2'] = critter([(4, 5, FF2), (11, 9, ['.y.', 'yly', '.y.'])])
BUB = ['.wwc.', 'w.w.c', 'w...c', 'c...c', '.ccc.']
BUBs = ['.w.', 'w.c', '.c.']
ART['bubble1'] = critter([(5, 7, BUB), (10, 4, BUBs), (4, 2, ['c'])])
ART['bubble2'] = critter([(6, 5, BUB), (9, 2, BUBs), (5, 12, ['.w.', 'w.c', '.c.'])])
LF1 = ['...kk', '.kkok', 'kooOk', 'kyOk.', '.kk..']
ART['leaf1'] = critter([(5, 5, LF1)])
ART['leaf2'] = critter([(7, 8, mirror(LF1))])
N1 = ['..kk.', '..kPk', '..kpk', '.kkpk', 'kqppk', 'kppPk', '.kkk.']
N2 = ['..kkkkkk', '..kPPPPk', '..kpkkpk', '.kkpkkpk', 'kqppkqpk', 'kppPkpPk', '.kkk.kk.']
ART['note1'] = critter([(4, 6, N1)])
ART['note2'] = critter([(6, 3, N2)])
SF = ['.m.', 'mwm', '.m.']
ART['snow1'] = critter([(3, 2, SF), (11, 6, ['w']), (7, 10, SF), (13, 13, ['w']), (2, 12, ['w'])])
ART['snow2'] = critter([(4, 4, ['w']), (12, 8, SF), (8, 12, ['w']), (1, 9, SF), (10, 1, ['w'])])

# ---------------------------------------------------------------- new characters
def person2(m, head, body, over=None):
    """Like person() but with a full custom head (each human NPC gets its own hair / hat silhouette)."""
    return person(m, head=head, body=body, over=over)

ART['npc_musicien'] = person2(dict(SK, **{'5': 'c', '6': 'b', '7': 'y'}), head='''
...........kk...
....kkkkkk.krk..
...kuuuuuUkrk...
..kuuuuuuuUUrk..
..kUUUUUUUUUUUk.
..knnnsssssnnk..
..knskwsskwsnk..
..knskksskksnk..
..kNpssSSsspNk..
...kksSSSSskk...
''', body='''
...kk5b7b5bkk...
..k5k757b56k6k..
..k3k575b56k4k..
...kBBBBBBBBk...
....kNNkkNNk....
....kKKkkKKk....
''', over='''
................
................
................
................
................
................
................
................
................
................
............kk..
...........kNNk.
..kkkk....ksNk..
.kyooOk..kNkk...
.kokoOOkkNk.....
.kOooOOkkk......
''')
ART['npc_chevalier'] = person2(dict(SK), head='''
......kkk.......
.....krrRk......
....kkrRRkkk....
...kWWggggGGk...
..kWgggggggGGk..
..kgKKKKKKKKGk..
..kgskwsskwsGk..
..kgskksskksGk..
..kgpssSSsspGk..
..kgGksSSskGGk..
''', body='''
.kWWgkryyrkgGGk.
.kgGGkryyrkGGGk.
..kskkrrrRkksk..
...kKKKyKKKKk...
....kggkkgGk....
....kKKkkKKk....
''')
ART['npc_prince'] = person2(dict(SK), head='''
................
................
.....kkkkkk.....
....knnNNNNk....
...kyYyYyYyYk...
..kNnNNNNNNNNk..
..kNskwsskwsNk..
..ksskksskkssk..
..kSpssSSsspSk..
...kksSkkSskk...
''', body='''
..kBkkWyWWkkBk..
.kBbkWWyWWWkbBk.
.kBbk3WyWW4kbBk.
.kBBkbbbbbbkBBk.
.kBk.kKKkKKk.Bk.
..k..kNNkNNk..k.
''')
ART['npc_magicienne'] = person2(dict(SK), head='''
..........kkk...
........kkuUk...
.......kuyuUk...
......kuyyyUUk..
kkkkkkkuuyuuUkkk
kuuuuuuuuuuuuUUk
.kkoooooooOOkkk.
..koskwsskwsOk..
..koskksskksOk..
..kOpssSSsspOk..
''', body='''
..kOOkkSSkkOOk..
..kOkuuyuuUkOk..
..k3kuuuuuUk4k..
...kuuyuuuUUk...
..kuuuuuyuuUUk..
..kkkkkkkkkkkk..
''')
ART['npc_mamie'] = person2(dict(SK), head='''
................
......kkkk......
.....kWWWgk.....
....kkkggkkk....
...kWWWWWWWgk...
..kWWgssssgWgk..
..kWkwckkwckgk..
..kgkckkkckkgk..
..kgpkkSSkkpgk..
...kgsskkssgk...
''', body='''
..kooyoooyoOOk..
.kooOkWWkWWkOOk.
.kOkskWgkgWkskk.
..kuukbbbbbkuUk.
..kuuuuuuuuuUUk.
...kkNNkkNNkkk..
''')
A('npc_farfadet', """
................
............kk..
..........kkyyk.
........kllvVk..
......kllvvvVk..
....kkllvvvvVVk.
..kVVVVVyYVVVVVk
.kkoossssssookk.
kskoskwsskksoksk
.kksskksssssskk.
..kSpkwwwwkpSk..
...kSskkkksSk...
..kskvvyyvvksk..
...kvvvvvvVVk...
....knnkknNk....
...kVVkk.kVVk...
""")

A('npc_sirene', """
................
.....kkkkkk.....
....kuwuuuuk....
...kuwuuuuuUk...
..kuuuuuuuuuUk..
..kuuussssupUk..
..kuskwsskwsUk..
..kuskksskksUk..
..kUpssSSsspUk..
..kUUksSSskUUk..
..kUUksssskUUk..
..kUkqpkkqpkUk..
..kUklvlvlVkUk..
.kgkkvlvlvVk.kk.
kgWgkkvlvVVkkcck
kGGGGGkkkkkkcbBk
""")
A('npc_tortue', """
................
................
.....kkkkkk.....
....klllllvk....
...kllllllllk...
...klkwllkwlk...
...klkkllkklk...
...kpllkkllpk...
..kkkvllllvkkk..
.knEnkkkkkknEnk.
kknEEnEnnEnEEnkk
klknnEEnnEEnnklk
kllknnnEEnnnkllk
.kvkkNNNNNNkkvk.
..kk.kvkkvk.kk..
.....kkkkkk.....
""")
A('npc_poulpe', """
................
.....kkkkkk.....
....kqpppppk....
...kqwqppppPk...
..kpqqpppppPPk..
..kppppqpppPPk..
..kpkwppppkwPk..
..kpkkppppkkPk..
..kqppppppppqk..
..kpPpkkkkpPPk..
...kpppppppPk...
..kpkpkpkpkpkPk.
.kpkkPkpkPkkpPk.
.kPk.kpkpk..kPk.
..kk.kPkPk...kk.
......kkkk......
""")
A('npc_crabe', """
................
..kk........kk..
.krrk......krrk.
.krRk.k..k.krRk.
.kkrk.kk.kk.kRkk
..kRkkwk.kwkkRk.
...kkrkkkkrkkk..
...krrrrrrrrRk..
..krrkwrrkwrRRk.
..krrkkrrkkrRRk.
..krprrkkrrpRRk.
..kRrrrrrrrRRRk.
.krkRRRRRRRRRkRk
.kRkkkkkkkkkkkRk
..k.kRk..kRk..k.
.....k....k.....
""")
A('npc_pegase', """
................
.kkk.....kk.....
kwwWk...kqk.....
kWWWmk.kcWWWWk..
.kWWmkkcbWWkwWk.
.kWWmmkbcWWkkWWk
..kWWmkcbWWWWpWk
..kmWmkbcWWWWWgk
...kmmkcWWkkkkk.
.kk.kkkWWWWWWk..
kcbkWWWWWWWWWWk.
kbukWWWWWWWWWgk.
.kmkgWWWWWWWggk.
..kkkWgkkkkWgk..
....kWgk..kWgk..
....kggk..kggk..
""")
A('npc_etoile', """
.......kk.......
......kyyk......
......kwyk......
.....kwyyYk.....
kkkkkkwyyyYkkkkk
kyyywyyyyyyyyyYk
.kyyykwyykwyyYk.
..kyykkyykkyYk..
...kpykyykypk...
...kyyykkyyYk...
..kyyyyyyyyyYk..
..kyyyYyyyyYYk..
.kyyyYk..kyyYYk.
.kyyYk....kyYYk.
.kppk......kppk.
.kkk........kkk.
""")
A('npc_nuage', """
................
................
................
.....kkkk.......
....kwwWWkkkk...
..kkwWWWWwwWWk..
.kwwWWWWWWWWWmk.
kwWWkwWWWWkwWWmk
kWWWkkWWWWkkWWmk
kWpWWWWkkWWWpWmk
kWWWWWWWWWWWWmmk
kmWWWWWWWWWWWmmk
.kmmWWWWWWWWmmk.
..kkmmmmmmmmkk..
....kkkkkkkk....
................
""")
A('npc_oiseau', """
................
................
.......kk.......
......kBbk......
....kkkbbkkk....
...kbbbbbbbBk...
..kbbbbbbbbbBk..
..kbkwbbbbkwBk..
..kbkkbyybkkBk..
.kBbpbkyykbpBBk.
.kBbbooooooBBBk.
.kBkooooooookBk.
..kkoowwwwooBkk.
...kkWwwwwWkk...
.....kokkok.....
....kokk.kok....
""")
A('npc_ourson', """
................
..kkk......kkk..
.knEnk....knEnk.
.knENkkkkkkNENk.
..knnnnnnnnnNk..
.knnnnnnnnnnNNk.
.knnkwnnnnkwNNk.
.knnkknnnnkknNk.
.knpneekkeenpNk.
..knneeeeeennk..
...kkbkbbkbkk...
..knnkbkkbknNk..
.kenknneenNkkeNk
.keeknneeenNkNNk
..kknnnkknnNkk..
...kkkkkkkkkk...
""")
A('npc_herisson', """
................
....k...k...k...
...knk.knk.knk..
..kNnNkNnNkNnNk.
.kNnNnNnNnNnNnNk
kNnNnNnNnNnNnNnk
kNnkeeeeeeeeknNk
.kNkekweekweknk.
kNnkekkeekkeknNk
.kNkpeekkeepkNk.
..kkeeekkeeekk..
...keeeeeeeEk...
..kNkeEEEEEkNk..
..knkEeeeeEknk..
...kkEEkkEEkk...
....kkk..kkk....
""")
A('npc_ecureuil', """
...........kkk..
..k...k...kOook.
.kOk.kOk..kOooOk
.kOOkOOk.kOoooOk
.kooooooOkkOooOk
.kokwokwOk.kOoOk
.kokkokkOk.kOoOk
.kpeekeepk.kOoOk
..keeeeeek.kOoOk
..koeeeeOkkOoOk.
.koeknnkekOOk...
.kOekyYkekOk....
.kOOkkkkOOk.....
..kOooooOOk.....
..kOOkkOOk......
..kkk..kkk......
""")
A('npc_papillon', """
.kk..k....k..kk.
kqpk..k..k..kpPk
kpypk.kkkk.kpyPk
kpppkkuuuukkpPPk
kpyppkuwkwkppyPk
.kppkuukkuukpPk.
..kkkpuuuupkkk..
.kckkkuuuukkkck.
kccbkkkUUkkkcbBk
kcwbk.kUUk.kbwBk
kcbbk.kUUk.kbbBk
.kBk..kUUk..kBk.
..k....kk....k..
................
................
................
""")
A('npc_abeille', """
................
.....k....k.....
......k..k......
.kk...kkkk...kk.
kwck.kyyyyk.kcwk
kccwkyyyyyykwcck
.kcckykwykwkcck.
..kkkykkykkkkk..
...kpyyyyyypk...
...kyyykkyyYk...
..kkkkkkkkkkkk..
..kyyyyyyyyyYk..
..kkkkkkkkkkkk..
...kyyyyyyyYk...
....kkkYkkkk....
......kkk.......
""")

# characters built with layered parts (each part gets its own outline, painted over what is under it)
def ell(cx, cy, rx, ry):
    return {(x, y) for y in range(16) for x in range(16) if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1}
def part(g, cells, col):
    for x, y in cells:
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if 0 <= x + a < 16 and 0 <= y + b < 16 and (x + a, y + b) not in cells: g[y + b][x + a] = 'k'
    for x, y in cells: g[y][x] = col(x, y) if callable(col) else col
def put(g, x, y, pat):
    stamp(g, x, y, pat, wrap=False)
EYE = ['kw', 'kk']

def papillon():
    g = blank()
    for cx in (3.2, 11.8):
        part(g, ell(cx, 5.0, 3.3, 3.9), lambda x, y, cx=cx: 'y' if (abs(x - cx) < 1 and abs(y - 4.5) < 1.2) else ('q' if (y < 3 and (x - cx) * (1 if cx < 8 else -1) < 0.5) else ('P' if x >= 13 else 'p')))
    for cx in (4.3, 10.7):
        part(g, ell(cx, 10.6, 2.6, 2.7), lambda x, y, cx=cx: 'w' if (y < 10 and abs(x - cx) < 1) else ('B' if x >= 12 or y >= 12 else 'b' if y > 10 else 'c'))
    part(g, {(x, y) for x in (7, 8) for y in range(9, 14)}, lambda x, y: 'U' if x == 8 else 'u')
    part(g, ell(7.5, 6.2, 3.4, 2.7), lambda x, y: 'm' if x + y < 10 else ('U' if x - 7.5 + y - 6.2 > 2.5 else 'u'))
    put(g, 5, 6, EYE); put(g, 9, 6, EYE)
    g[8][7] = 'U'; g[8][8] = 'U'
    for x, y in ((6, 3), (6, 2), (9, 3), (9, 2)): g[y][x] = 'k'
    for x in (6, 9):
        g[1][x] = 'p'; g[0][x] = 'k'; g[1][x - 1] = 'k'; g[1][x + 1] = 'k'
    return fin(outline(g))
ART['npc_papillon'] = papillon()

def abeille():
    g = blank()
    for cx in (3.0, 12.0):
        part(g, ell(cx, 6.0, 2.5, 2.2), lambda x, y, cx=cx: 'w' if y < 6 and abs(x - cx) < 1.5 else 'c')
    part(g, ell(7.5, 11.8, 4.6, 3.3), lambda x, y: 'k' if y in (11, 13) else ('Y' if x >= 11 or y >= 14 else 'y'))
    part(g, ell(7.5, 5.8, 4.4, 3.6), lambda x, y: 'w' if (x, y) in ((5, 3), (6, 3), (4, 4)) else ('Y' if (x - 7.5) + (y - 5.8) > 3.4 else 'y'))
    put(g, 5, 5, EYE); put(g, 9, 5, EYE)
    g[7][4] = 'p'; g[7][11] = 'p'; g[8][7] = 'k'; g[8][8] = 'k'
    for x, y in ((5, 1), (6, 2), (10, 1), (9, 2)): g[y][x] = 'k'
    g[15][7] = 'k'; g[15][8] = 'k'
    return fin(outline(g))
ART['npc_abeille'] = abeille()

# <<< EXT2 (section end)

# >>> EXT3 (generated section start)

# ================================================================ EXTENSION 3: cirque, recif, dragons, bibliotheque, landmarks, treasures
# generic layered-drawing helpers (any canvas size n = len(g))
def cv(n=16): return [['.'] * n for _ in range(n)]
def el(cx, cy, rx, ry, n=16):
    return {(x, y) for y in range(n) for x in range(n) if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1}
def rc(x0, y0, x1, y1): return {(x, y) for y in range(y0, y1 + 1) for x in range(x0, x1 + 1)}
def poly(pts, n=16):
    def inside(px, py):
        c = False; j = len(pts) - 1
        for i in range(len(pts)):
            xi, yi = pts[i]; xj, yj = pts[j]
            if (yi > py) != (yj > py) and px < (xj - xi) * (py - yi) / (yj - yi) + xi: c = not c
            j = i
        return c
    return {(x, y) for y in range(n) for x in range(n) if inside(x + 0.5, y + 0.5)}
def pt(g, cells, col, ol='k'):
    """paint cells (callable or char) and give the part its own outline (painted over what is under it)"""
    n = len(g)
    if ol:
        for x, y in cells:
            for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if 0 <= x + a < n and 0 <= y + b < n and (x + a, y + b) not in cells: g[y + b][x + a] = ol
    for x, y in cells:
        if 0 <= x < n and 0 <= y < n: g[y][x] = col(x, y) if callable(col) else col
def fl(g, cells, col): pt(g, cells, col, ol=None)
def px(g, pts, c):
    for x, y in pts:
        if 0 <= y < len(g) and 0 <= x < len(g): g[y][x] = c
def st(g, x, y, pat):
    n = len(g)
    for j, r in enumerate(pat):
        for i, c in enumerate(r):
            if c != '.' and 0 <= x + i < n and 0 <= y + j < n: g[y + j][x + i] = c
def bbox(cells):
    xs = [c[0] for c in cells]; ys = [c[1] for c in cells]
    return min(xs), min(ys), max(xs), max(ys)
def ramp(cells, cols, d=(1, 1)):
    """top-left light -> bottom-right dark, cols listed light..dark"""
    x0, y0, x1, y1 = bbox(cells)
    vals = {(x, y): ((x - x0) / max(1, x1 - x0)) * d[0] + ((y - y0) / max(1, y1 - y0)) * d[1] for x, y in cells}
    lo, hi = min(vals.values()), max(vals.values())
    def f(x, y):
        t = (vals[(x, y)] - lo) / max(1e-6, hi - lo)
        return cols[min(len(cols) - 1, int(t * len(cols)))]
    return f
def sph(cx, cy, r, cols, k=0.45):
    """sphere shading: distance from a top-left highlight point"""
    hx, hy = cx - k * r, cy - k * r
    def f(x, y):
        t = math.hypot(x - hx, y - hy) / (r * (1 + k))
        return cols[min(len(cols) - 1, int(t * len(cols)))]
    return f
def done(g, ol=True):
    if ol: outline(g)
    return fin(g)
def over(rows, extras):
    g = [list(r) for r in rows]
    for x, y, pat in extras: st(g, x, y, pat)
    return fin(g)
def glint(g, pts, c='w'):
    for x, y in pts: g[y][x] = c

# ---------------------------------------------------------------- new ground tiles (16x16, seamless)
ART['sawdust'] = tile('E', [(1, 1, ['e.', '.y']), (6, 2, ['ee']), (11, 1, ['.e', 'e.']), (14, 4, ['y']), (3, 6, ['O']), (8, 5, ['e', '.e']),
                            (12, 7, ['ye']), (1, 10, ['ee']), (6, 9, ['y.', '.e']), (10, 11, ['e.', '.e']), (14, 12, ['O']),
                            (3, 13, ['.e', 'e.']), (8, 14, ['y']), (5, 12, ['O']), (13, 15, ['e']), (9, 8, ['O']), (0, 6, ['e'])])
rp = blank('r')
for cx, cy in ((4, 4), (12, 12)):
    for dy in range(-2, 3):
        for dx in range(-2, 3):
            d = abs(dx) + abs(dy)
            if d <= 2: rp[cy + dy][cx + dx] = 'w' if d == 0 else ('y' if d == 1 or dx < 0 or dy < 0 else 'Y')
for cx, cy in ((12, 4), (4, 12)):
    rp[cy][cx] = 'R'; rp[cy][cx + 1] = 'R'; rp[cy + 1][cx] = 'R'
for x, y in ((0, 0), (8, 8)): rp[y][x] = 'R'
ART['ring_path'] = fin(rp)
ART['seabed'] = tile('e', [(1, 2, ['.cc.', 'c..c']), (9, 4, ['.ccc.', 'c...c']), (3, 10, ['.cc.', 'c..c']), (11, 12, ['.cc.', 'c..c']),
                           (2, 2, ['w']), (10, 4, ['w']), (6, 6, ['E']), (14, 8, ['E']), (8, 14, ['E']), (1, 14, ['E']), (13, 1, ['E']),
                           (6, 1, ['W']), (14, 15, ['W'])])
rf = blank('E')
PEB = ['.WWWW.', 'WgggggG'[:6], 'WggggG', 'gggGGG'[:6], '.GGGG.']
PEBm = ['.mmm.', 'mqqqp', 'qqqpp', '.ppp.']
for x, y, p in ((1, 1, PEB), (9, 0, PEBm), (13, 5, ['.WW.', 'WggG', '.GG.']), (8, 6, PEB), (0, 8, PEBm), (4, 10, ['.WW.', 'WggG', '.GG.']),
                (10, 12, PEB), (2, 13, ['.mm.', 'mqqp', '.pp.']), (14, 10, ['WW', 'GG'])):
    stamp(rf, x, y, p)
for x, y in ((7, 4), (13, 3), (6, 14)): rf[y][x] = 'c'
ART['reef_path'] = fin(rf)
ART['warm_rock'] = tile('S', [(1, 1, ['s.', '.O']), (6, 3, ['ss', '.O']), (11, 1, ['O']), (13, 4, ['s', 'O']), (3, 7, ['O']), (8, 7, ['.s', 'sO']),
                              (14, 9, ['p']), (1, 11, ['s', 'O']), (6, 12, ['p']), (10, 12, ['ss', '.O']), (13, 14, ['O']), (4, 15, ['s']),
                              (9, 1, ['p']), (0, 5, ['O'])])
SLAB = ['.GGGGG.', 'GKKKKKK', 'GKKKKKk', 'GKKKKKk', 'GKKKKKk', 'KKKKKkk', '.kkkkk.']
ep = blank('o')
for x, y in ((0, 0), (8, 0), (4, 8), (12, 8)): stamp(ep, x, y, SLAB)
for x, y in ((7, 3), (3, 15), (11, 7), (15, 12)): ep[y][x] = 'y'
for x, y in ((2, 3), (13, 11)): ep[y][x] = 'U'
ART['ember_path'] = fin(ep)
BUBL = ['.yy.', 'ywyy', 'yyyY', '.yY.']
ART['lava1'] = tile('o', [(1, 1, BUBL), (10, 9, BUBL), (8, 2, ['pp..', '.ppp', '...P']), (2, 9, ['.pp', 'pPp', 'p..']), (12, 4, ['.p', 'pP']),
                          (6, 13, ['yy', 'yY']), (14, 14, ['y']), (5, 6, ['p']), (13, 1, ['y']), (0, 13, ['pp', '.P']), (7, 9, ['y']), (2, 1, ['w']), (11, 10, ['w']),
                          (14, 7, ['O']), (4, 15, ['O'])])
ART['lava2'] = shift(ART['lava1'], 2, 1)
wf = blank('n')
for y in range(16):
    k = y % 4
    for x in range(16):
        if k == 3: wf[y][x] = 'N'
        elif k == 0: wf[y][x] = 'n'
    seam = ((y // 4) * 6 + 3) % 16
    if k != 3:
        wf[y][seam] = 'N'; wf[y][(seam + 1) % 16] = 'E' if k == 0 else 'n'
    if k == 0:
        for x in range(16):
            if x != seam: wf[y][x] = 'E' if (x + y // 4) % 5 == 0 else 'n'
for x, y in ((6, 1), (13, 5), (2, 9), (10, 13), (14, 1), (8, 9)): wf[y][x] = 'O'
ART['wood_floor'] = fin(wf)
rg = blank('U')
for cx, cy in ((4, 4), (12, 12)):
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            d = abs(dx) + abs(dy)
            if d == 3: rg[(cy + dy) % 16][(cx + dx) % 16] = 'u'
            elif d == 1: rg[(cy + dy) % 16][(cx + dx) % 16] = 'p'
    rg[cy][cx] = 'y'
for cx, cy in ((12, 4), (4, 12)):
    rg[cy][cx] = 'm'
    for dx, dy in ((1, 1), (-1, -1), (1, -1), (-1, 1)): rg[cy + dy][cx + dx] = 'K'
ART['rug'] = fin(rg)

# ---------------------------------------------------------------- new objects (16x16, base on bottom row)
def tent_small():
    g = cv()
    roof = poly([(7.5, 2.5), (15.6, 10.6), (0.4, 10.6)])
    def rcol(x, y):
        a = math.atan2(x + 0.5 - 8, y + 0.5 - 2.5)
        s = int((a + 1.6) * 3.2) % 2
        c = 'r' if s else 'W'
        if x >= 10: c = 'R' if s else 'g'
        return c
    wall = rc(2, 10, 13, 14)
    pt(g, wall, lambda x, y: ('r' if (x // 2) % 2 else 'W') if x < 10 else ('R' if (x // 2) % 2 else 'g'))
    door = poly([(6, 15), (6.5, 11), (9, 11), (9.5, 15)])
    pt(g, door, 'K')
    px(g, [(7, 12), (8, 12)], 'k')
    pt(g, roof, rcol)
    for x in range(1, 15):
        g[10][x] = 'y' if x % 2 else 'Y'
    g[11][1] = 'k'; g[11][14] = 'k'
    for x in range(2, 14):
        if x % 2 == 0: g[11][x] = 'Y' if x >= 10 else 'y'
    px(g, [(7, 1), (7, 0)], 'k'); px(g, [(8, 0), (9, 1), (8, 1)], 'p'); px(g, [(9, 0)], 'k'); px(g, [(10, 1)], 'k'); px(g, [(8, 2)], 'k')
    g[3][6] = 'w'
    return done(g)
ART['tent_small'] = tent_small()
A('balloon', '''
................
.....kkkkk......
....kpwppppk....
...kpwpppppPk...
...kwpppppPPk...
...kppppppPPk...
...kpppppPPPk...
....kpppPPPk....
.....kkPPkk.....
.......kk.......
.......k........
........k.......
.......k........
......kk........
.....kYYk.......
.....kkkk.......
''')
A('popcorn', '''
................
.....kk.kk......
....kWwkWWk.kk..
..kkWwWkWyWkWWk.
.kWWWWkWWWWkWyk.
.kWyWWWWkWWWWWk.
..kkrwrwrwrwrk..
..kWrwrwrwrwgk..
..kWrwrwrwrwgk..
...kWrwyyrwgk...
...kWrykyrwgk...
...kWrwyyrwgk...
...kWrwrwrwgk...
....kWrwrwgk....
....kgRgRgRk....
....kkkkkkkk....
''')
def ball_big():
    g = cv()
    b = el(7.5, 8.5, 6.6, 6.6)
    def col(x, y):
        dx, dy = x - 7.5, y - 8.5
        a = math.atan2(dy, dx)
        seg = int((a + math.pi) / (math.pi / 3)) % 3
        c = 'rby'[seg]
        dark = {'r': 'R', 'b': 'B', 'y': 'Y'}
        if dx + dy > 4: c = dark[c]
        return c
    pt(g, b, col)
    star = ['..y..', '.yyy.', 'yywyy', '.yyy.', '.y.y.']
    pt(g, el(7.5, 8.5, 2.4, 2.4), 'W')
    st(g, 6, 7, ['.y.', 'ywy', '.y.'])
    glint(g, [(4, 4), (5, 4), (4, 5)])
    return done(g)
ART['ball_big'] = ball_big()
def podium():
    g = cv()
    pt(g, el(7.5, 13.0, 7.0, 2.4) | rc(1, 6, 14, 13), lambda x, y: ('r' if x < 10 else 'R') if 7 < y else 'y')
    for x in range(1, 15):
        g[12][x] = 'y' if x < 10 else 'Y'
        if g[14][x] not in '.k': g[14][x] = 'Y' if x >= 10 else 'y'
    st(g, 5, 7, ['..y..', '.yyy.', 'yywyy', '.yyy.', '.y.y.'])
    pt(g, el(7.5, 6.0, 7.0, 2.4), lambda x, y: 'w' if x < 6 and y < 6 else ('W' if x < 11 else 'g'))
    return done(g)
ART['podium'] = podium()
A('seaweed', '''
.....k..........
....klk...k.....
....kvk..klk....
...klvk..kvk....
...kvk..klVk....
....kvk.kvk..k..
....klVkkvk.klk.
...klVkklVk.kvk.
...kvk.kvk.klVk.
....kvkkvVk.kvk.
.k..klVkkvk.kvk.
klk.kvk.klVkklVk
kvVkklVkkvk.kvk.
.kvkkvVkklVkkvk.
.kvVklVkkvVklVk.
kkkkkkkkkkkkkkkk
''')
A('anemone', '''
................
................
...k.k...k.k....
..kqkpk.kpkqk...
..kpkpkkkpkpk.k.
.k.kpkpkpkpk.kqk
kqkkpkpkpkpkkpk.
.kpkpkpkpkpkpk..
..kpppppppppPk..
.kppqqqppppPPPk.
.kpqwqppppPPPPk.
.kpppppppPPPPPk.
..kPPpppPPPPPk..
..kuuUUuuuUUUk..
..kkkkkkkkkkkk..
................
''')
ART['anemone'] = shift(ART['anemone'], 0, 1)
def giant_shell():
    g = cv()
    body = el(7.5, 9.5, 7.0, 5.6) - rc(0, 14, 15, 15)
    def col(x, y):
        a = math.atan2(y - 15, x - 7.5)
        ridge = int((a + math.pi) * 3.4) % 2
        c = 'e' if ridge else 'q'
        if x + y > 18: c = 'E' if ridge else 'p'
        if x + y < 11 and not ridge: c = 'w'
        return c
    pt(g, body, col)
    pt(g, rc(5, 13, 10, 14), lambda x, y: 'p' if x < 9 else 'P')
    px(g, [(3, 7), (4, 6)], 'W')
    return done(g)
ART['giant_shell'] = giant_shell()
A('sunken_column', '''
................
................
.....k..k.......
....kWkkWk.k....
...kwWWWWgkgk...
...kwWgWWgWgk...
...kwWgWWgGgk...
...kwlgWWgGgk...
...kwvlWWgGgk...
...kwWvlWgGgk...
...kwWgvlgGgk...
...kwWgWvlGgk...
..kkkkkkkkkkkk..
.kWwwwwwwwwwgGk.
.kgggggggggGGGk.
..kkkkkkkkkkkk..
''')
A('pearl_clam', '''
................
................
....kkkkkkkk....
..kkuummuumUkk..
.kmuumuumuuUUUk.
.kmuUmuUmuUUUUk.
..kkUUUUUUUUkk..
..kqqqqqqqqqqk..
.kqqqqkkkqqqqqk.
.kqqqkwwWkqqqqk.
.kqqqkwWgkqqqqk.
kmmmmmkkkmmmmmUk
kmuumuumuumuuUUk
kmuUmuUmuUmuUUUk
.kUUUUUUUUUUUUk.
..kkkkkkkkkkkk..
''')
A('rock_reef', '''
................
.....k..........
....kpk..kk.....
....kpk.kqqk....
..k.kpkkkpPk.k..
.kok.kpkPk.k.kuk
.kok.kpPk...kuk.
..kokkPkkkkkkuk.
..kkgggggggggk..
.kwWgggggggggGk.
.kWggWggggggGGk.
kWgggggggggGGGGk
kgggggggggGGGGGk
kgGgggggGGGGGGGk
.kGGGGGGGGGGGGk.
..kkkkkkkkkkkk..
''')
A('dragon_egg', '''
................
................
.......kkk......
.....kkmmukk....
....kmmmuuuUk...
....kmwmuyuUk...
...kmwmuuuuUUk..
...kmmyuuuUUUk..
...kmmuuUuyUUk..
...kmuuuuUUUUk..
..kkuyuuUUyUUkk.
.kNnkuuuUUUUkNNk
.knEnkkUUUUkkNNk
.knnnnnkkkknnNNk
..kNnNnnnnNnNkk.
...kkkkkkkkkkk..
''')
A('gem_cluster', '''
................
.......kk.......
......kmuk......
......kmuk...k..
..k..kmmuUk.kpk.
.kck.kmwuUk.kpk.
.kck.kmmuUkkqpPk
kccbkkmmuUkkqpPk
kcwbkkmmuUkkqpPk
kccbbkmmuUkkqpPk
.kcbbkmmuUkkqpPk
.kcbkGGmuUUkqPk.
..kkgGGGGGGGkkk.
.kgggGGGGGGGGk..
.kggGGGGGGGGGGk.
..kkkkkkkkkkkk..
''')
A('volcano_rock', '''
................
................
................
................
.....kkkkkk.....
....kGGKKKKkk...
...kGUKKKKKKKk..
..kGUKKoKKKKKKk.
..kGKKKyoKKKKKk.
.kGKKKKKKoyKKKk.
.kGKKoKKKKoKKKk.
.kKKKKyoKKKoKKk.
.kKKKKKKoKKKKKk.
.kKKKKKKKKKKKKk.
..kKKKKKKKKKKk..
...kkkkkkkkkk...
''')
A('nest', '''
................
................
................
................
....kk....kk....
...kmuk..kqpk...
..kmwmuk.kwqpk..
..kmmuUkkqqpPk..
..kmuuUkkqpPPk..
.knkUUknnkPPknk.
kNnEnkkEnnkkEnNk
knEnnEnnEnnEnnNk
kNnnENnnENnEnNNk
.kNnnNNnnNNnNNk.
..kkNNNNNNNNkk..
....kkkkkkkk....
''')
A('ember_flower', '''
................
.......k........
......kyk.......
.....kyok.k.....
...k.kowokok....
..kok.koookyk...
..kyokkoyooyk...
...koyoyyoook...
...koowwyoOk....
....kooyyoOk....
.....kOooOk.....
......kkkk......
....kk.kvk.kk...
...klvkkvkkvVk..
...kkvvkvkVVkk..
.....kkkkkkk....
''')
A('bookshelf', '''
kkkkkkkkkkkkkkkk
knnnnnnnnnnnnnNk
knkkkkkkkkkkkkNk
knkrkbkykkuklkNk
knkrkbkykpkuklNk
knkRkBkYkpkUkVNk
knkkkkkkkkkkkkNk
knnnnnnnnnnnnnNk
knkkkkkkkkkkkkNk
knklkkpkukrkykNk
knklkpkkukrkykNk
knkVkPkkUkRkYkNk
knkkkkkkkkkkkkNk
knnnnnnnnnnnnnNk
kNNNNNNNNNNNNNNk
kkkkkkkkkkkkkkkk
''')
A('book_pile', '''
................
................
................
................
....kkkkkkkk....
...kpwppppppk...
...kWWWWWWWPk...
...kkkkkkkkkk...
..kkbbbbbbbbbk..
..kWWWWWWWWWBk..
..kkkkkkkkkkkk..
.kyyyyyyyyyykk..
.kyWWWWWWWWWYk..
.kkkkkkkkkkkkk..
.kvvvvvvvvvvVVk.
.kkkkkkkkkkkkkk.
''')
A('candle', '''
.......k........
......kyk.......
.....kywyk......
.....koyok......
......kok.......
......kkk.......
......kWk.......
.....kWWgk......
.....kwWgk......
.....kWWgk......
.....kWWgk......
...kkkkkkkkk....
..kYyyyyyyyYk...
...kkYYYYYkk....
.....kYYYk......
.....kkkkk......
''')
A('globe', '''
................
.....kkkkk......
...kkbblbbkk....
..kcbllvbbbBYk..
..kblllvbbbBkY..
.kcbbllbbbBBBkY.
.kbbbbblllBBBkY.
.kbbbbbllvBBBkY.
.kbllbbbbvBBBkY.
..kbllbbbBBBkY..
..kkbbbbBBBkkY..
....kkkkkkkYY...
.......kYYkk....
......knNNk.....
....kknnnNNkk...
....kkkkkkkkk...
''')
A('reading_chair', '''
................
................
...kkkkkkkkkk...
..krrrrrrrrRRk..
..krwrrrrrrRRk..
..krrrrrrrrRRk..
.kkrrrrrrrrRRkk.
krrkrrrrrrRRkRRk
krwkkkkkkkkkkRRk
krrkpppppppPkRRk
krrkpwpppppPkRRk
krRkkkkkkkkkkRRk
kRRRRRRRRRRRRRRk
.kkkkkkkkkkkkkk.
..kNk......kNk..
..kkk......kkk..
''')
A('scroll', '''
................
................
................
................
................
..kkk.......kkk.
.keeEkkkkkkkeeEk
.kEeEeeeeeeeEeEk
.kEEkWWWWWWWkEEk
.kEeEeNNeNNeEeEk
.kEeEeeeeeeeEeEk
.kEEkeNNNeNekEEk
.kEeEeeeeeeeEeEk
.keeEkkkkkkkeeEk
..kkk..kr...kkk.
.......krk......
''')
def desk():
    g = cv()
    pt(g, rc(1, 12, 2, 15) | rc(13, 12, 14, 15), lambda x, y: 'n' if x in (1, 13) else 'N')
    pt(g, rc(0, 8, 15, 11), lambda x, y: 'e' if y == 8 else ('E' if y == 9 else ('n' if x < 13 else 'N')))
    pt(g, rc(5, 10, 10, 10), 'N'); px(g, [(7, 10), (8, 10)], 'y')
    pt(g, rc(1, 5, 7, 7), lambda x, y: 'k' if x == 4 else ('W' if x < 4 else 'g'))
    px(g, [(2, 6), (3, 6), (5, 6), (6, 6)], 'G')
    pt(g, rc(10, 5, 12, 7), lambda x, y: 'B' if x < 12 else 'K')
    px(g, [(10, 5)], 'b')
    for x, y in ((12, 4), (13, 3), (14, 2), (13, 2), (14, 1), (15, 1), (15, 0)):
        g[y][x] = 'W'
    g[4][11] = 'K'
    return done(g)
ART['desk'] = desk()

# ---------------------------------------------------------------- treasures tr_* (16x16 collectibles, shiny)
def tr_trefle():
    g = cv()
    HEART = [(0, 0), (1, 0), (3, 0), (4, 0), (0, 1), (1, 1), (2, 1), (3, 1), (4, 1), (0, 2), (1, 2), (2, 2), (3, 2), (4, 2), (1, 3), (2, 3), (3, 3), (2, 4)]
    for x, y in ((8, 9), (9, 10), (10, 11), (10, 12), (11, 13), (12, 14)):
        pass
    pt(g, {(8, 9), (9, 10), (9, 11), (10, 12), (10, 13), (11, 14)}, 'V')
    leaves = [[(5 + x, 1 + y) for x, y in HEART], [(5 + x, 13 - y) for x, y in HEART],
              [(1 + y, 5 + x) for x, y in HEART], [(13 - y, 5 + x) for x, y in HEART]]
    for i, L in enumerate(leaves):
        cells = set(L)
        pt(g, cells, lambda x, y, i=i: 'l' if (x + y) < (8 if i in (0, 2) else 15) else ('v' if (x + y) < (11 if i in (0, 2) else 19) else 'V'))
    fl(g, {(6, 6), (7, 6), (8, 6), (6, 7), (7, 7), (8, 7), (6, 8), (7, 8), (8, 8)} - {(6, 6), (8, 6), (6, 8), (8, 8)}, 'v')
    glint(g, [(5, 2), (2, 6)])
    g = [list(r) for r in done(g)]
    px(g, [(14, 1), (1, 14)], 'y'); px(g, [(15, 0)], 'w')
    return fin(g)
ART['tr_trefle'] = tr_trefle()
def tr_coccinelle_or():
    g = cv()
    pt(g, el(7.5, 3.6, 3.0, 2.2), 'K')
    body = el(7.5, 9.2, 6.0, 5.6)
    pt(g, body, sph(7.5, 9.2, 5.8, ['w', 'y', 'y', 'y', 'Y', 'O'], 0.5))
    for y in range(4, 15):
        if (7, y) in body: g[y][7] = 'k'
        if (8, y) in body and y > 5: g[y][8] = 'Y' if y > 6 else g[y][8]
    for x, y in ((4, 8), (5, 11), (10, 8), (11, 11), (5, 6), (10, 5), (9, 13)):
        if g[y][x] not in 'k.': g[y][x] = 'N'
    px(g, [(6, 3), (9, 3)], 'w')
    px(g, [(3, 6), (4, 5)], 'w')
    g = [list(r) for r in done(g)]
    px(g, [(5, 0), (4, 1)], 'k'); px(g, [(10, 0), (11, 1)], 'k')
    px(g, [(1, 2), (14, 14)], 'y'); px(g, [(0, 2), (1, 1), (2, 2), (1, 3)], '.')
    return fin(g)
ART['tr_coccinelle_or'] = tr_coccinelle_or()
def tr_couronne_fleurs():
    g = cv()
    outer = el(7.5, 9.0, 7.2, 5.2); inner = el(7.5, 9.0, 4.0, 2.2)
    pt(g, outer - inner, lambda x, y: 'l' if y < 8 and x < 9 else ('V' if y > 10 else 'v'))
    for (x, y) in inner:
        g[y][x] = '.'
    for x, y in inner:
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if (x + a, y + b) not in inner and g[y + b][x + a] != '.': g[y + b][x + a] = 'k'
    FL = {'p': ['.p.', 'pyp', '.p.'], 'u': ['.u.', 'uyu', '.u.'], 'w': ['.w.', 'wyw', '.w.'], 'o': ['.q.', 'qrq', '.q.']}
    for (x, y, c) in ((1, 7, 'p'), (4, 4, 'w'), (8, 3, 'u'), (11, 5, 'p'), (12, 9, 'w'), (9, 11, 'o'), (5, 11, 'u'), (1, 11, 'w')):
        pat = FL[c]
        st(g, x, y, pat)
    g = [list(r) for r in done(g)]
    for x, y in ((2, 7), (5, 4), (9, 3), (12, 5), (13, 9), (10, 11), (6, 11), (2, 11)):
        pass
    px(g, [(14, 1), (1, 2)], 'y')
    return fin(g)
ART['tr_couronne_fleurs'] = tr_couronne_fleurs()
A('tr_gland_or', '''
.......kk.......
.......knk......
....kkkkNkkk....
..kknEnEnEnnkk..
.kEnEnEnEnEnnNk.
.knEnEnEnEnENNk.
.kkkkkkkkkkkkkk.
..kwwyyyyyyYYk..
..kwyyyyyyyYYk..
..kwyyyyyyYYYk..
...kyyyyyyYYk...
...kyyyyyYYOk...
....kyyyYYOk....
.....kYYYOk.....
......kkkk......
................
''')
A('tr_lanterne_luciole', '''
......kkkk......
.....kk..kk.....
......kkkk......
.....kyyyYk.....
....kyyyyYYk....
...kkkkkkkkkk...
...kYkwyyykYk...
.y.kYkylyykYk.y.
y..kYklwlykYk..y
.y.kYkylyykYk.y.
...kYkyyyokYk...
...kkkkkkkkkk...
....kYYYYYYk....
.....kkkkkk.....
................
................
''')
A('tr_champignon_cristal', '''
................
.....kkkkkk.....
...kkwccmcbkk...
..kwwcccmcbbbk..
.kwccwcmmcbbbBk.
.kccccmmcbbbBBk.
kcwcccmcbbbbbBBk
kccccmcbbmbbBBBk
.kkkkkkkkkkkkkk.
.....kmwmuk.....
.....kmmmuk.....
.....kmmuuk.....
.....kmmuuk.....
....kmmmuuUk....
....kkkkkkkk....
.y............w.
''')
A('tr_plume_cygne', '''
..............k.
............kkwk
..........kkWWwk
.........kWWwWgk
........kWWwWgk.
.......kWWwWgGk.
......kWWwWggk..
.....kWWwWggk...
....kWWwWgGk....
...kWWwWggk.....
...kWwWggk......
..kgwWgGk.......
..kgYkkk........
.kYYk...........
.kYk.........y..
..k.............
''')
def tr_perle_lac():
    g = cv()
    leaf = el(7.5, 12.0, 7.2, 3.0) - rc(7, 9, 8, 10)
    pt(g, leaf, lambda x, y: 'l' if y < 12 and x < 7 else ('V' if y > 13 or x > 12 else 'v'))
    pt(g, el(7.5, 7.0, 5.0, 5.0), sph(7.5, 7.0, 5.0, ['w', 'W', 'W', 'm', 'm', 'c', 'g']))
    glint(g, [(5, 4), (5, 5), (6, 4)])
    g[9][10] = 'c'
    g = [list(r) for r in done(g)]
    px(g, [(14, 1), (1, 3)], 'y'); px(g, [(15, 2)], 'w')
    return fin(g)
ART['tr_perle_lac'] = tr_perle_lac()
def rel(cx, cy, rx, ry, ang, n=16):
    c, s_ = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    out = set()
    for y in range(n):
        for x in range(n):
            dx, dy = x - cx, y - cy
            u, v = dx * c + dy * s_, -dx * s_ + dy * c
            if (u / rx) ** 2 + (v / ry) ** 2 <= 1: out.add((x, y))
    return out
def tr_nenuphar_or():
    g = cv()
    pt(g, el(7.5, 12.4, 7.3, 2.8), lambda x, y: 'l' if y < 12 and x < 8 else ('V' if x > 11 or y > 13 else 'v'))
    for cx, cy, rx, ry, ang in ((2.8, 9.6, 1.7, 3.4, 60), (12.2, 9.6, 1.7, 3.4, -60), (4.3, 6.6, 1.9, 4.0, 35), (10.7, 6.6, 1.9, 4.0, -35), (7.5, 5.4, 2.2, 4.6, 0)):
        pt(g, rel(cx, cy, rx, ry, ang), lambda x, y, cx=cx: 'w' if x < cx - 0.7 else ('y' if x < cx + 0.7 else 'Y'))
    pt(g, el(7.5, 10.2, 2.3, 1.1), lambda x, y: 'o' if x > 8 else 'y')
    g = [list(r) for r in done(g)]
    px(g, [(1, 1), (14, 1)], 'y'); px(g, [(13, 0)], 'w')
    return fin(g)
ART['tr_nenuphar_or'] = tr_nenuphar_or()
A('tr_flocon_eternel', '''
.......kk.......
....kk.kwk.kk...
....kckkwkkck...
.kk..kckckck..k.
kwckkkkwckkkkkck
.kkcckkcckkcck..
...kkcwwcckk....
.kkkwwcmmbbckk..
kwwccwcmmbbcbbk.
.kk..kkcbbkkk.k.
...kkcbcbcbckk..
..kbbkkcbkkbbk..
.kbkk.kcbk.kkBk.
..k...kcbk...k..
.......kbk......
........k.......
''')
A('tr_cristal_coeur', '''
................
................
..kkkk....kkkk..
.kwqqpk..kqppPk.
kwqqqppkkqppPPPk
kqqwqppPqppPPPPk
kqqqpppPpppPPPRk
kpqqppPPpppPPRRk
.kpppPPpppPPPRk.
..kpPPpppPPPRk..
...kPpppPPPRk...
....kpppPPRk....
.....kpPPRk.....
......kPRk......
.......kk.......
.y...........w..
''')
A('tr_edelweiss', '''
................
......kk........
.....kWWk.......
.kk..kWgk..kk...
kWWkkWWgkkWWgk..
kWWWkkWkkWWWgk..
.kgWkyykyykgk...
..kkkyYyYykkkk..
.kWWkyyYyykWWgk.
kWWWgkyykkgWWgk.
kWWgkWkkWkkkgk..
.kkkWWgkWWgk.kk.
..kVkWgkkWgk.kVk
.kVVkkk..kkkkVVk
.kVVVVk.....kVk.
..kkkk.......k..
''')
def tr_sucette():
    g = cv()
    pt(g, rc(7, 11, 8, 15), lambda x, y: 'W' if x == 7 else 'g')
    cells = el(7.5, 6.5, 6.0, 6.0)
    def col(x, y):
        d = math.hypot(x - 7.5, y - 6.5)
        a = math.atan2(y - 6.5, x - 7.5)
        i = int(d * 1.1 + a * 0.6) % 6
        return 'roylbu'[i]
    pt(g, cells, col)
    glint(g, [(4, 3), (5, 2), (4, 4)])
    g = [list(r) for r in done(g)]
    px(g, [(14, 13), (1, 14)], 'y')
    return fin(g)
ART['tr_sucette_arcenciel'] = tr_sucette()
A('tr_macaron_magique', '''
................
.......y........
......yWy.......
.......y........
...kkkkkkkkkk...
..kmwmuuuuuuUk..
.kmwuuuuuuuuUUk.
.kuuuuuuuuuUUUk.
.kkkkkkkkkkkkkk.
.kqpqpqpqpqpqPk.
.kkkkkkkkkkkkkk.
.kmuuuuuuuuUUUk.
..kuuuuuuuUUUk..
...kkkkkkkkkk...
.............w..
................
''')
A('tr_bonbon_etoile', '''
................
................
................
.kk..........kk.
kqpk..kkkk..kpPk
kqppkkpppPkkppPk
.kqppppyppppPPk.
.kqppyyyyyppPPk.
.kqppkyyykppPPk.
.kqppyykyyppPPk.
kqppkppppPPkkpPk
kqpk..kPPPk..kPk
.kk...kkkkk...k.
................
...y..........w.
................
''')
A('tr_rose_eternelle', '''
...........w....
.....kkkkk......
....kprrrrk.....
...kprkkrrRk....
...krkrrkrRk..y.
...krrkrkrRk....
....kRrrrRk.....
.....kkRkk......
......kVk.kk....
..kk..kVkkvVk...
.klvkkkVkvVk....
..kvVkkVkkk.....
...kkkVk........
......kVk.......
.y.....kVk......
........kk......
''')
A('tr_cle_jardin', '''
................
.....kkk........
....kpqpk.......
..kkkpypkkk.....
.kpkkpppkkpk....
.kqpykkkypPk....
.kpkkk.kkkpk....
..kkYk.kYkk.....
....kYyYk.......
.....kYk........
.....kYk........
.....kYkkk......
.....kYYYk......
.....kYkk.......
.....kYYk.......
......kk.....y..
''')
A('tr_eventail', '''
................
................
...kkk.kk.kkk...
.kkqwkpkkpkqPkk.
kqwkqpkpqkpkPPPk
kwqqkpkqpkpkPPPk
.kqqqkpkpkkPPPk.
.kkqqpkqpkpPPkk.
..kkqqkqpkPPkk..
...kkqqqpPPkk...
....kkqqpPkk....
.....kkYYkk.....
......kYYk......
......kYOk......
.......kk.......
..y..........w..
''')
ART['tr_conque_chantante'] = over(fin([list(r) for r in '''
................
...........kk...
..........kWek..
.........kWeEk..
........kWeEEk..
......kkkeEEEk..
....kkWWWkeEEk..
...kWWeeeekkEk..
..kWeekkkkkeEk..
..kWekqqqpPkEk..
.kWekqqqqpPkEk..
.kWekqqqpPPkEk..
.kWeekqppPkEEk..
..kWeekkkkEEk...
...kkeeEEEEk....
.....kkkkkk.....
'''.strip().split('\n')]), [(0, 0, ['..kk.', '..kuk', '..ku.', 'kkku.', 'kuuk.', '.kk..']), (12, 12, ['..y.', '.....']), (14, 14, ['w'])])
def tr_perle_rose():
    g = cv()
    shell = el(7.5, 12.0, 7.0, 3.6) - rc(0, 0, 15, 10)
    pt(g, shell, lambda x, y: 'e' if x % 3 else 'E')
    pt(g, el(7.5, 7.5, 4.8, 4.8), sph(7.5, 7.5, 4.8, ['w', 'q', 'q', 'p', 'p', 'P']))
    glint(g, [(5, 5), (6, 4)])
    g = [list(r) for r in done(g)]
    px(g, [(14, 2), (1, 4)], 'y')
    return fin(g)
ART['tr_perle_rose'] = tr_perle_rose()
A('tr_bouteille_message', '''
............kk..
...........kNnk.
..........knNk..
.........kcwck..
........kccck...
......kkccck....
....kkcwcccbk...
...kcwWWWWcbk...
..kcwkeeEcbBk...
..kcckeeEcbBk...
.kccWWWWcbBk....
.kccccbbbBBk....
.kcbbbbbBBk.....
..kbbBBBBk......
...kkkkkk....y..
................
''')
A('tr_plume_pegase', '''
..............k.
............kkqk
..........kkqqpk
.........kmmqqpk
........kmmwqpk.
.......kmmwmuuk.
......kcmwmuuk..
.....kccwmuuk...
....kccwcuuUk...
...kcbwcbuUk....
...kcwcbbUk.....
..kmwcbBkk......
..kmYkkk........
.kYYk...........
.kYk.........y..
..k.............
''')
A('tr_goutte_arcenciel', '''
.......kk.......
.......kk.......
......krrk......
......krrk......
.....krrrrk.....
.....kooook.....
....kwooooOk....
....kwyyyyYk....
...kwyyyyyyYk...
...kllllllllk...
...kllllllvlk...
...kbbbbbbbBk...
...kbbbbbbBBk...
....kuuuuuUk....
.....kkkkkk.....
...y.........w..
''')
A('tr_harpe_mini', '''
................
...kkk..........
..kyYYk.........
..kYkYYkk.......
..kYkkYyYkk.....
..kYkqkkYyYkk...
..kYkqkpkkYyYk..
..kYkqkpkqkkYYk.
..kYkqkpkqkpkYk.
..kYkqkpkqkpkYk.
..kYkqkpkqkpYYk.
..kYkqkpkqkYYk..
..kYkqkpkYYk....
.kYYYYYYYYk.....
.kkkkkkkkkk.....
.............y..
''')
A('tr_grelot', '''
.....kk..kk.....
....krRkkrRk....
....krrRRrRk....
.....kkrrkk.....
.....kkkkkk.....
...kkwyyyyYkk...
..kwyyyyyyyYYk..
.kwyyyyyyyyYYOk.
.kyyyyyyyyyYYOk.
.kkkkkkkkkkkkkk.
.kyyyykkkkYYYOk.
.kYyyykyykYYOOk.
..kYYYYYYYYOOk..
...kkkkkkkkkk...
.y...........w..
................
''')
A('tr_violon_mini', '''
......kk........
.....kNnk.......
......kNk....y..
......kKk.......
......kKk.......
....kkkKkkk.....
...koonKnnOk....
...konnKnnOk....
....kokKkOk.....
...konkKknOk....
..koonnKnnOOk...
..konnnKnnnOk...
..konnKKKnnOk...
..kOonnKnnOOk...
...kOOOOOOOk..w.
....kkkkkkk.....
''')
A('tr_chausson_danse', '''
......k..k......
.....kpkkpk.....
.....kppppk.....
....kqkkkkqk....
...kqk....kqk...
..kqk......kqk..
.kkkkk....kkkkk.
kPPPPPk..kPPPPPk
kqPPPpk..kqPPPpk
kwqqqpk..kwqqqpk
kqqqqpk..kqqqqpk
kqqqqpk..kqqqqpk
kqqqppk..kqqqppk
.kqqpk....kqqpk.
..kkk......kkk..
...........y..w.
''')
A('tr_billet_or', '''
................
................
................
.kkkkkkkkkkkkkk.
kwyyyyyyyyyyyyYk
kyykkkkyykkkkYYk
.kyyyyyyyyyYYYk.
kyyykYYyyyyyYYOk
kyykyYkyyyyyYYOk
.kyykYyyykkyYYk.
kyyyyyyyyyyyYYOk
kYYYYYYYYYYYYOOk
.kkkkkkkkkkkkkk.
................
.y............w.
................
''')
def tr_balle_jongle():
    g = cv()
    def col(x, y):
        dx, dy = x - 7.5, y - 8.0
        if abs(dx - dy) < 1.4: return 'W'
        c = 'r' if dx < dy else 'b'
        if abs(dx + dy) < 2.4 and c == 'b': c = 'y'
        if abs(dx + dy) < 2.4 and c == 'r': c = 'l'
        d = math.hypot(x - 5.5, y - 6)
        if d > 6.2: c = {'r': 'R', 'b': 'B', 'y': 'Y', 'l': 'v', 'W': 'g'}[c]
        return c
    pt(g, el(7.5, 8.0, 6.3, 6.3), col)
    glint(g, [(4, 4), (5, 4), (4, 5)])
    g = [list(r) for r in done(g)]
    px(g, [(15, 1), (1, 1)], 'y')
    return fin(g)
ART['tr_balle_jongle'] = tr_balle_jongle()
A('tr_chapeau_magicien', '''
............y...
....kkkkkkkky.y.
....kUKKKKKk.yWy
....kKKKKKKk..y.
....kUKKyKKk....
....kKKyyyKk....
....kUKKyKKk....
....krrrrrRk....
....kRRRRRRk....
.kkkkkkkkkkkkkk.
kKUUKKKKKKKKKKKk
.kkkkkkkkkkkkkk.
................
.kkkkkkkkkkkk...
.kKKKKKKKKKkwwk.
.kkkkkkkkkkkkkk.
''')
A('tr_hippocampe_or', '''
.....kkkk.......
....kwyyYk......
...kkyyykYk.....
..kyykkyykk.....
...kkkyyyYk.....
......kyyYkk....
.....kyywyYYk...
....kyyywyYOk...
....kyykwyYOk...
.....kyyyYYk....
......kyyYk.....
.......kyYk.....
...kk..kYYk.....
...kYkkYYk......
....kYYYk.....y.
.....kkk........
''')
A('tr_corail_rose', '''
...k.....k......
..kwk...kwk..k..
..kpk.k.kpk.kwk.
..kpkkqkkpk.kpk.
...kpkpkpkkkpPk.
.k.kpppkpkkpPk..
kwkkppkppppPk...
.kpkkppppPPk....
..kpppppPPk.....
...kkppPPk......
....kpPPk.......
...kkpPPkk......
..kYyyyyYYk.....
..kYYYYYYOk.....
...kkkkkkk...y..
................
''')
A('tr_coffre_pirate', '''
................
..kkkkkkkkkkkk..
.kNnnnnnnnnnNNk.
.kYKKKKKKKKKKYk.
.kYKKKKKKKKKKYk.
.kkkkkkkkkkkkkk.
.kywyyyryyycyYk.
kkyyYyyyyyYyyYkk
kkkkkkkkkkkkkkkk
kYnnnnkyYknnnnYk
kYnnnnkkkknnnNYk
kYnnnnnnnnnnnNYk
kYNNNNNNNNNNNNYk
.kkkkkkkkkkkkkk.
................
.y............w.
''')
A('tr_oeuf_dragon', '''
................
......kkkk......
.....kmwmuk.....
....kmwmuuuk....
....kwmuyuuk....
...kmmuuuuUUk...
...kmyuuUuyUk...
...kmuuuuuuUk...
..kmmuUuyuUUUk..
..kmuuuuuuuUUk..
..kmyuuUuuyUUk..
..kuuuuuuuUUUk..
...kuuUuuUUUk...
....kkUUUUkk....
......kkkk...y..
.w..............
''')
A('tr_ecaille_or', '''
................
.....kkkkkk.....
...kkwyyyyYkk...
..kwyyyyyyyYYk..
.kwyykkkkkkyYYk.
.kyykwyyyyYkYYk.
.kyykyykkyYkYOk.
.kyykykwyYkYYOk.
..kyykyyYkYYOk..
..kyyykYkYYYOk..
...kyyykYYYOk...
....kyyYYYOk....
.....kyYYOk.....
......kYOk......
.......kk....y..
.w..............
''')
A('tr_pierre_feu', '''
.......kk.......
......kwrk......
.....kworRk.....
....kwoorRRk....
...kwooyorRRk...
...kwoyyorRRk...
...koyyyorRRk...
...koywyyrRRk...
...koywwyrRRk...
...kooyyorRRk...
...kroooorRRk...
....krrrRRRk....
.....krrRRk.....
......kRRk......
.y.....kk.....w.
................
''')
A('tr_livre_secret', '''
................
...kkkkkkkkkk...
..kUuuuuuuuUkk..
..kuwuuuuuuuUWk.
..kuuuukyuuuUWk.
..kuuukyyyuuUWk.
..kuuuyywyyuUWk.
..kuuuukyyuuUWk.
..kuuuuykyuuUWk.
..kkkkkkkkYYYk..
..kuuuuuukYwYk..
..kUUUUUUkYYYk..
..kkkkkkkkkkkk..
................
.y...........w..
................
''')
A('tr_plume_encre', '''
............kkk.
...........kWWk.
..........kWwgk.
.........kWwWgk.
........kWwWgk..
.......kWwWgk...
......kWwWgk....
......kWWgk.....
.....kkkkk......
...kkkBkkkkk....
..kgggKgggGk....
..kkkkkkkkkk....
..kBcBBBBBKk....
..kBBBBBBBKk....
...kkkkkkkk..y..
................
''')
A('tr_loupe', '''
................
....kkkkkk......
...kYYYYYYk.....
..kYkkkkkkYk....
.kYkwwcccbkYk...
.kYkwccccbkYk...
.kYkcccccbkYk...
.kYkccccbbkYk...
.kYkcccbbbkYk...
..kYkkkkkkYk....
...kYYYYYYk.....
....kkkkkkNk....
..........kNk...
...........kNk..
............kk..
.............w..
''')

# ---------------------------------------------------------------- new characters npc_* (16x16)
BALL = lambda c, C: ['.kk.', 'kw' + c + 'k', 'k' + c + C + 'k', '.kk.']
A('npc_acrobate', '''
.k....kkkk....k.
knk..kKUKKk..kNk
knk.kKUKKKKk.kNk
knkkKUKKKKKKkkNk
knkKKKKKKKKKKkNk
knkKnnnnnnnnKkNk
knknnkwnnkwnnkNk
knknnkknnkknnkNk
knknpnnNNnnpnkNk
knk.kknnnnkk.kNk
.knkkccyycBkkNk.
..kkcyyyyyBBkk..
...kccyccyBBk...
...kcccccBBBk...
....kqqkkqPk....
....kPPkkPPk....
''')
ART['npc_jongleuse'] = over(fin([list(r) for r in '''
................
.....kkkkkk.....
....kKUKKKKk....
...kKUKKKKKKk...
.kkKKKKKKKKKKkk.
kykKKsssssKKKkyk
kKkKskwsskwsKkKk
kKkKskksskksKkKk
kKkKpssSSsspKkKk
.kkKKkSSSSkKKkk.
..kkWwWwWwWgkk..
.ksk7y7y7y7Ukkk.
..kky7y7y7yUkSk.
...k7y7y7y7Uk...
....kPPkkPPk....
....kyykkyYk....
'''.replace('7', 'u').strip().split('\n')]), [(0, 0, BALL('r', 'R')), (12, 0, BALL('b', 'B')), (12, 9, BALL('l', 'v'))])
A('npc_presentateur', '''
....kkkkkkkk....
....kKUKKKKk....
....kUKKKKKk....
....krrrrrRk....
..kkkkkkkkkkkk..
..kNsssssssSNk..
..kNskwsskwsNk..
..kNskksskksNk..
..kNpkNNNNkpNk..
...kksSSSSskk...
...krrWkkWRRk...
..krrrkWWkRRRk..
.ksrrykWWkyRRSk.
.kkrrrrkkrRRRkk.
..krrkKKkKKkRRk.
..kkk.kkkkkk.kk.
''')
A('npc_bibliothecaire', '''
......kkkk......
.....knnNNk.ky..
....kNnNNNNkyk..
...kNnNNNNNNkk..
..kNNNNNNNNNNk..
..kNYYeeeeYYNk..
..kYkwYYYkwYYk..
..kNYkkeekkYNk..
..kNpeeEEeepNk..
..kNNkEEEEkNNk..
...kvvWWWWvVk...
..kvvvvvvvvVVk..
..kekvvvvvvVkEk.
...kuuuuuuUUk...
...kuuuuuUUUk...
....kNNkkNNk....
''')
ART['npc_bibliothecaire'] = over(ART['npc_bibliothecaire'], [(5, 10, ['kkkkkk', 'kryyRk', 'krrrRk', 'kWWWgk', 'kkkkkk'])])
A('npc_inspectrice', '''
......kkkk......
....kknEnEkk....
...knEnEnEnEk...
..knEnEnEnEnNk..
.kkkkkkkkkkkkkk.
..kRRsssssRRRk..
..kRskwsskwsRk..
..kRskksskksRk..
..kRpssSSsspRk..
..kRRkSSSSkRRk..
...kkeNeeNEkk...
..kekeeyyeEkk...
..kskNNNNNNk....
...keeeeeEEk....
....kGGkkGGk....
....kNNkkNNk....
''')
ART['npc_inspectrice'] = over(ART['npc_inspectrice'], [(9, 8, ['..kkk..', '.kYYYk.', 'kYwccYk', 'kYcccYk', 'kYccbYk', '.kYYYk.', '..kSk..', '...k...'][:8])])
A('npc_jardinier', '''
................
......kkkk......
.....kyyyYk.....
....kyyyyYYk....
.kkkkrrrrRRkkkk.
kyyyyyyyyyyyYYYk
.kkkkkkkkkkkkkk.
..kOskwsskwsOk..
..kOskksskksOk..
..kOpoooooopOk..
...kkoOOOOokk...
..klkkbbbbkklk..
..kskbbyybBkSk..
...kbbbbbBBk....
....kBBkkBBk....
....kNNkkNNk....
''')
ART['npc_jardinier'] = over(ART['npc_jardinier'], [(11, 10, ['.kpk.', 'kpypk', '.kpkk', 'kkvlk', 'kOOOk', '.kOk.'])])
A('npc_pirate', '''
................
.kk...kkkk...kk.
kKUk.kKKKKk.kKKk
kKKUkKKyyKKkKKKk
.kKKKKKKKKKKKKk.
..kYYYYYYYYYYk..
..kNekweekweNk..
..kNekkeekkeNk..
..kNpeeEEeepNk..
..kNNkEEEEkNNk..
..kNkwwwwwwkNk..
..kekrrrrrrkEk..
..kekwwwwwgkEk..
...kkyyyyyYkk...
....kBBkkBBk....
....kNNkkNNk....
''')
A('npc_otarie', '''
......kkkk......
.....krrwbk.....
.....kRrbBk.....
......kkkk......
.....kkkkkk.....
....kggGGGGk....
...kgGGGGGGKk...
..kgGkwGGkwGKk..
..kgGkkGGkkGKk..
..kgpgWkkWgpKk..
...kggWWWWGKk...
...kggggGGGKk...
kgGkgWWgggGGKkGk
.kkkgWWgggGGKkk.
.kkkggggGGGKKkk.
kGGkkkkkkkkkkGGk
''')
def elephanteau():
    g = cv()
    pt(g, rc(11, 11, 13, 14), lambda x, y: 'G')
    pt(g, el(10, 9.2, 5.2, 3.9), lambda x, y: 'g' if y < 9 and x < 12 else 'G')
    fl(g, {(x, y) for x, y in el(10, 9.2, 5.2, 3.9) if y <= 9 and x >= 8}, lambda x, y: 'r' if y < 9 else 'y')
    for x in range(8, 16):
        if g[9][x] == 'y' and x % 2: g[9][x] = 'Y'
    px(g, [(11, 7), (12, 7)], 'y'); px(g, [(11, 8)], 'Y')
    pt(g, rc(5, 11, 7, 14), lambda x, y: 'g' if x < 7 else 'G')
    pt(g, el(5.5, 6.8, 3.4, 3.4), lambda x, y: 'g' if x + y < 12 else 'G')
    pt(g, {(1, 3), (2, 3), (1, 4), (1, 5), (2, 5), (1, 6), (2, 6), (2, 7), (3, 7), (2, 8), (3, 8), (3, 9)}, lambda x, y: 'g' if x < 2 or y < 5 else 'G')
    g[4][2] = '.'
    pt(g, el(7.6, 7.2, 1.8, 2.4), lambda x, y: 'q' if x < 8 else 'p')
    px(g, [(4, 6)], 'k'); px(g, [(3, 5)], 'w'); px(g, [(4, 8)], 'p')
    pt(g, {(5, 1), (5, 2), (6, 2)}, lambda x, y: 'p' if y == 1 else 'u')
    px(g, [(15, 9)], 'k')
    return done(g)
ART['npc_elephanteau'] = elephanteau()
A('npc_dauphin', '''
................
......kkkk......
....kkbbbbkk....
...kcbbbbbbBk...
..kccbkwbbbBBk..
.kkcbbkkbbbBBkk.
kWWkbbbbbbbBBkBk
kWWWkpbbbbbBBkk.
.kkWWWWbbbBBk...
...kWWWWbbBBk...
....kkWWbBBkk...
......kWbBk.....
......kbBBk.....
.....kbBkBBk....
....kbBk.kBBk...
....kkk...kkk...
''')
A('npc_hippocampe', '''
......kkk.......
.....kpuuk......
....kpuuuUk.....
.kkkkuuwkuUk....
kuuuuuukkuUk....
.kkkkkuuuUk.....
......kuuUkkk...
.....kumuUkpPk..
....kumuuUkpk...
....kmmuuUPk....
.....kmuuUk.....
......kuuUk.....
.......kuUk.....
...kk..kUUk.....
...kUkkUUk......
....kUUUk.......
''')
A('npc_meduse', '''
................
.....kkkkkk.....
...kkqwqqqpkk...
..kqwqqqqqqppk..
.kqwqqqqqqqqpPk.
.kqqqkwqqkwqpPk.
.kqqqkkqqkkqpPk.
.kqpqqqkkqqpPPk.
.kpppppppppPPPk.
.kkPkkPkkPkkPkk.
..kuk.kmk.kuk...
..kuk.kmk..kuk..
...kuk.kmk.kuk..
...kuk.kmk.kuk..
..kuk..kmk..kk..
..kk....kk......
''')
A('npc_poisson', '''
................
................
.......kkk......
......koOOk.....
....kkkkOkkk....
...koowkookkk.kk
..kowwkoooWookok
.kooowkoooWOOkOk
.kWoooooooWOOOOk
.kooookkoooWOkOk
..kooooooooWkkok
...kooooooOkk.kk
....kkkOkkkk....
......kOk.......
.......k........
................
''')
def baleine():
    g = cv()
    pt(g, poly([(11, 10), (15.6, 3.5), (15.6, 8.5), (13, 11)]) | poly([(11.5, 9), (12.5, 3.2), (14.5, 5.5)]), lambda x, y: 'b' if x < 14 else 'B')
    body = el(7.0, 10.0, 7.3, 4.6)
    pt(g, body, lambda x, y: 'c' if (x - 7) / 7.3 + (y - 10) / 4.6 < -1.0 else ('b' if (x - 7) / 7.3 + (y - 10) / 4.6 < 0.55 else 'B'))
    fl(g, {(x, y) for x, y in body if y >= 11 and x <= 10 and ((x - 7) / 7.3) ** 2 + ((y - 10) / 4.6) ** 2 <= 0.82}, lambda x, y: 'W' if y % 2 else 'm')
    px(g, [(3, 9)], 'k'); px(g, [(3, 8)], 'w'); px(g, [(2, 10)], 'p'); px(g, [(5, 11), (6, 11)], 'p')
    px(g, [(1, 11), (2, 11), (3, 11), (4, 11)], 'k')
    pt(g, poly([(6, 11), (9.5, 12), (7, 14)]), 'B')
    for x, y in ((4, 4), (5, 3), (3, 3), (6, 2), (2, 2), (5, 1), (3, 1), (4, 2)): g[y][x] = 'c'
    g[1][4] = 'w'; g[0][2] = 'c'; g[0][6] = 'c'
    return done(g)
ART['npc_baleine'] = baleine()
A('npc_dragonne', '''
..kk........kk..
..kYk.kkkk.kYk..
...kYkllllkYk...
k..kllllllllk..k
kqklllllllllvkqk
kqkllkllllklvkPk
kqklklkllklkvkPk
kqklpleeeelpvkPk
kqpkveVeeVevkpPk
kqpkvkkkkkkvkpPk
.kpkveeeeeevkpk.
..kvvEEEEEEvVk..
..kvleeeeeeVVk..
..kvvEEEEEEVVkkk
..kvkkeeeekkVkvk
.kvvk.kkkk.kVVk.
''')
A('npc_salamandre', '''
.....kkkkk......
....korrroRk....
...kwkrrrkwk....
...kkkrrrRkk....
..k..krpprk..k..
.krk.kryrRk.krk.
.kRrkkrrrRkkrRk.
..kkrrryrRRkkk..
....krrrrRk.....
..k.kryrrRk.k...
.krkkrrryRkkrk..
.kRrkrrrrRkrRk..
..kk.krrRRkkk...
......krRk......
......kkrRkkk...
.......kkkoyk...
''')
def phenix():
    g = cv()
    for side in (-1, 1):
        wing = poly([(7.5 + side * 1.5, 10), (7.5 + side * 7.9, 0.5), (7.5 + side * 7.9, 6), (7.5 + side * 4.5, 12)])
        pt(g, wing, lambda x, y: 'r' if abs(x - 7.5) > 5.5 else ('o' if abs(x - 7.5) > 3.5 else 'y'))
    tail = poly([(5, 12), (3, 15.6), (7.5, 14), (12, 15.6), (10, 12)])
    pt(g, tail, lambda x, y: 'r' if y > 14 else ('o' if y > 13 else 'y'))
    pt(g, el(7.5, 9.6, 3.0, 3.4), lambda x, y: 'y' if abs(x - 7.5) < 1.5 and y > 8 else ('o' if x < 9 else 'O'))
    pt(g, {(7, 0), (6, 1), (7, 1), (8, 1), (9, 0), (9, 1), (5, 0)}, lambda x, y: 'y' if y == 0 else 'o')
    pt(g, el(7.5, 4.6, 2.8, 2.5), lambda x, y: 'o' if x + y < 13 else 'O')
    px(g, [(6, 4), (9, 4)], 'k'); px(g, [(6, 3)], 'w'); px(g, [(9, 3)], 'w')
    pt(g, {(7, 6), (8, 6)}, 'y')
    px(g, [(5, 5), (10, 5)], 'p')
    return done(g)
ART['npc_phenix'] = phenix()
A('npc_livre', '''
................
..kkkkkkkkkkkkk.
..kUmmuuuuuukWk.
..kyuuuyyuuukgk.
..kUuuuuuuuukWk.
..kUukwuukwukgk.
..kUukkuukkukWk.
..kUpuuuuuupkgk.
..kUuukuukuukWk.
..kUuuukkuuukgk.
..kyuuuuuuuukWk.
..kUUUUUUUUUkgk.
..kkkkkkkkkkkkk.
....kNk..kNk.kpk
....kNk..kNk.kpk
...kkkk.kkkk.kk.
''')
A('npc_souris', '''
.kkkk......kkkk.
kgqqgk....kgqqgk
kqqqgkkkkkkgqqqk
kgqqkggggggkqqGk
.kkggggggggggkk.
..kgYYggggYYgk..
..kYkwYYYYkwYk..
..kYkkYggYkkYk..
..kgYYgppgYYgk..
..kgqggwwggqGk..
...kkggggggkk...
...kgrrkkrrGk...
..kgkWWWWWWkGk..
..kqkWWWWWgkqk.k
...kgggggggGkkGk
...kkqkkkkqkkkk.
''')
A('npc_panda', '''
................
.kkk........kkk.
kKUKkkkkkkkkKKKk
kKKkWwWWWWWWkKKk
.kkWwWWWWWWWgkk.
.kWWKKWWWWKKWgk.
.kWKwkWWWWkwKgk.
.kWKKKWkkWKKKgk.
.kWpWWWWWWWWpgk.
..kWWWkkkkWWgk..
..kkKKKKKKKKkk..
.kKKkWWWWWWkKKk.
.kKKkWWWWWgkKKk.
..kkWWWWWWggkk..
...kKKkkkkKKk...
...kkkk..kkkk...
''')

# ---------------------------------------------------------------- landmarks lm_* (32x32 = 2x2 tiles, base on bottom row)
L = 32
def E32(cx, cy, rx, ry): return el(cx, cy, rx, ry, L)
def P32(pts): return poly(pts, L)
def flowers(g, pts):
    for x, y, c in pts:
        st(g, x - 1, y - 1, ['.' + c + '.', c + 'y' + c, '.' + c + '.'])

def lm_big_tree():
    g = cv(L)
    trunk = P32([(5, 31.5), (9, 29.5), (11, 26), (11.5, 16), (20.5, 16), (21, 26), (23, 29.5), (27, 31.5)])
    pt(g, trunk, lambda x, y: 'E' if x < 13 else ('n' if x < 19 else 'N'))
    for x, y in ((13, 20), (13, 21), (18, 18), (12, 25), (19, 23), (19, 24), (9, 30), (22, 30), (24, 31)): g[y][x] = 'N'
    door = E32(16, 25.2, 3.2, 3.2) | rc(13, 25, 19, 31)
    pt(g, door, lambda x, y: 'r' if x < 17 else 'R')
    for y in range(23, 31): g[y][16] = 'R'
    px(g, [(18, 28)], 'y'); px(g, [(14, 24)], 'p')
    pt(g, E32(16, 19.5, 1.6, 1.4), lambda x, y: 'y' if x < 17 else 'Y')
    blobs = [(6.5, 14, 6, 5), (25.5, 14, 6, 5), (16, 12, 12, 7), (10, 6.5, 7.5, 6), (22, 6.5, 7.5, 6), (16, 4.5, 6.5, 4.5)]
    for cx, cy, rx, ry in blobs:
        pt(g, E32(cx, cy, rx, ry), sph(cx, cy, max(rx, ry), ['l', 'l', 'v', 'v', 'V', 'D'], 0.55))
    for x, y in ((8, 5), (12, 3), (20, 4), (25, 8), (5, 13), (14, 10), (19, 13), (27, 14), (10, 14), (23, 11), (16, 7), (3, 15)):
        if g[y][x] not in '.k': g[y][x] = 'q'
        if g[y + 1][x] not in '.k': g[y + 1][x] = 'p'
    for x, y in ((9, 4), (13, 2), (7, 12), (17, 6)):
        if g[y][x] not in '.k': g[y][x] = 'w'
    flowers(g, [(4, 30, 'p'), (28, 30, 'w')])
    return done(g)
ART['lm_big_tree'] = lm_big_tree()

def lm_mushroom_house():
    g = cv(L)
    stem = P32([(8.5, 31.5), (10, 16), (22, 16), (23.5, 31.5)])
    pt(g, stem, lambda x, y: 'W' if x < 13 else ('e' if x < 20 else 'E'))
    door = E32(16, 24, 3.2, 3.2) | rc(13, 24, 19, 31)
    pt(g, door, lambda x, y: 'n' if x not in (14, 17) else 'N')
    px(g, [(18, 27)], 'y')
    for cx in (11.5, 21.5):
        pt(g, E32(cx, 21, 1.8, 1.8), lambda x, y: 'y' if (x + y) % 3 else 'w')
    cap = E32(16, 13, 15.5, 11.5) & {(x, y) for x in range(L) for y in range(L) if y <= 15}
    pt(g, cap, sph(16, 13, 15, ['p', 'r', 'r', 'r', 'R', 'R'], 0.5))
    pt(g, E32(16, 16, 14, 2.2) - cap, lambda x, y: 'e' if x < 20 else 'E')
    for cx, cy, r in ((9, 8, 2.4), (17, 5, 2.0), (24, 10, 2.6), (14, 12, 1.6), (4, 13, 1.4), (28, 14, 1.3), (21, 13, 1.2)):
        fl(g, E32(cx, cy, r, r * 0.9) & cap, lambda x, y, cx=cx, cy=cy: 'w' if x < cx and y < cy else 'W')
    chim = rc(22, 0, 24, 4)
    pt(g, chim, lambda x, y: 'n' if x < 24 else 'N')
    px(g, [(22, 0), (23, 0), (24, 0)], 'E')
    flowers(g, [(6, 30, 'p'), (26, 30, 'u'), (4, 28, 'w')])
    for x, y in ((5, 6),): g[y][x] = 'w'
    return done(g)
ART['lm_mushroom_house'] = lm_mushroom_house()

def lm_swan_fountain():
    g = cv(L)
    pt(g, E32(16, 25.5, 15.5, 6), lambda x, y: 'W' if y < 26 else ('g' if x < 24 else 'G'))
    pt(g, E32(16, 23.5, 15.5, 6), lambda x, y: 'w' if y < 21 else 'W')
    water = E32(16, 23.5, 12.5, 4.2)
    fl(g, water, lambda x, y: 'B' if y < 21 else ('c' if (x + y * 3) % 11 == 0 else 'b'))
    for x, y in ((8, 23), (9, 23), (22, 25), (23, 25), (12, 26), (19, 21), (20, 21)): g[y][x] = 'c'
    # swan statue
    pt(g, E32(17, 21, 5.5, 3), lambda x, y: 'W' if x < 19 and y < 22 else 'g')
    pt(g, P32([(19, 16), (23.5, 18), (23, 21), (19, 21)]), lambda x, y: 'W' if y < 19 else 'g')
    neck = set()
    for i in range(41):
        t = i / 40
        cx, cy = 15.6 + 2.2 * math.sin(t * math.pi * 1.15), 20 - 11 * t
        neck |= {(x, y) for x, y in E32(cx, cy, 1.1, 1.1)}
    pt(g, neck, lambda x, y: 'W' if x < 16 else 'g')
    head = E32(15, 8.2, 2.4, 1.8)
    pt(g, head, lambda x, y: 'W' if x < 16 else 'g')
    px(g, [(12, 8), (11, 8), (11, 9)], 'o'); g[8][10] = 'k'; g[9][10] = 'k'
    px(g, [(14, 7)], 'k')
    px(g, [(16, 21), (17, 21), (18, 21), (16, 20)], 'g')
    # water jets from the beak and from the rim
    for x, y in ((9, 9), (8, 9), (7, 10), (6, 11), (5, 12), (5, 13), (4, 14), (4, 15), (5, 16), (5, 17)):
        g[y][x] = 'c'
    for x, y in ((8, 8), (6, 10), (4, 13), (4, 16)): g[y][x] = 'w'
    for x, y in ((25, 13), (26, 14), (27, 16), (27, 17), (26, 19)): g[y][x] = 'c'
    g = [list(r) for r in done(g)]
    return fin(g)
ART['lm_swan_fountain'] = lm_swan_fountain()

def lm_crystal_tower():
    g = cv(L)
    pt(g, E32(16, 28.5, 14, 3.2), lambda x, y: 'g' if y < 28 and x < 20 else 'G')
    def facet(cols, x0, x1):
        w = x1 - x0
        def f(x, y):
            t = (x - x0) / max(1, w)
            return cols[min(len(cols) - 1, int(t * len(cols)))]
        return f
    left = P32([(6.5, 9), (10.5, 15), (10.5, 29), (2.5, 29), (2.5, 15)])
    pt(g, left, facet(['m', 'm', 'u', 'u', 'U'], 2, 10))
    right = P32([(25.5, 11), (29.5, 16), (29.5, 29), (21.5, 29), (21.5, 16)])
    pt(g, right, facet(['q', 'q', 'p', 'p', 'P'], 21, 29))
    main = P32([(16, 0), (22, 8), (22, 28.5), (10, 28.5), (10, 8)])
    pt(g, main, facet(['w', 'c', 'c', 'c', 'c', 'b', 'b', 'B'], 10, 21))
    for y in range(8, 28):
        g[y][16] = 'm' if g[y][16] not in '.k' else g[y][16]
    for x, y in ((12, 6), (13, 5), (14, 3), (15, 2)): g[y][x] = 'w'
    door = E32(16, 24, 2.6, 2.6) | rc(14, 24, 18, 28)
    pt(g, door, lambda x, y: 'U' if x < 17 else 'K')
    px(g, [(16, 23), (15, 25)], 'm')
    for cx, cy in ((16, 11), (16, 17)):
        pt(g, {(cx, cy), (cx - 1, cy), (cx, cy - 1), (cx - 1, cy - 1)}, 'y')
    for x, y in ((4, 16), (4, 17), (23, 17), (23, 18)): g[y][x] = 'w'
    g = [list(r) for r in done(g)]
    for x, y in ((2, 3), (28, 5), (7, 1)):
        for a, b in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
            g[y + b][x + a] = 'w' if (a, b) == (0, 0) else 'c'
    return fin(g)
ART['lm_crystal_tower'] = lm_crystal_tower()

def lm_cake_castle():
    g = cv(L)
    def tier(x0, y0, x1, y1, body, shade):
        pt(g, rc(x0, y0, x1, y1), lambda x, y: body if x < x1 - 2 else shade)
        for x in range(x0, x1 + 1):
            g[y0][x] = 'W'; g[y0 + 1][x] = 'W' if (x * 7 + y0) % 5 else body
            if (x * 3 + y0) % 4 == 0 and y0 + 2 <= y1: g[y0 + 2][x] = 'W'
        g[y0][x1] = 'g'
    # side turrets with ice-cream-cone roofs
    for tx in (1, 26):
        pt(g, rc(tx, 14, tx + 4, 30), lambda x, y, tx=tx: 'm' if x < tx + 3 else 'u')
        pt(g, P32([(tx + 2.5, 5), (tx + 5.5, 14), (tx - 0.5, 14)]), lambda x, y: 'e' if (x + y) % 3 else 'E')
        pt(g, E32(tx + 2.5, 5.5, 2, 1.6), 'q')
        g[3][tx + 2] = 'r'
        pt(g, rc(tx + 2, 18, tx + 2, 20), 'y')
    tier(4, 21, 27, 30, 'q', 'p')
    tier(8, 13, 23, 21, 'm', 'u')
    tier(11, 6, 20, 13, 'q', 'p')
    for x in range(4, 28): g[31][x] = 'k'
    door = E32(15.5, 26, 2.5, 2.5) | rc(13, 26, 18, 30)
    pt(g, door, lambda x, y: 'n' if x < 17 else 'N')
    px(g, [(17, 28)], 'y')
    for cx in (11, 20):
        pt(g, E32(cx, 17.5, 1.3, 1.3), 'y')
    for x, y, c in ((6, 25, 'c'), (9, 28, 'y'), (22, 25, 'u'), (25, 28, 'c'), (10, 18, 'p'), (21, 19, 'c'), (13, 9, 'y'), (18, 10, 'c'), (24, 27, 'y'), (7, 29, 'u')):
        g[y][x] = c
    # candles and cherry on top
    for cx in (13, 18):
        pt(g, rc(cx, 3, cx, 5), 'c')
        g[2][cx] = 'y'; g[1][cx] = 'o'
    pt(g, E32(15.5, 4.5, 1.8, 1.6), 'r'); g[3][15] = 'w'
    return done(g)
ART['lm_cake_castle'] = lm_cake_castle()

def lm_fountain_big():
    g = cv(L)
    pt(g, E32(16, 26, 15.5, 5.6), lambda x, y: 'W' if y < 26 else ('g' if x < 24 else 'G'))
    pt(g, E32(16, 24, 15.5, 5.6), lambda x, y: 'w' if y < 21 else 'W')
    fl(g, E32(16, 24, 12.5, 3.8), lambda x, y: 'B' if y < 22 else 'b')
    for x, y in ((7, 24), (8, 24), (23, 25), (24, 25), (11, 26), (20, 22)): g[y][x] = 'c'
    pt(g, rc(14, 13, 17, 23), lambda x, y: 'W' if x < 16 else 'g')
    px(g, [(14, 18), (15, 18), (16, 18), (17, 18)], 'y')
    pt(g, E32(16, 14, 8.5, 2.6), lambda x, y: 'W' if y < 14 else ('g' if x < 21 else 'G'))
    fl(g, E32(16, 13, 6.5, 1.5), 'b')
    g[13][12] = 'c'; g[13][19] = 'c'
    pt(g, rc(15, 7, 16, 12), lambda x, y: 'W' if x < 16 else 'g')
    pt(g, E32(15.5, 7.5, 3.5, 1.3), lambda x, y: 'W' if x < 16 else 'g')
    pt(g, E32(15.5, 4.5, 1.4, 1.6), 'y')
    g[4][15] = 'w'
    # water spray
    for x, y in ((14, 1), (13, 0), (17, 1), (18, 0), (16, 0), (15, 0)): g[y][x] = 'c'
    for x, y in ((12, 1), (11, 2), (19, 1), (20, 2)): g[y][x] = 'w'
    for x, y in ((10, 3), (9, 5), (21, 3), (22, 5), (6, 14), (5, 15), (5, 17), (26, 14), (27, 15), (27, 17), (7, 13), (25, 13)): g[y][x] = 'c'
    for x, y in ((9, 4), (22, 4), (6, 16), (26, 16)): g[y][x] = 'w'
    return fin(g)
ART['lm_fountain_big'] = lm_fountain_big()

def lm_lighthouse():
    g = cv(L)
    rocks = E32(10, 28.5, 9, 3.5) | E32(22, 29, 9, 3) | E32(16, 27.5, 7, 3)
    pt(g, rocks, lambda x, y: 'g' if (x - 16) + (y - 27) * 2 < 0 else 'G')
    for x, y in ((5, 28), (6, 27), (24, 27), (9, 30)): g[y][x] = 'W'
    tower = P32([(10.5, 28), (12, 10), (20, 10), (21.5, 28)])
    def tcol(x, y):
        red = ((y - 10) // 4) % 2 == 0
        if x >= 18: return 'R' if red else 'g'
        if x <= 12: return 'p' if red else 'w'
        return 'r' if red else 'W'
    pt(g, tower, tcol)
    door = E32(16, 24.5, 2, 2) | rc(14, 25, 17, 28)
    pt(g, door, lambda x, y: 'n' if x < 17 else 'N')
    px(g, [(16, 26)], 'y')
    pt(g, rc(15, 15, 16, 16), 'c'); g[15][15] = 'w'
    pt(g, rc(9, 9, 22, 10), lambda x, y: 'K' if y == 10 else 'G')
    lamp = rc(12, 4, 19, 8)
    pt(g, lamp, lambda x, y: 'K' if x in (12, 19) else ('w' if 14 <= x <= 17 and 5 <= y <= 7 else 'y'))
    pt(g, P32([(16, 0), (21.5, 4.5), (10.5, 4.5)]), lambda x, y: 'r' if x < 17 else 'R')
    g[1][15] = 'p'
    g = [list(r) for r in done(g)]
    # light rays (soft, no outline)
    for x, y in ((8, 6), (6, 6), (4, 6), (2, 6), (8, 4), (5, 3), (8, 8), (5, 9), (23, 6), (25, 6), (27, 6), (29, 6), (23, 4), (26, 3), (23, 8), (26, 9)):
        g[y][x] = 'y'
    for x, y in ((9, 6), (22, 6)): g[y][x] = 'w'
    return fin(g)
ART['lm_lighthouse'] = lm_lighthouse()

def lm_cloud_palace():
    g = cv(L)
    for tx in (3, 23):
        pt(g, rc(tx, 11, tx + 5, 25), lambda x, y, tx=tx: 'W' if x < tx + 4 else 'g')
        pt(g, P32([(tx + 3, 3), (tx + 7, 11.5), (tx - 1, 11.5)]), lambda x, y, tx=tx: 'y' if x < tx + 3 else 'Y')
        g[2][tx + 3] = 'k'; g[1][tx + 3] = 'k'
        px(g, [(tx + 4, 1), (tx + 5, 1), (tx + 4, 2)], 'p')
        pt(g, E32(tx + 2.5, 16.5, 1.2, 1.8), 'c')
    pt(g, rc(8, 12, 23, 25), lambda x, y: 'W' if x < 20 else 'g')
    for x in range(8, 24):
        g[12][x] = 'y' if x % 2 else 'Y'
    pt(g, E32(15.5, 9, 4.6, 4.2) & {(x, y) for x in range(L) for y in range(L) if y <= 11}, sph(15.5, 9, 4.6, ['w', 'y', 'y', 'Y', 'O']))
    pt(g, rc(15, 2, 16, 4), 'y'); g[1][15] = 'w'; g[1][16] = 'y'; g[0][15] = 'k'
    door = E32(15.5, 19, 2.6, 2.6) | rc(13, 19, 18, 25)
    pt(g, door, lambda x, y: 'u' if x < 17 else 'U')
    for cx in (10.5, 20.5):
        pt(g, E32(cx, 16, 1.2, 1.8), 'c')
    clouds = [(4, 27, 5, 3.5), (27, 27, 5, 3.5), (11, 28.5, 7, 3.2), (21, 28.5, 7, 3.2), (16, 26.5, 6, 3)]
    for cx, cy, rx, ry in clouds:
        pt(g, E32(cx, cy, rx, ry), sph(cx, cy, rx, ['w', 'W', 'W', 'm', 'g'], 0.5))
    for x, y in ((2, 8), (29, 7), (12, 3), (20, 4)):
        g[y][x] = 'y'
    return done(g)
ART['lm_cloud_palace'] = lm_cloud_palace()

def lm_bandstand():
    g = cv(L)
    pt(g, E32(16, 27.2, 15.5, 4.4), lambda x, y: 'W' if y < 27 else ('g' if x < 24 else 'G'))
    pt(g, E32(16, 25.0, 15.5, 4.4), lambda x, y: 'e' if (x + 2 * y) % 5 else 'E')
    for x, y in ((6, 29), (12, 30), (19, 30), (25, 29)): g[y][x] = 'G'
    for cx in (3, 10, 20, 27):
        pt(g, rc(cx, 12, cx + 1, 25), lambda x, y, cx=cx: 'W' if x == cx else 'g')
    # front railing between the columns
    rail = rc(5, 20, 9, 20) | rc(12, 20, 19, 20) | rc(22, 20, 26, 20)
    pt(g, rail, 'W')
    for x in list(range(5, 10, 2)) + list(range(13, 20, 2)) + list(range(22, 27, 2)):
        g[21][x] = 'W'; g[22][x] = 'g'
        g[21][x + 1] = 'k' if g[21][x + 1] == '.' else g[21][x + 1]
    roof = P32([(16, 1), (31.5, 11), (0.5, 11)])
    pt(g, roof, lambda x, y: ('r' if ((x - 16) // 3) % 2 else 'W') if x < 22 else ('R' if ((x - 16) // 3) % 2 else 'g'))
    for x in range(1, 31):
        g[11][x] = 'y' if x % 2 else 'Y'
    for x in range(1, 31, 3):
        g[12][x] = 'y'; g[12][x + 1] = 'y'
        if g[13][x] == '.': g[13][x] = 'k'
        if g[13][x + 1] == '.': g[13][x + 1] = 'k'
    pt(g, rc(15, 0, 16, 1), 'y')
    g = [list(r) for r in done(g)]
    for x, y in ((13, 15), (13, 16), (13, 17), (14, 15), (12, 17)): g[y][x] = 'P'
    for x, y in ((18, 14), (18, 15), (18, 16), (19, 14), (17, 16)): g[y][x] = 'U'
    return fin(g)
ART['lm_bandstand'] = lm_bandstand()

def lm_carousel():
    g = cv(L)
    pt(g, E32(16, 27.5, 15.5, 4), lambda x, y: 'y' if y < 27 else ('Y' if (x // 2) % 2 else 'r'))
    pt(g, E32(16, 25.5, 15.5, 4), lambda x, y: 'W' if y < 25 else 'g')
    pt(g, rc(15, 10, 16, 25), lambda x, y: 'y' if x == 15 else 'Y')
    for px_, top in ((6, 12), (25, 12)):
        pt(g, rc(px_, top, px_, 26), 'y')
    def horse(x0, y0, body, mane, flip=False):
        H = ['.kk.......', 'k' + mane + 'Wk......', 'kWkwk.....', '.kWWkkkkk.', '..kWWWWWWk', '..kWkkkWk.', '..kk...kk.']
        H = [r.replace('W', body) for r in H]
        if flip: H = [r[::-1] for r in H]
        sub = cv(L)
        st(sub, x0, y0, H)
        for y in range(L):
            for x in range(L):
                if sub[y][x] != '.': g[y][x] = sub[y][x]
    horse(1, 15, 'W', 'p')
    horse(21, 16, 'W', 'u', True)
    horse(11, 19, 'q', 'c')
    roof = P32([(16, 0.5), (31.5, 9.5), (0.5, 9.5)])
    def rcol(x, y):
        a = math.atan2(x + 0.5 - 16, y + 0.5)
        s = int((a + 1.6) * 6) % 2
        if x >= 22: return 'R' if s else 'g'
        return 'r' if s else 'W'
    pt(g, roof, rcol)
    for x in range(1, 31):
        g[10][x] = 'y' if (x // 2) % 2 else 'r'
        g[11][x] = 'k' if g[11][x] == '.' else g[11][x]
    for x in range(2, 30, 3):
        g[11][x] = 'y'; g[12][x] = 'k'
    g[0][16] = 'k'; g[1][16] = 'k'
    for x, y in ((17, 0), (18, 0), (17, 1)): g[y][x] = 'p'
    return done(g)
ART['lm_carousel'] = lm_carousel()

def lm_reef_arch():
    g = cv(L)
    rock = (E32(16, 21, 15.5, 13) - E32(16, 28, 7, 9.5)) & {(x, y) for x in range(L) for y in range(L) if y <= 31}
    pt(g, rock, lambda x, y: 'm' if (x - 16) / 15 + (y - 21) / 13 < -0.75 else ('u' if (x - 16) / 15 + (y - 21) / 13 < 0.35 else 'U'))
    for x, y in ((5, 16), (6, 17), (24, 14), (25, 15), (10, 12), (21, 10), (27, 22), (4, 24), (11, 17)): g[y][x] = 'U'
    # corals on top
    for cx, cols in ((8, 'p'), (23, 'o')):
        st(g, cx - 3, 2, ['k.....k', cols + 'k...k' + cols, 'k' + cols + 'k.k' + cols + 'k', '.k' + cols + 'k' + cols + 'k.', '..k' + cols + 'k..', '..k' + cols + 'k..'])
    for x, y in ((7, 8), (8, 8), (8, 7), (22, 7), (23, 7), (23, 8)): pass
    pt(g, E32(15.5, 7.5, 3.6, 2.6), lambda x, y: 'y' if (x + y) % 2 else 'Y')
    for x in range(13, 19): g[10][x] = 'k' if g[10][x] == '.' else g[10][x]
    for x, y, c in ((4, 18, 'q'), (28, 17, 'q'), (5, 27, 'o'), (27, 28, 'c'), (12, 12, 'w'), (20, 13, 'w')):
        pt(g, {(x, y), (x + 1, y), (x, y + 1), (x + 1, y + 1)}, c)
    for sx in (2, 29):
        for y in range(18, 31):
            g[y][sx + (1 if (y // 2) % 2 else 0)] = 'v'
    g = [list(r) for r in done(g)]
    for x, y in ((14, 1), (17, 0), (15, 3)):
        g[y][x] = 'c'
    return fin(g)
ART['lm_reef_arch'] = lm_reef_arch()

def lm_volcano():
    g = cv(L)
    cone = P32([(0.5, 31.5), (10.5, 9), (21.5, 9), (31.5, 31.5)])
    def ccol(x, y):
        t = (x - 16) / max(1, (y - 9) * 0.68 + 5.5)
        c = 'o' if t < -0.45 else ('O' if t < 0.45 else 'n')
        if (x * 7 + y * 3) % 23 == 0 and c == 'O': c = 'o'
        return c
    pt(g, cone, ccol)
    for x in range(1, 31):
        for y in range(28, 31):
            if g[y][x] not in '.k' and ((x * 3 + y * 7) % 5 < 2): g[y][x] = 'v'
    pt(g, E32(16, 9, 5.5, 1.8), lambda x, y: 'y' if y < 9 and x < 17 else ('o' if x < 19 else 'p'))
    # friendly lava drips
    for x, y in ((12, 10), (12, 11), (12, 12), (20, 10), (20, 11), (19, 11)):
        g[y][x] = 'o'
    g[13][12] = 'p'
    # smiling face
    for x, y in ((11, 17), (12, 16), (13, 17)): g[y][x] = 'k'
    for x, y in ((18, 17), (19, 16), (20, 17)): g[y][x] = 'k'
    for x, y in ((10, 19), (11, 19), (21, 19), (20, 19)): g[y][x] = 'p'
    for x, y in ((13, 20), (14, 21), (15, 21), (16, 21), (17, 21), (18, 20)): g[y][x] = 'k'
    flowers(g, [(5, 27, 'p'), (26, 26, 'w'), (9, 24, 'u'), (22, 23, 'p'), (16, 28, 'y'), (3, 30, 'w')])
    # pink puffy smoke
    for cx, cy, r in ((14, 5, 2.6), (18, 4, 3), (16, 1.6, 2.2)):
        pt(g, E32(cx, cy, r, r * 0.8), lambda x, y: 'w' if y < 3 else 'q')
    return done(g)
ART['lm_volcano'] = lm_volcano()

def lm_book_tower():
    g = cv(L)
    books = [(3, 26, 28, 30, 'r', 'R'), (5, 21, 25, 25, 'b', 'B'), (7, 17, 27, 20, 'v', 'V'), (6, 13, 23, 16, 'y', 'Y'), (9, 9, 25, 12, 'u', 'U')]
    for x0, y0, x1, y1, c, C in books:
        def bcol(x, y, x0=x0, y0=y0, x1=x1, y1=y1, c=c, C=C):
            if x >= x1 - 3: return 'W' if (y - y0) % 2 == 0 else 'g'
            if x in (x0 + 2, x0 + 5): return 'y' if c != 'y' else 'w'
            if y == y0: return {'r': 'p', 'b': 'c', 'v': 'l', 'y': 'w', 'u': 'm'}[c]
            if y == y1: return C
            return c
        pt(g, rc(x0, y0, x1, y1), bcol)
    door = E32(15.5, 28, 2.2, 2.2) | rc(14, 28, 17, 30)
    pt(g, door, lambda x, y: 'N' if x < 17 else 'K')
    px(g, [(16, 29)], 'y')
    # open book on top
    pt(g, P32([(8, 8.5), (15.5, 5.5), (15.5, 8.5)]) | P32([(16.5, 5.5), (24, 8.5), (16.5, 8.5)]) | rc(9, 7, 23, 8), lambda x, y: 'W' if x < 16 else 'g')
    for x in range(10, 23):
        if x != 16 and x % 2 == 0 and g[7][x] not in '.k': g[7][x] = 'G'
    # candle on the book
    pt(g, rc(20, 1, 21, 5), lambda x, y: 'W' if x == 20 else 'g')
    g[0][20] = 'y'
    # ladder
    for y in range(13, 31):
        g[y][1] = 'n'; g[y][3] = 'n'
        if y % 3 == 0: g[y][2] = 'N'
    for x, y in ((28, 10), (29, 9), (30, 10), (29, 11), (4, 5), (27, 3)): g[y][x] = 'y'
    g[10][29] = 'w'
    return done(g)
ART['lm_book_tower'] = lm_book_tower()

# <<< EXT3 (section end)

# ---------------------------------------------------------------- output
def check():
    errs = []
    for n, r in ART.items():
        size = 32 if n == 'app_icon' or n.startswith('lm_') else 16
        if len(r) != size: errs.append(f'{n}: {len(r)} rows')
        for i, x in enumerate(r):
            if len(x) != size: errs.append(f'{n} r{i}: len {len(x)} {x!r}')
    return errs

if __name__ == '__main__':
    e = check()
    if e: print('\n'.join(e)); sys.exit(1)
    with open(OUTF, 'w') as f:
        f.write('window.SPRITE_DATA = ' + json.dumps(ART, indent=1) + ';\n')
    print('wrote', len(ART), 'sprites')
