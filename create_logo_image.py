import os
from PIL import Image, ImageDraw, ImageFont

# Dimensions:
# Display size: 220 x 54 px
# Retina 2x: 440 x 108 px
# Super-sampled canvas for anti-aliasing: 880 x 216 px

W, H = 880, 216
scale = 2  # compared to 440x108

# Create transparent image
img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# 1. Draw Emblem
emblem_x = 16
emblem_y = 16
emblem_size = 184
radius = 48

# Create emblem with gradient
emblem_img = Image.new('RGBA', (emblem_size, emblem_size), (0, 0, 0, 0))
emblem_draw = ImageDraw.Draw(emblem_img)

# Gradient top-left (#282a82) to bottom-right (#161845)
for y in range(emblem_size):
    ratio = y / emblem_size
    r = int(0x28 * (1 - ratio) + 0x16 * ratio)
    g = int(0x2a * (1 - ratio) + 0x18 * ratio)
    b = int(0x82 * (1 - ratio) + 0x45 * ratio)
    emblem_draw.line([(0, y), (emblem_size, y)], fill=(r, g, b, 255))

# Mask with rounded rectangle
mask = Image.new('L', (emblem_size, emblem_size), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (emblem_size, emblem_size)], radius=radius, fill=255)

# Subtle shadow
shadow_img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
shadow_draw = ImageDraw.Draw(shadow_img)
shadow_draw.rounded_rectangle([(emblem_x, emblem_y + 8), (emblem_x + emblem_size, emblem_y + emblem_size + 8)], radius=radius, fill=(37, 39, 117, 75))

img.paste(shadow_img, (0, 0), shadow_img)
img.paste(emblem_img, (emblem_x, emblem_y), mask)

# Draw Cross on emblem
draw.rounded_rectangle([(emblem_x, emblem_y), (emblem_x + emblem_size, emblem_y + emblem_size)], radius=radius, outline=(255, 255, 255, 30), width=3)

# Medical Cross (white, opacity 35%)
cx = emblem_x + emblem_size // 2
cy = emblem_y + emblem_size // 2
cross_w = 110
cross_stroke = 11

cross_color = (255, 255, 255, 90)
draw.line([(cx, cy - cross_w // 2), (cx, cy + cross_w // 2)], fill=cross_color, width=cross_stroke)
draw.line([(cx - cross_w // 2, cy), (cx + cross_w // 2, cy)], fill=cross_color, width=cross_stroke)

# ECG / Pulse line in vibrant orange (#f4572e)
pulse_color = (0xf4, 0x57, 0x2e, 255)
pulse_stroke = 11

points = [
    (cx - 52, cy),
    (cx - 30, cy),
    (cx - 18, cy - 35),
    (cx + 4, cy + 38),
    (cx + 18, cy - 16),
    (cx + 30, cy),
    (cx + 52, cy)
]

for i in range(len(points) - 1):
    draw.line([points[i], points[i+1]], fill=pulse_color, width=pulse_stroke)

# Circle joints & pulse ends
for pt in points:
    r_pt = pulse_stroke // 2
    draw.ellipse([(pt[0] - r_pt, pt[1] - r_pt), (pt[0] + r_pt, pt[1] + r_pt)], fill=pulse_color)

# Top & bottom dots on cross
dot_r = 11
draw.ellipse([(cx - dot_r, cy - cross_w // 2 - 2 - dot_r), (cx + dot_r, cy - cross_w // 2 - 2 + dot_r)], fill=pulse_color)
draw.ellipse([(cx - dot_r, cy + cross_w // 2 + 2 - dot_r), (cx + dot_r, cy + cross_w // 2 + 2 + dot_r)], fill=pulse_color)

# 2. Draw Typography
font_title = ImageFont.truetype('TitilliumWeb-Black.ttf', 86)
font_sub = ImageFont.truetype('TitilliumWeb-Bold.ttf', 35)

text_x = emblem_x + emblem_size + 36
text_title_y = 26
draw.text((text_x, text_title_y), "DR CAREX", fill=(0x25, 0x27, 0x75, 255), font=font_title)

# Draw Subtitle with spacing
sub_text = "DIAGNOSTICS & POLYCLINIC"
sub_x = text_x + 2
sub_y = 132
letter_extra_space = 6

curr_x = sub_x
for char in sub_text:
    draw.text((curr_x, sub_y), char, fill=(0xf4, 0x57, 0x2e, 255), font=font_sub)
    bbox = font_sub.getbbox(char)
    char_w = (bbox[2] - bbox[0]) if bbox else 10
    curr_x += char_w + letter_extra_space

# Resize to Retina 2x (440 x 108) using high quality Lanczos filter
img_retina = img.resize((440, 108), Image.Resampling.LANCZOS)

# Save logo-dark.png
out_png = os.path.abspath('assets/images/logo/logo-dark.png')
img_retina.save(out_png, 'PNG', optimize=True)
print(f"Saved Retina PNG to {out_png} (440x108 px, for 220x54 display)")

# Also save emblem icon only (88x88 px retina for 44x44 display)
icon_img = Image.new('RGBA', (emblem_size + 32, emblem_size + 32), (0, 0, 0, 0))
# crop emblem from high res
emblem_crop = img.crop((0, 0, emblem_x + emblem_size + 16, emblem_y + emblem_size + 16))
icon_retina = emblem_crop.resize((96, 96), Image.Resampling.LANCZOS)
icon_out = os.path.abspath('assets/images/logo/logo-icon.png')
icon_retina.save(icon_out, 'PNG', optimize=True)
print(f"Saved Icon PNG to {icon_out}")

# Create Guide image with dimensions annotated
guide_img = Image.new('RGBA', (440, 138), (245, 247, 250, 255))
guide_draw = ImageDraw.Draw(guide_img)
# border
guide_draw.rectangle([(0, 0), (439, 137)], outline=(200, 210, 225, 255), width=2)
# paste logo
guide_img.paste(img_retina, (0, 0), img_retina)
# dimension note at bottom
font_note = ImageFont.truetype('TitilliumWeb-Bold.ttf', 14)
note_text = "DIMENSIONS: Display 220x54 px | File (2x Retina): 440x108 px (Transparent PNG / SVG)"
guide_draw.rectangle([(0, 108), (440, 138)], fill=(37, 39, 117, 255))
guide_draw.text((16, 114), note_text, fill=(255, 255, 255, 255), font=font_note)
guide_out = os.path.abspath('assets/images/logo/logo-guide.png')
guide_img.save(guide_out, 'PNG')
print(f"Saved Guide PNG to {guide_out}")
