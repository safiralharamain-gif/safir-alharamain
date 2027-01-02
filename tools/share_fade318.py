"""Exact alpha mask rasterized from the shared Safir asymmetric card SVG."""
from pathlib import Path
from PIL import Image
_BASE=Path(__file__).with_name('share-fade318-mask.png')
_ALPHA=Image.open(_BASE).convert('L')
assert _ALPHA.size==(1040,1010)
assert _ALPHA.getpixel((520,505))>=240 and _ALPHA.getpixel((890,505))<140
def mask_for(size):
 return _ALPHA.resize(tuple(size),Image.Resampling.LANCZOS)
