# Rhythm course: Strumming, Chords, Tempo (test version)

`rhythm-stages.html` is the whole tool in one file. It is not linked from any live page, and its scores stay in the browser (`dgu-rhythm-stages`).

- `core.js`: the course (rhythms, tempos, what opens what), the listening and the scoring. Change the course here.
- `app.html`: the screens of the three steps. In the code and in saved scores Tempo is stage 2 and Chords is stage 3; on screen Chords is Step 2 and Tempo Step 3.
- `band.py`: turns `../rhythm/band.html` (a copy of Diamonds Step 4 with a rhythm score) into the play-along of Chords.
- `python3 build.py` builds everything.
- `node tests/score.mjs <clips>` scores simulated strums; `node tests/run.cjs <out>` plays the page in Chrome with a simulated guitar.
- `latest.html`: the one link to share. It opens the page of the newest commit on this branch.
