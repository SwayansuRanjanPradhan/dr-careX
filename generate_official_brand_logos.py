import os
from PIL import Image
import numpy as np

# 1. Load authentic uploaded image from user
source_img_path = r"C:\Users\swaya\.gemini\antigravity-ide\brain\f745873e-c077-4219-854b-1b70097e0b0d\.user_uploaded\media_1792998186027.jpg"
if not os.path.exists(source_img_path):
    raise FileNotFoundError(f"Source image not found: {source_img_path}")

orig = Image.open(source_img_path)
w, h = orig.size

# 2. Precise background extraction (pure border color median)
border_pixels = [orig.getpixel((x, 0)) for x in range(w)] + [orig.getpixel((x, h-1)) for x in range(w)]
bg_color = np.median(border_pixels, axis=0)

data = np.array(orig.convert('RGBA')).astype(float)
diff = np.sqrt(np.sum((data[:, :, :3] - bg_color[:3])**2, axis=2))
alpha = np.clip((diff - 8) / 22.0, 0, 1)

corrected = data.copy()
for i in range(3):
    mask = alpha > 0.05
    corrected[mask, i] = np.clip((data[mask, i] - (1.0 - alpha[mask]) * bg_color[i]) / alpha[mask], 0, 255)
corrected[:, :, 3] = alpha * 255
clean = Image.fromarray(corrected.astype(np.uint8))

# Save full clean official vertical logo
full_bbox = clean.getbbox()
full_logo = clean.crop(full_bbox)
pad = 24
full_canvas = Image.new('RGBA', (full_logo.width + pad*2, full_logo.height + pad*2), (0, 0, 0, 0))
full_canvas.paste(full_logo, (pad, pad), full_logo)
full_canvas.save('assets/images/logo/carex-official-logo.png')
full_canvas.save('assets/images/logo/logo-full-vertical.png')
print("Saved carex-official-logo.png & logo-full-vertical.png")

# 3. Extract components
icon_crop = clean.crop((370, 25, 655, 335))
icon = icon_crop.crop(icon_crop.getbbox())

drcarex_crop = clean.crop((294, 352, 732, 448))
drcarex = drcarex_crop.crop(drcarex_crop.getbbox())

line_crop = clean.crop((223, 465, 803, 477))
line_img = line_crop.crop(line_crop.getbbox())

diag_crop = clean.crop((227, 495, 797, 589))
diag = diag_crop.crop(diag_crop.getbbox())

tag_crop = clean.crop((182, 620, 844, 657))
tag = tag_crop.crop(tag_crop.getbbox())

# 4. Build Horizontal Header Navbar Logo: 440 x 108 px (2x Retina for 220 x 54 px display)
W, H = 440, 108
logo_dark = Image.new('RGBA', (W, H), (0, 0, 0, 0))

# Icon: height 96
icon_h = 96
icon_w = int(icon.width * (icon_h / icon.height)) # 82 px
icon_res = icon.resize((icon_w, icon_h), Image.Resampling.LANCZOS)
logo_dark.paste(icon_res, (12, (H - icon_h)//2), icon_res)

x_text = 12 + icon_w + 16 # 110 px

# Scaled text components
h_drcarex = 32
w_drcarex = int(drcarex.width * (h_drcarex / drcarex.height)) # 146
drcarex_res = drcarex.resize((w_drcarex, h_drcarex), Image.Resampling.LANCZOS)

h_diag = 40
w_diag = int(diag.width * (h_diag / diag.height)) # 242
diag_res = diag.resize((w_diag, h_diag), Image.Resampling.LANCZOS)

h_line = 3
w_line = w_diag
line_res = line_img.resize((w_line, h_line), Image.Resampling.LANCZOS)

h_tag = 17
w_tag = int(tag.width * (h_tag / tag.height)) # 304
tag_res = tag.resize((w_tag, h_tag), Image.Resampling.LANCZOS)

# Center alignment matching authentic artwork
x_line = x_text
x_drcarex = x_line + (w_line - w_drcarex) // 2
x_diag = x_line
x_tag = x_line + (w_line - w_tag) // 2
if x_tag < x_text:
    diff_shift = x_text - x_tag
    x_line += diff_shift
    x_drcarex += diff_shift
    x_diag += diff_shift
    x_tag += diff_shift

y_start = (H - 101) // 2

logo_dark.paste(drcarex_res, (x_drcarex, y_start), drcarex_res)
logo_dark.paste(line_res, (x_line, y_start + h_drcarex + 3), line_res)
logo_dark.paste(diag_res, (x_diag, y_start + h_drcarex + 3 + h_line + 3), diag_res)
logo_dark.paste(tag_res, (x_tag, y_start + h_drcarex + 3 + h_line + 3 + h_diag + 3), tag_res)

# Save logo-dark.png (440x108 px)
logo_dark.save('assets/images/logo/logo-dark.png', 'PNG', optimize=True)
logo_dark.save('assets/images/logo/logo-horizontal.png', 'PNG', optimize=True)
print(f"Saved assets/images/logo/logo-dark.png (Size: {logo_dark.size})")

# 5. Build Light Logo for Dark Backgrounds (White text for DR CAREX & Tagline)
arr_dark = np.array(logo_dark).astype(float)
r, g, b, a = arr_dark[:, :, 0], arr_dark[:, :, 1], arr_dark[:, :, 2], arr_dark[:, :, 3]

is_dark_text = (r < 70) & (g < 90) & (b < 140) & (a > 30)

arr_light = arr_dark.copy()
arr_light[is_dark_text, 0] = 255
arr_light[is_dark_text, 1] = 255
arr_light[is_dark_text, 2] = 255

logo_light = Image.fromarray(arr_light.astype(np.uint8))
logo_light.save('assets/images/logo/logo-light.png', 'PNG', optimize=True)
print(f"Saved assets/images/logo/logo-light.png (Size: {logo_light.size})")

# 6. Build Favicon & Square Icon
icon_canvas = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
icon_fav_h = 240
icon_fav_w = int(icon.width * (icon_fav_h / icon.height))
icon_fav = icon.resize((icon_fav_w, icon_fav_h), Image.Resampling.LANCZOS)
icon_canvas.paste(icon_fav, ((256 - icon_fav_w)//2, (256 - icon_fav_h)//2), icon_fav)
icon_canvas.save('assets/images/logo/logo-icon.png', 'PNG', optimize=True)

# Favicon: 80x80 px
fav_canvas = Image.new('RGBA', (80, 80), (0, 0, 0, 0))
fav_h = 74
fav_w = int(icon.width * (fav_h / icon.height))
fav_res = icon.resize((fav_w, fav_h), Image.Resampling.LANCZOS)
fav_canvas.paste(fav_res, ((80 - fav_w)//2, (80 - fav_h)//2), fav_res)
fav_canvas.save('assets/images/favicon/favicon.png', 'PNG', optimize=True)
print("Saved assets/images/logo/logo-icon.png (256x256) & assets/images/favicon/favicon.png (80x80)")

# 7. Create Updated Logo Guide Template with exact dimensions
guide_img = Image.new('RGBA', (440, 140), (255, 255, 255, 255))
# Paste logo_dark onto clean background
guide_img.paste(logo_dark, (0, 0), logo_dark)
# Bottom bar
from PIL import ImageDraw, ImageFont
draw = ImageDraw.Draw(guide_img)
draw.rectangle([(0, 108), (440, 140)], fill=(37, 39, 117, 255))
try:
    font = ImageFont.truetype('TitilliumWeb-Bold.ttf', 13)
except:
    font = ImageFont.load_default()
draw.text((12, 115), "DR CAREX LOGO: Display 220x54 px | Retina 2x: 440x108 px (Transparent PNG)", fill=(255, 255, 255, 255), font=font)
guide_img.save('assets/images/logo/logo-guide.png', 'PNG')
print("Saved assets/images/logo/logo-guide.png")
