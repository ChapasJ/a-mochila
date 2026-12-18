"""Sincroniza el catálogo JSON editable con la versión que carga el navegador."""
import json
from pathlib import Path
root = Path(__file__).resolve().parents[1]
source = root / 'data' / 'recursos.json'
dest = root / 'data' / 'recursos.js'
rows = json.loads(source.read_text(encoding='utf-8'))
if not isinstance(rows, list) or not all(isinstance(row, dict) for row in rows):
    raise SystemExit('El catálogo debe ser una lista de recursos en JSON.')
dest.write_text('window.RECURSOS = ' + json.dumps(rows,ensure_ascii=False,indent=2) + ';\n', encoding='utf-8')
print(f'Actualizados {len(rows)} recursos en {dest.name}')
