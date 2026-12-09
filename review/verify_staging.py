"""Verify exact initial Batch 13 staging payload; no network or mutations."""
import csv, hashlib, pathlib, sys
root=pathlib.Path(__file__).resolve().parent.parent
manifest=root/'review/STAGING_SHA256.tsv'
def read(p):
    with p.open(newline='',encoding='utf-8') as f: return list(csv.DictReader(f,delimiter='\t'))
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
rows=read(manifest); failures=[]
for r in rows:
    p=root/r['path']
    if not p.is_file(): failures.append('Missing '+r['path'])
    elif p.stat().st_size!=int(r['bytes']) or digest(p)!=r['sha256']: failures.append('Mismatch '+r['path'])
actual={p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file() and '.git' not in p.relative_to(root).parts}
extras=actual-{r['path'] for r in rows}-{'review/STAGING_SHA256.tsv'}
wf='.github/workflows/private-review.yml'
if wf in extras and digest(root/wf)==digest(root/'review/private-qa-workflow.yml.template'): extras.remove(wf)
failures.extend('Unexpected '+x for x in sorted(extras))
candidate=read(root/'review/batch12/CANDIDATE_FILE_SHA256.tsv')
for r in candidate:
    path=r['path']; p=root/('review/original-workflows/'+pathlib.Path(path).name if path.startswith('.github/workflows/') else path)
    if not p.is_file() or p.stat().st_size!=int(r['bytes']) or digest(p)!=r['sha256']: failures.append('Original candidate mismatch '+path)
if failures:
    print('\n'.join(failures)); sys.exit(1)
print(f'PASS: {len(rows)} staging entries and {len(candidate)} original candidate files verified; original workflows relocated, not active.')
