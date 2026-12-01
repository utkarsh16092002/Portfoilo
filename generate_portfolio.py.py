from pathlib import Path

base = Path(__file__).parent
source_dir = base

# Copy the prepared portfolio files into the same folder.
index_source = source_dir / "index.html"
css_source = source_dir / "style.css"

if not index_source.exists() or not css_source.exists():
    raise FileNotFoundError("index.html and style.css must be present.")

print("Portfolio files are ready:")
print(index_source)
print(css_source)
