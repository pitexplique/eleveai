#!/bin/bash
# commit-cles-primitives.sh "<message>" <json:prefixe>... -- <chemins ordinaires>...
# Copie de manim/poste2/commit-cles-exp.sh (série primitives et intégrales, 06/12/2026) : commit avec un INDEX
# TEMPORAIRE = HEAD + NOS clés des JSON partagés + nos fichiers ; l'index réel n'est mis à jour que pour ces chemins.
# Les autres modifications non commitées des JSON partagés restent dans la copie de travail, intactes.
cd /c/Users/FRED/Documents/eleveai || exit 1
msg=$1; shift; T=$(mktemp -d); export GIT_INDEX_FILE=$T/index; git read-tree HEAD
declare -a chemins
while [ $# -gt 0 ] && [ "$1" != "--" ]; do f=${1%%:*}; p=${1#*:}
  python -X utf8 manim/outils-commit-cles.py "$f" "$T/sortie.json" "$p" || exit 1
  b=$(git hash-object -w "$T/sortie.json"); git update-index --add --cacheinfo 100644,$b,"$f"; chemins+=("$f:$b"); shift; done
shift
for f in "$@"; do b=$(git hash-object -w "$f"); git update-index --add --cacheinfo 100644,$b,"$f"; chemins+=("$f:$b"); done
tree=$(git write-tree); old=$(git rev-parse HEAD)
c=$(printf '%s\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n' "$msg" | git commit-tree $tree -p $old)
git update-ref refs/heads/main $c $old || exit 1; unset GIT_INDEX_FILE
for x in "${chemins[@]}"; do git update-index --add --cacheinfo 100644,${x##*:},${x%:*}; done
rm -r "$T"; git log --oneline -1; git show --stat HEAD | tail -n +6
