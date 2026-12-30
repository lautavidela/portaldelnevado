"""Derivados locales de las posiciones confirmadas. No toca las escenas protegidas."""
import json
from pathlib import Path
import fotos

folder = Path("assets/seleccion")
folder.mkdir(exist_ok=True)
fotos.output = folder
selection = json.loads(Path("seleccion-fotografica.json").read_text(encoding="utf-8-sig"))
sections = selection["secciones"]
assert len(sections) == len({s["id"] for s in sections}) == 22
assert all(s["estado"] == "Confirmada" for s in sections)
files = {}
positions = {}
for row in sections:
    slot, pick = row["id"], row["seleccion"]
    path = Path(pick["archivo"])
    assert path.resolve().is_relative_to(Path("referencias").resolve()) and path.is_file()
    source = files.setdefault(path, {"name":slot, "pick":pick, "gallery":False})
    source["gallery"] |= slot.startswith("galeria-")
    positions[slot] = dict(file=source["name"], desk=pick["escritorio"], phone=pick["movil"])

for path, source in files.items():
    name, pick = source["name"], source["pick"]
    number = int(pick["id"]) if pick["id"].isdigit() else 0
    # La panorámica conserva el ancho completo para mover el foco en móvil.
    image = fotos.develop("panorama" if number == 18 else name, number, path)
    ratio = pick["ancho"] / pick["alto"]
    assert abs(image.width / image.height - ratio) < .005
    width = min(image.width, 4096 if number == 18 else 1920 if number == 27 else 1440 if ratio > 1 else 1000)
    size = fotos.render(image, width, name+"-web", 82 if width <= 1280 else 78)
    fotos.render(image, min(width,560), name+"-sm", 78)
    if source["gallery"]:
        fotos.render(image,min(image.width,2048 if ratio>1 else 1440),name,86)
    for item in positions.values():
        if item["file"] == name:
            item["size"] = size
    print(name,size)
Path("src/seleccion.json").write_text(json.dumps(positions,indent=2)+"\n",encoding="utf8")
