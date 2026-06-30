import os
from PIL import Image, ImageDraw

def create_icon(size):
    # Create an image with transparent background
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    padding = size * 0.1
    box = [padding, padding, size - padding, size - padding]
    
    # 1. Draw rounded rectangle background (Sleek dark gradient style)
    # We will simulate a gradient or a solid dark gray/purple color
    bg_color = (30, 27, 75, 255) # Deep indigo
    draw.rounded_rectangle(box, radius=size*0.2, fill=bg_color)
    
    # 2. Draw a document outline
    doc_padding = size * 0.25
    doc_box = [doc_padding, doc_padding, size - doc_padding, size - doc_padding]
    # Document border (Neon purple/blue)
    draw.rounded_rectangle(doc_box, radius=size*0.1, outline=(139, 92, 246, 255), width=max(1, int(size * 0.05)))
    
    # 3. Draw horizontal lines for text in the document
    line_y_starts = [size * 0.38, size * 0.50, size * 0.62]
    line_x_start = size * 0.35
    line_x_end = size * 0.65
    line_width = max(1, int(size * 0.04))
    
    # Draw contrast lines (top white, middle half, bottom dark)
    draw.line([line_x_start, line_y_starts[0], line_x_end, line_y_starts[0]], fill=(255, 255, 255, 255), width=line_width)
    draw.line([line_x_start, line_y_starts[1], line_x_end - (size * 0.1), line_y_starts[1]], fill=(196, 181, 253, 255), width=line_width)
    
    # 4. Draw a small moon symbol in the top right corner
    moon_center = (size * 0.72, size * 0.28)
    moon_radius = size * 0.18
    # Draw moon main circle (Yellowish/white)
    moon_box = [moon_center[0] - moon_radius, moon_center[1] - moon_radius, moon_center[0] + moon_radius, moon_center[1] + moon_radius]
    draw.ellipse(moon_box, fill=(253, 224, 71, 255))
    
    # Draw moon shadow to create a crescent moon (offset circle with background color)
    shadow_offset = size * 0.05
    shadow_box = [
        moon_box[0] - shadow_offset, 
        moon_box[1] - shadow_offset, 
        moon_box[2] - shadow_offset * 1.5, 
        moon_box[3] - shadow_offset * 1.5
    ]
    # We overwrite with deep indigo background color
    draw.ellipse(shadow_box, fill=(30, 27, 75, 255))
    
    # For small sizes, simple shapes are better, but Pillow handles downscaling nicely.
    return img

def main():
    os.makedirs("icons", exist_ok=True)
    sizes = [16, 32, 48, 128]
    for size in sizes:
        img = create_icon(size)
        img.save(f"icons/icon{size}.png")
        print(f"Generated icons/icon{size}.png")

if __name__ == "__main__":
    main()
