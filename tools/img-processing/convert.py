import zipfile
import io
from PIL import Image
import sys

def convert_zip_jpg_to_webp(input_zip_path, output_zip_path):
    print(f"Opening {input_zip_path}...")
    try:
        with zipfile.ZipFile(input_zip_path, 'r') as in_zip:
            with zipfile.ZipFile(output_zip_path, 'w', zipfile.ZIP_DEFLATED) as out_zip:
                for item in in_zip.infolist():
                    if item.filename.lower().endswith(('.jpg', '.jpeg')):
                        print(f"Converting {item.filename} to webp...")
                        # Read the JPG image
                        img_data = in_zip.read(item.filename)
                        img = Image.open(io.BytesIO(img_data))
                        
                        # Convert to WEBP
                        webp_data = io.BytesIO()
                        # RGB mode is required to save as WEBP without alpha if original is not RGBA
                        if img.mode != "RGB":
                            img = img.convert("RGB")
                        img.save(webp_data, format="WEBP", quality=85)
                        
                        # Change extension to .webp
                        new_filename = item.filename.rsplit('.', 1)[0] + '.webp'
                        
                        # Write to output zip
                        out_zip.writestr(new_filename, webp_data.getvalue())
                        print(f"Saved {new_filename} in output zip.")
        print(f"Successfully converted images and saved to {output_zip_path}")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    # If the user provides arguments, use them, otherwise default to the zip in the directory
    input_zip = sys.argv[1] if len(sys.argv) > 1 else "ezgif-2e058be6bcf82962-jpg.zip"
    output_zip = sys.argv[2] if len(sys.argv) > 2 else "output_webp.zip"
    
    convert_zip_jpg_to_webp(input_zip, output_zip)
