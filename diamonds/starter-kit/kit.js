/* RHYTHM GUITAR STARTER KIT (CJ Dec 31 2026, this name since Jan 1 2027): what is in the kit's dashboard and steps. CJ is still deciding: change it HERE, run build.py, push. Nothing else has to change. */
window.DGU_KIT = {
  name: 'Rhythm Guitar Starter Kit',                   // (CJ) the name students read
  key: 'G',                                           // (CJ) one key, nobody is asked for it
  kinds: ['open', 'triad'],                           // (Claude) ['open'] = only Open Chords, then "Which chords?" is not asked either
  tabs: ['growth', 'chords', 'workouts', 'videos', 'support'],    // (CJ: workouts, Jan 1) (Claude) also possible: 'profile' (church, band, gear)
  chordRow: true,                                     // (Claude) the chords of the key with their diagrams on the first tab
  keyWorkout: false,                                  // the card for the Dojo's Key Workout on the first tab: off since the Workouts tab is there
  leaderboards: false                                 // (Claude) the daily audition there is in every key
};
