# Walkthrough videos of The Diamonds Test

`list.json` is the one list the dashboard and Steps 1-4 read (walk.js). Add a video: put the .mp4 (under 20 MB, 1080p H.264, faststart) and use the ready picture, then add its line to the list. No page has to change.

    {"page":"pitch","title":"Pitch","src":"https://cdn.jsdelivr.net/gh/jamesrobbins43/dojo-audio@<commit>/diamonds/videos/pitch.mp4","alt":"<the same file on raw.githubusercontent.com>","pic":"https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/diamonds-videos/diamonds/videos/pitch.webp"}

page = which play button plays it: intro, dashboard, pitch, speed, timing, memory, leaderboard (all on /diamonds; the middle five also as the Demo button in the tools), interface (only on the students dashboard). YouTube and Vimeo links work as src too.

Each video sits in a commit of its own (only one .mp4 per commit, so the video host never meets a big package); the list names that commit. The newest commit holds no .mp4 on purpose.
