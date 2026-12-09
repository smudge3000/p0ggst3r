"""Verify exact archived fixtures and extract to a new empty directory outside the app."""
import pathlib, zipfile, hashlib, csv, sys, stat
root=pathlib.Path(__file__).resolve().parent
if len(sys.argv)!=2: raise SystemExit('Usage: python3 review/prepare_fixtures.py /path/to/new-fixtures-dir')
dest=pathlib.Path(sys.argv[1]).resolve()
assert not dest.exists() or not any(dest.iterdir()), 'Choose a new empty fixture directory'
assert dest!=root.parent and root.parent not in dest.parents, 'Keep fixtures outside the candidate repository'
dest.mkdir(parents=True,exist_ok=True)
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def extract(archive,target,expected,strip=None):
    assert sha(archive)==expected, 'Fixture archive hash mismatch'
    target.mkdir()
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        seen=set()
        for i in z.infolist():
            if i.is_dir(): continue
            p=pathlib.PurePosixPath(i.filename)
            assert not p.is_absolute() and '..' not in p.parts and '\\' not in i.filename and not stat.S_ISLNK(i.external_attr>>16)
            parts=p.parts
            if strip: assert parts[0]==strip and len(parts)>1; parts=parts[1:]
            f=target.joinpath(*parts); assert f not in seen; seen.add(f); f.parent.mkdir(parents=True,exist_ok=True); f.write_bytes(z.read(i))
    return len(seen)
base=root/'batch12'
n=extract(base/'baseline_archive/Archived_Original_Main_PRIVATE.zip',dest/'baseline','7df519947dd32cff7c10d753deae42f8a66e86f3685f7540c9b1a492d8694081','p0gger0n1-main')
m=extract(base/'parent_archive/Inaba_Log_RC4_Batch11_Full_Repository_PRIVATE_2026-12-09.zip',dest/'parent','2a1ac31dba9306e92d8754b289522b4a6f2396635c91f98bc40e0a0229c7da98')
with (base/'PARENT_FILE_SHA256.tsv').open(newline='',encoding='utf-8') as f: rows=list(csv.DictReader(f,delimiter='\t'))
assert m==len(rows)==378
for r in rows:
    f=dest/'parent'/r['path']; assert f.stat().st_size==int(r['bytes']) and sha(f)==r['sha256']
print(f'PASS: archived baseline ({n} files) and parent ({m} files) extracted; parent file inventory verified. Remote baseline SHA requires independent comparison.')
