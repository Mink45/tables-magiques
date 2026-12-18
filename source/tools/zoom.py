#!/usr/bin/env python3
"""Zoom a few sprites: python3 tools/zoom.py name1 name2 ... -> preview/zoom.png"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import preview_sprites as P
from PIL import Image
pal, hc = P.load_palette(); spr = P.load_sprites()
names = sys.argv[1:]
ground = None
if names and names[0].startswith('on='): ground = names.pop(0)[3:]
S = 12
im = Image.new('RGBA', (len(names) * (16 * S + 8), 16 * S), (60, 50, 80, 255))
for i, n in enumerate(names):
    base = P.render(spr[ground], pal, hc, S) if ground else P.checker(16 * S, 16 * S)
    t = P.render(spr[n], pal, hc, S if len(spr[n]) == 16 else S // 2)
    base.alpha_composite(t); im.paste(base, (i * (16 * S + 8), 0))
im.save(os.path.join(P.OUT, 'zoom.png'))
