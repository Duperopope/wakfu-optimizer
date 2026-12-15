#!/usr/bin/env python3
"""Build the reviewed frontend-only source archive. Does not publish."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[2]
VERSION = '0.1.1'
PREFIX = f'Wakfu-Optimizer-{VERSION}'
fixed = [
    'LICENSE', '.github/workflows/frontend.yml',
    'frontend/package.json', 'frontend/package-lock.json',
    'frontend/tsconfig.json', 'frontend/next.config.ts',
    'frontend/postcss.config.mjs', 'frontend/eslint.config.mjs',
    'frontend/README.md', 'frontend/DISTRIBUTION.md',
    'frontend/public/data/all_items.json',
    'frontend/tests/browser.mjs', 'frontend/tests/data.test.mjs',
    'frontend/tests/calculations.test.mjs', 'frontend/tests/settings.test.mjs',
    'frontend/scripts/package-source.py',
]
tracked = set(subprocess.check_output(['git', 'ls-files'], cwd=ROOT, text=True).splitlines())
selected = set(fixed)
for name in tracked:
    if name.startswith('frontend/src/') or name.startswith(('frontend/public/icons/stats/', 'frontend/public/icons/bonuses/')):
        selected.add(name)
assert json.loads((ROOT/'frontend/package.json').read_text())['version'] == VERSION
assert selected <= tracked, f'Untracked files in export: {selected - tracked}'
patterns = [r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----', r'gh[pousr]_[A-Za-z0-9]{20,}', r'github_pat_[A-Za-z0-9_]{20,}', r'AKIA[A-Z0-9]{16}', r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}']
contents = {}
for name in sorted(selected):
    path = ROOT/name
    assert path.is_file() and not path.is_symlink(), name
    data = path.read_bytes()
    if path.suffix in {'.json', '.ts', '.tsx', '.js', '.mjs', '.css', '.md', '.yml', '.py'}:
        text = data.decode('utf-8-sig')
        for pattern in patterns:
            assert not re.search(pattern, text), f'Sensitive pattern in {name}'
    contents[name] = data
contents['README.md'] = (ROOT/'frontend/DISTRIBUTION.md').read_bytes()
contents['SOURCE-MANIFEST.json'] = (json.dumps({'version': VERSION, 'status': 'prerelease-source-review', 'files': {name: hashlib.sha256(data).hexdigest() for name, data in sorted(contents.items())}}, indent=2)+'\n').encode()
out = Path(sys.argv[1]).resolve()
out.mkdir(parents=True, exist_ok=True)
archive = out/f'{PREFIX}-source.zip'
with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as bundle:
    for name, data in sorted(contents.items()):
        info = zipfile.ZipInfo(f'{PREFIX}/{name}', (1980,1,1,0,0,0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        bundle.writestr(info, data)
digest = hashlib.sha256(archive.read_bytes()).hexdigest()
(out/'SHA256SUMS').write_text(f'{digest}  {archive.name}\n')
print(f'{archive.name}: {len(contents)} files, {archive.stat().st_size} bytes, SHA256 {digest}')
