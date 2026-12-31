"""Writes src/data/api.json (the Python library) and src/data/decisions.json
(the list of decisions) from the code of PongoCAD.

Usage: python scripts/read-code.py <folder of the PongoCAD repository> [branch or tag]
"""

import ast
import json
import re
import subprocess
import sys
from pathlib import Path

repository = sys.argv[1]
version = sys.argv[2] if len(sys.argv) > 2 else "origin/main"
data = Path(__file__).parent.parent / "src" / "data"


def git(*arguments: str) -> str:
    return subprocess.run(["git", "-C", repository, *arguments], capture_output=True, check=True, encoding="utf-8").stdout


def write(name: str, content: object) -> None:
    text = json.dumps(content, ensure_ascii=False, indent=1) + "\n"
    (data / name).write_text(text, encoding="utf-8", newline="\n")


def text_of(node: ast.AST) -> str:
    text = ast.get_docstring(node) or ""
    # Lines are joined; paragraphs and examples in code stay apart.
    return "\n\n".join(part if part.startswith("    ") else " ".join(part.split()) for part in text.split("\n\n"))


def signature(function: ast.FunctionDef) -> str:
    """Without the types, which make it hard to read."""
    arguments = function.args
    for one in [*arguments.posonlyargs, *arguments.args, *arguments.kwonlyargs, arguments.vararg, arguments.kwarg]:
        if one:
            one.annotation = None
    arguments.args = [one for one in arguments.args if one.arg != "self"]
    return f"{function.name}({ast.unparse(arguments)})"


def described(node: ast.AST) -> dict[str, object]:
    if isinstance(node, ast.FunctionDef):
        return {"name": node.name, "code": signature(node), "about": text_of(node)}
    fields, members = [], []
    for one in node.body:
        if isinstance(one, ast.AnnAssign) and not one.target.id.startswith("_"):
            fields.append(one.target.id)
        elif isinstance(one, ast.FunctionDef) and not one.name.startswith("_"):
            is_property = any(isinstance(d, ast.Name) and d.id == "property" for d in one.decorator_list)
            members.append({"name": one.name, "code": one.name if is_property else signature(one), "about": text_of(one)})
    code = f"{node.name}({', '.join(fields)})" if fields and node.name != "Layer" else node.name
    return {"name": node.name, "code": code, "about": text_of(node), "members": members}


source = git("show", f"{version}:src/automation/python/pongocad/__init__.py")
module = ast.parse(source)
public = next(ast.literal_eval(n.value) for n in module.body if isinstance(n, ast.Assign) and n.targets[0].id == "__all__")
titles = [(source[: m.start()].count("\n") + 1, m[1]) for m in re.finditer(r"^# --- (.+?) -+$", source, re.M)]
groups: dict[str, list] = {}
for node in module.body:
    if isinstance(node, (ast.FunctionDef, ast.ClassDef)) and (node.name in public or node.name in ("Layers", "Model")):
        title = next((name for line, name in reversed(titles) if line < node.lineno), "Points")
        groups.setdefault(title, []).append(described(node))
write("api.json", [{"title": title, "items": items} for title, items in groups.items()])

# What is not on the branch of released versions yet has to be linked from the other one.
released = set(git("ls-tree", "-r", "--name-only", "origin/main", "docs/adr").split())
decisions = []
for path in git("ls-tree", "-r", "--name-only", version, "docs/adr").split():
    first = git("show", f"{version}:{path}").split("\n", 1)[0]
    number, title = re.fullmatch(r"# ADR (\d+): (.+)", first.strip()).groups()
    decisions.append({"number": number, "title": title, "file": path, "branch": "main" if path in released else "development"})
write("decisions.json", decisions)
print(f"{sum(map(len, groups.values()))} parts of the library, {len(decisions)} decisions")
