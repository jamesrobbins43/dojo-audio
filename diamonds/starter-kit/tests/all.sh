# bash all.sh <folder build.py --test wrote> <folder for pictures>: everything side by side
D=$(dirname "$0"); i=0; mkdir -p "$2"; rm -f "$2"/*.txt; for z in 1280x800 390x780; do for w in dash steps; do i=$((i+1)); node $D/kit.js "$1" "$2" $z $((8280+i)) $w > "$2/$z-$w.txt" 2>&1 & done; done; wait; grep -h "FAIL\|ERR\|Error\|step .:.*>" "$2"/*.txt; tail -qn1 "$2"/*.txt
