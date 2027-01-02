# bash update.sh <dashboard commit> <Steps 1-2 commit> <Steps 3-4 commit> "<message>": fetches those versions, builds test page + real copy, tests both, and pushes only if everything is good. Needs the clone of dojo-audio that push.sh uses
set -e; cd /home/user; K=/mnt/project-files/starter-kit; W=~/w; mkdir -p $W/src $W/out/live $W/pics
get(){ curl -sf "https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/$(gh api repos/jamesrobbins43/dojo-audio/commits/$1 --jq .sha)/diamonds/simple/$2.html" -o $W/src/$2.html; }
export KIT_DASH=$(gh api repos/jamesrobbins43/dojo-audio/commits/$1 --jq .sha); get $1 dashboard; curl -sf https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/$KIT_DASH/diamonds/simple/workouts.js -o $W/src/workouts.js; export WORKOUTS=$W/src/workouts.js; get $2 step1; get $2 step2; get $3 step3; get $3 step4
python3 -I $K/build.py $W/src $W/out --test; python3 -I $K/build.py $W/src $W/out/live
M=$W/mail; mkdir -p $M/before-one-login; cp $K/../mail/build-mail.py $K/../mail/mail-src.js $M/; cp $K/../mail/before-one-login/deploy.js $M/before-one-login/; python3 -I $M/build-mail.py $K/../leaderboard/worker.js
bash $K/tests/all.sh $W/out $W/pics | tee $W/pics/all.log; for z in "1280x800 8310" "390x780 8311"; do node $K/tests/live.js $W/out/live $M/deploy.js new $W/pics $z | grep -v "^ok" | tee -a $W/pics/all.log; done
if grep -q "FAIL\|ERR\| BAD" $W/pics/all.log; then echo "NOT PUSHED"; exit 1; fi; [ "$(grep -c 'ALL GOOD' $W/pics/all.log)" = 6 ] || { echo "NOT PUSHED: a test is missing"; exit 1; }
[ -n "$NOPUSH" ] && exit 0; bash $K/push.sh "$4"
