Global fallback song (plays on Home + whenever a month track is missing):
  song.mp3        ->  ./audio/song.mp3

Per-month dedicated folders (one track inside its own month folder;
currently seeded copies of song.mp3 — replace any file with that
month's real track, same path):
  jan/jan.mp3     feb/feb.mp3     mar/mar.mp3     apr/apr.mp3
  may/may.mp3     jun/jun.mp3     jul/jul.mp3     aug/aug.mp3
  sep/sep.mp3     oct/oct.mp3     nov/nov.mp3     dec/dec.mp3

Paths are set per month in data.js (audioSrc: ./audio/<month>/<month>.mp3).
If a month file is missing, playback falls back silently to ./audio/song.mp3.

Secret vault song (plays when the vault answer is correct):
  secret/secret.mp3   ->  ./audio/secret/secret.mp3 (path in data.js vault.successAudioSrc)
  Drop your special song at that path; currently seeded with song.mp3.
