# dojo-audio

Audio for the Don't Give Up Dojo practice tools, streamed to the site through jsDelivr.

- `numbers-play-along/G/` – Numbers Play Along, key of G: play-along clips (`play-*.mp4`) and flash-card sections (`flash-*.mp4`), cut from the Numbers Play Along video. AAC 160 kbps; play-alongs -16 LUFS, flash cards -19 LUFS, peaks below -1.6 dBTP.
- `notes/` – CJ's own guitar, every string from the open note to fret 12 (`LowE-00.mp3` … `HighE-12.mp3`, 78 notes). Used by Find the Note and Steps Drill. Cleaned (hum notch, high-pass, between-partial noise and buzz turned down 20 dB after the pick attack), tuned to A440 within 3 cents, matched to -18.5 LUFS, 3.0 s long with the same fade for every note (full level to 2.0 s, silent at 3.0 s). MP3 192 kbps stereo, 48 kHz. Made 2026-12-18.
