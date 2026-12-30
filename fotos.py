"""Regenerar localmente desde las referencias auditadas con Pillow y pillow-heif."""
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageCms
import io
import json
import re
import pillow_heif

pillow_heif.register_heif_opener()
paths = dict(re.findall(r'^- (\d+) · .*?`(referencias/[^`]+)`', Path("AUDITORIA-FOTOGRAFICA.md").read_text(encoding="utf8"), re.M))
sources = dict(escape=6, interior=12, jacuzzi=26, exterior=22, parque=19,
               piscina=27, puerta=9, cocina=15, reflejo=5, panorama=18,
               ocaso=1, salon=31, jardin=10, detalle=32, lavabo=11)
output = Path("assets/escenas")
sizes = {}
# Coordenadas sobre la imagen orientada, en fracciones del original.
crops = {"piscina": (0,.333,.284,.543), "salon": (.224,.07,.976,.96),
         "detalle": (.50,.16,.994,.98), "reflejo": (0,.15,1,.86)}

def render(photo, width, name, quality=82):
    size = (width, round(width * photo.height / photo.width))
    image = photo.resize(size, Image.Resampling.LANCZOS)
    image = image.filter(ImageFilter.UnsharpMask(.85, 38, 4))
    image.info.clear()
    image.save(output / (name+".webp"), quality=quality, method=5)
    return size

def develop(key, number, original=None):
    with Image.open(original or paths[f"{number:02}"]) as source:
        photo = ImageOps.exif_transpose(source).convert("RGB")
    icc = photo.info.get("icc_profile")
    if icc:
        photo = ImageCms.profileToProfile(photo, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"))
    if key in crops:
        box = crops[key]
        photo = photo.crop(tuple(round(n*photo.size[i%2]) for i,n in enumerate(box)))
    if key in ("salon","cocina"):
        w,h = photo.size
        inset = round(w*.012)
        photo = photo.transform(photo.size, Image.Transform.QUAD,
                                (inset,0,0,h,w,h,w-inset,0), Image.Resampling.BICUBIC)
    if photo.width > 2800:
        photo.thumbnail((4096 if key=="panorama" else 2600,3600), Image.Resampling.LANCZOS)
    if number in (1,6,10):
        photo = Image.blend(photo, photo.filter(ImageFilter.MedianFilter(3)), .16)
    lift = 12 if number in (1,9,10,12,15,22) else 6
    warmth = 0 if number in (1,5,6,10,32) else .012
    def curve(i,channel):
        x = i/255
        value = i + lift*6*x*(1-x)**3 + 8*(x-.5) - 8*x**5
        return round(value*(1+channel*warmth))
    photo = photo.point([curve(i,c) for c in (1,0,-1) for i in range(256)])
    return ImageEnhance.Color(photo).enhance(.94 if number in (1,6,19) else .98)

if __name__ == "__main__":
    for key,number in sources.items():
        photo = develop(key,number)
        width = min(photo.width, 960 if key in ("jacuzzi","detalle","lavabo") else 1440)
        if key=="escape":
            photo = ImageOps.fit(photo,(1280,800),centering=(.5,.04))
            width = 1920
        if key=="ocaso":
            render(photo.crop((64,0,724,960)),792,"portada-movil",88)
        web = photo
        if key=="panorama":
            web = photo.crop((0,0,round(photo.height*1.65),photo.height))
        sizes[key] = render(web,width,key+"-web",86 if key=="escape" else 76)
        render(web,560,key+"-sm",75)
        render(photo,min(photo.width,3600 if key=="panorama" else 2100),key,89)
        print(key,sizes[key])
    Path("src/sizes.json").write_text(json.dumps(sizes,indent=2)+"\n",encoding="utf8")
