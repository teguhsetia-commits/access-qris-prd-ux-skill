"""Export the coursework source without hosting linkage or private evidence."""
from pathlib import Path
import argparse
import hashlib
import json
import shutil
import zipfile

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parents[1]
DOCUMENTS = [
    'README.md', 'PRD.md', 'UX-SPEC.md', 'DESIGN-SYSTEM.md',
    'INTERACTION-SPEC.md', 'ACCEPTANCE-CRITERIA.md', 'AGENTS.md',
    'agent.md', 'changelog.md', 'PRODUCT.md', 'DESIGN.md',
    'UX-CONTRACT.md', 'QA.md',
]
FILES = DOCUMENTS + ['package.json', 'server.mjs', 'verify.mjs',
                     'scripts/package_submission.py']
DIRECTORIES = ['dist', 'tests', '.agents/skills/access-qris-ux']
FORBIDDEN = {'.git', '.openai', '.sites', 'node_modules', '__pycache__',
             'output', 'tmp', '.env'}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path,
                        default=WORKSPACE / 'submission/access-qris-prd-ux-skill')
    args = parser.parse_args()
    destination = args.output.resolve()
    if destination == ROOT or ROOT in destination.parents:
        raise SystemExit('Output must be outside the working source project.')
    if WORKSPACE not in destination.parents:
        raise SystemExit('Output must remain inside the coursework workspace.')
    if destination.exists() and any(destination.iterdir()):
        raise SystemExit('Output is not empty; choose a new output directory.')

    sources = [ROOT / name for name in FILES]
    for folder in DIRECTORIES:
        sources += sorted(p for p in (ROOT / folder).rglob('*') if p.is_file())
    for source in sources:
        relative = source.relative_to(ROOT)
        if not source.is_file() or any(x in FORBIDDEN for x in relative.parts):
            raise SystemExit(f'Unexpected or missing source: {relative}')
        if source.suffix.lower() in {'.pdf', '.docx', '.pptx', '.zip', '.log'}:
            raise SystemExit(f'Unexpected private/artifact file: {relative}')
    destination.mkdir(parents=True, exist_ok=True)
    for source in sources:
        target = destination / source.relative_to(ROOT)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
    (destination / '.gitignore').write_text(
        'node_modules/\n.openai/\n.sites/\n.env\n.env.*\n!.env.example\n'
        '__pycache__/\n*.log\n*.tar.gz\n*.zip\npremium-audit.json\n', encoding='utf-8')

    paths = sorted(p for p in destination.rglob('*') if p.is_file())
    report = {str(p.relative_to(destination)).replace('\\', '/'):
              hashlib.sha256(p.read_bytes()).hexdigest() for p in paths}
    archive = destination.with_suffix('.zip')
    if archive.exists():
        raise SystemExit('Archive already exists; choose a new output directory.')
    with zipfile.ZipFile(archive, 'x', zipfile.ZIP_DEFLATED) as output:
        for file in paths:
            output.write(file, destination.name + '/' + file.relative_to(destination).as_posix())
    with zipfile.ZipFile(archive) as check:
        if check.testzip() is not None:
            raise SystemExit('Archive integrity check failed.')
        assert len(check.namelist()) == len(paths)
    manifest = destination.with_suffix('.manifest.json')
    manifest.write_text(json.dumps(report, indent=2), encoding='utf-8')
    print(json.dumps({'folder': str(destination), 'archive': str(archive),
                      'files': len(paths), 'bytes': archive.stat().st_size,
                      'manifest': str(manifest), 'archive_integrity': 'pass'}, indent=2))


if __name__ == '__main__':
    main()
