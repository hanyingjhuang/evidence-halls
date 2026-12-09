"""Builds fonts.js and art.js for the offline game.

fonts.js: Noto Sans TC (400/700/900) and Noto Serif TC (900), cut down to the
characters the game uses, as base64 (SIL Open Font License, see assets/fonts/OFL.txt).
art.js: the painting illustrations as data URIs (WebGL cannot read file:// images).

Usage: python3 make_assets.py <NotoSansTC[wght].ttf> <NotoSerifTC[wght].ttf> <art_dir> <out_dir>
Needs fontTools (pip install fonttools).
"""
import base64, os, sys, tempfile
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

sans_src, serif_src, art_dir, out = sys.argv[1:5]
here = os.path.dirname(os.path.abspath(__file__))
text = open(os.path.join(here, 'main.js'), encoding='utf-8').read() + open(os.path.join(out, 'index.html'), encoding='utf-8').read()
chars = set(chr(c) for c in range(32, 127)) | {ch for ch in text if ord(ch) > 127}
chars |= set('０１２３４５６７８９，。、；：？！「」（）《》…—·　')
chars |= set('◆◇⚠★●○')  # stand-ins for symbols the fonts lack
tmp = tempfile.mkdtemp()
fonts = {}
for key, src, wght in [('sans4', sans_src, 400), ('sans7', sans_src, 700), ('sans9', sans_src, 900), ('serif9', serif_src, 900)]:
    f = TTFont(src)
    inst = instancer.instantiateVariableFont(f, {'wght': wght})
    opts = subset.Options(); opts.layout_features = ['kern', 'palt', 'vert']; opts.hinting = False; opts.notdef_outline = True; opts.name_IDs = ['*']
    sub = subset.Subsetter(opts); sub.populate(text=''.join(sorted(chars))); sub.subset(inst)
    p = os.path.join(tmp, key + '.ttf'); inst.save(p)
    fonts[key] = base64.b64encode(open(p, 'rb').read()).decode()
    print(key, os.path.getsize(p), 'bytes')
with open(os.path.join(out, 'fonts.js'), 'w', encoding='utf-8') as fh:
    fh.write('/* Noto Sans TC and Noto Serif TC, (c) Google LLC, SIL Open Font License 1.1 (assets/fonts/OFL.txt). Subset for this game. */\n')
    fh.write('window.MLSB_FONTS={' + ','.join(f'"{k}":"{v}"' for k, v in fonts.items()) + '};\n')
art = {}
for name in sorted(os.listdir(art_dir)):
    if name.endswith('.jpg'):
        art[name[:-4]] = 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(art_dir, name), 'rb').read()).decode()
with open(os.path.join(out, 'art.js'), 'w', encoding='utf-8') as fh:
    fh.write('/* Illustrations from the 醫檢偵探局 web edition, embedded for the 3D paintings. */\n')
    fh.write('window.MLSB_ART={' + ','.join(f'"{k}":"{v}"' for k, v in art.items()) + '};\n')
print('art', len(art), 'images;', len(chars), 'characters')
