# Compatibilidade com o comando histórico; Playwright Node é o executor vigente.
from pathlib import Path
import subprocess
import sys
root = Path(__file__).resolve().parents[1]
sys.exit(subprocess.call(['node', 'tests/browser/preview-smoke.mjs'], cwd=root))
