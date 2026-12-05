#!/usr/bin/env bash
# Aperçu -ql d'une scène de la série équations différentielles Tle, sous le VERROU COMMUN
# (celui du serveur de la file HD) et avec >= 2,5 Go libres. Un seul à la fois.
#   bash scripts/ql-equadiff.sh <fichier sans .py> <Classe>
# Sortie : manim/scripts/terminale/media-<fichier>-ql/videos/<fichier>/480p15/apercu-<fichier>.mp4
f=$1; c=$2; extra=${3:-}   # 3e argument facultatif : ex. "-r 540,960" pour un short 9:16
VERROU="C:/Users/FRED/AppData/Local/Claude-Data/claude_pzs8sxrjxfjjc/side-session-notes/local_b3fb1aff-2015-48b3-923f-9601de2506e4/hd-verrou.txt"
cd /c/Users/FRED/Documents/eleveai || exit 1
until ( set -o noclobber; echo "ql $f (tle-equadiff) $(date +%H:%M)" > "$VERROU" ) 2>/dev/null; do sleep 30; done
trap 'rm -f "$VERROU"' EXIT
until [ "$(powershell -NoProfile -Command "[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1KB)")" -ge 2560 ]; do sleep 30; done
echo "départ $(date +%T)"
PYTHONIOENCODING=utf-8 python -X utf8 -m manim render -ql $extra manim/scripts/terminale/$f.py $c -o apercu-$f --media_dir manim/scripts/terminale/media-$f-ql < /dev/null 2>&1 | tr '\r' '\n' | grep -E "File ready|Error|Traceback|RETARD" | tail -5
echo "fin $(date +%T)"
