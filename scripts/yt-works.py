# Builds public/works from the original YouTube thumbnails (16:9, mostly 1920x1080):
#   -lg  full thumbnail 1600x900 (lightbox)
#   ''   800x450 and -md 480x270 (portfolio grid, phone feed, articles)
#   -sm  96x96 square from the middle (hero capsule)
# Usage: python scripts/yt-works.py "<folder with originals>"
import sys, os
from PIL import Image
src = sys.argv[1]
# index in the sorted folder listing -> (slug, name); order here is the order on the site
W = [
 (2, 'na-grani-smekha', 'На грани смеха'), (14, 'parizh', 'Париж'),
 (10, 'detstvo', 'Детство'), (3, 'semeynyy-sud', 'Семейный суд'),
 (13, 'soundcheck', 'Soundcheck'), (0, 'gruzi-yashchiki', 'Грузи ящики'),
 (1, 'ekzamen', 'Экзамен'), (6, 'temki', 'Темки'),
 (5, 'premium', 'Премиум'), (7, 'otdam-darom', 'Отдам даром'),
 (12, 'raspakovka', 'Распаковка'), (16, 'telega', 'Телега'),
 (17, 'obzor', 'Обзор фильма'), (11, 'den-rozhdeniya', 'День рождения'),
 (15, 'knopka', 'Кнопка'), (19, 'treyding', 'Трейдинг'),
 (8, 'univer', 'Универ'), (21, 'ege', 'ЕГЭ'),
 (22, 'horror', 'Хоррор'), (4, 'shkola', 'Школа'),
 (18, 'kosmos', 'Космос'), (20, 'imposter', 'Imposter'),
 (9, 'plokhoy-zvuk', 'Плохой звук'),
]
files = sorted(os.listdir(src))
out = 'public/works'
for f in os.listdir(out): os.remove(os.path.join(out, f))
def fit169(im, w):
  iw, ih = im.size
  if iw * 9 > ih * 16: nw = ih * 16 // 9; im = im.crop(((iw - nw) // 2, 0, (iw - nw) // 2 + nw, ih))
  else: nh = iw * 9 // 16; im = im.crop((0, (ih - nh) // 2, iw, (ih - nh) // 2 + nh))
  return im.resize((w, w * 9 // 16), Image.LANCZOS)
for i, slug, name in W:
  im = Image.open(os.path.join(src, files[i])).convert('RGB')
  fit169(im, 1600).save(f'{out}/{slug}-lg.webp', quality=82, method=6)
  fit169(im, 800).save(f'{out}/{slug}.webp', quality=80, method=6)
  fit169(im, 480).save(f'{out}/{slug}-md.webp', quality=78, method=6)
  w, h = im.size
  im.crop(((w - h) // 2, 0, (w + h) // 2, h)).resize((96, 96), Image.LANCZOS).save(f'{out}/{slug}-sm.webp', quality=78, method=6)
print(len(W), 'works')
