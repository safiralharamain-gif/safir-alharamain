"""Prepare the owner's original suit photo for the existing circular brand
portrait. Crop/pad/resize supplied original pixels only; no face edits."""
from pathlib import Path
from PIL import Image
import hashlib
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1'
src=root/'services/assets/img/ahmed-sherif.png'
im=Image.open(src).convert('RGBA')
# Keep head, shoulders and tie visible, with space above the head for round mask.
crop=im.crop((104,0,624,520))
pad=Image.new('RGBA',(520,552),'#f7f3ea');pad.paste(crop,(0,32),crop)
crop=pad.resize((272,270),Image.Resampling.LANCZOS).convert('RGB')
out=root/'media/ahmed-suit-share289.webp';crop.save(out,'WEBP',lossless=True,method=6)
print(out.name,hashlib.sha256(src.read_bytes()).hexdigest(),hashlib.sha256(out.read_bytes()).hexdigest())
