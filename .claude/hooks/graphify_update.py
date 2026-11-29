"""PostToolUse hook: rebuild the graphify code graph after Claude edits a code file."""
import json
import subprocess
import sys
from pathlib import Path

CODE_EXTS = {
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".astro",
    ".java", ".c", ".cpp", ".cc", ".h", ".hpp", ".py", ".sh",
    ".json", ".yml", ".yaml",
}

root = Path(__file__).resolve().parents[2]

try:
    payload = json.load(sys.stdin)
except Exception:
    sys.exit(0)

tool_input = payload.get("tool_input") or {}
file_path = tool_input.get("file_path") or tool_input.get("notebook_path")
if not file_path:
    sys.exit(0)

path = Path(file_path).resolve()
try:
    rel = path.relative_to(root)
except ValueError:
    sys.exit(0)  # outside the project

if rel.parts and rel.parts[0] in {"graphify-out", ".claude", "node_modules", "dist", ".astro"}:
    sys.exit(0)
if path.suffix.lower() not in CODE_EXTS:
    sys.exit(0)
if not (root / "graphify-out" / "graph.json").exists():
    sys.exit(0)

py_file = root / "graphify-out" / ".graphify_python"
python = py_file.read_text(encoding="utf-8-sig").strip() if py_file.exists() else sys.executable
result = subprocess.run(
    [python, "-m", "graphify", "update", "."],
    cwd=root, capture_output=True, text=True, encoding="utf-8", errors="replace",
)
if result.returncode != 0:
    print(f"graphify update failed for {rel}:\n{result.stderr[-1500:]}", file=sys.stderr)
    sys.exit(1)  # non-blocking error, shown to the user
