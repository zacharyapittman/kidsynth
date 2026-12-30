# Kid Synth v1.1.0: project state (December 29, 2026)

## Goal
A simple synthesizer for kids that looks fun but still professional. It should end up as a progressive web app that installs on a phone and saves progress.

## Working rules
- Update the artifact; make a zip only when I ask.
- Don't update the app until I say so.
- Versions are x.y.z, starting at v1.0.0. Every app change adds at least 0.0.1, downloaded or not. Feature updates raise the middle number.
- The version in this file, in the app and on the artifact must match.

## Current build
v1.1.0. Script syntax checked only; not yet tried in a browser, on a Mac or on a phone.
- Test artifact: https://claude.ai/artifact/4ytD7YuQr5xndck8qZCKZf
- Installable zip: kid-synth-v1.1.0.zip (matches the artifact, plus install, update and offline files)
- One main screen, popouts allowed, no top bar. Block order: Wave, ADSR, Tone, Wobble, Master
- Four wave types as icon buttons; wave view shows + (push) and - (pull) of the wave as generated
- Lopsided is centered: right makes the top tall and narrow, left flips it (looks different, sounds the same)
- ADSR faders; max attack 6 s, max release 8 s
- Knobs for cutoff, resonance, volume, lopsided, wobble speed and amount
- Wobble (LFO) targets: pitch, filter, volume
- Chorus and reverb (3.5 s tail), each with on/off and amount slider
- Handwritten 80s-style KidSynth logo (Yellowtail lettering), also the app icon
- Computer keyboard: A to ; play white keys, W E T Y U O P black keys, Z/X octave
- Key Map and MIDI Map show a label on each mapped control, only while open
- MIDI for any controller by mapping; sustain and pitch bend work unmapped
- Settings: controller, note channel, velocity, Knob and Fader Takeover, mod wheel target (None, wobble amount or speed, cutoff, resonance, volume, lopsided, chorus, reverb), mod wheel takeover (jump, pick-up, value scaling; default pick-up)
- Mod wheel sweeps the full range of its target
- Saved sounds in a dropdown with Save and Delete; previous and next buttons
- Backup and restore of sounds, key map, MIDI map, settings and current sound
- Updates only when chosen: Check for updates, then Install. sw.js should stay unchanged; each release updates version.json
- v1.0.2 will still move to 1.1.0 by itself

## Still to check
- Everything new in 1.1.0
- Backup and restore on a phone
- Check and Install between two hosted versions
- The stuck-knob fix on the Mac where it happened
- MIDI with the Launchkey 49, from a hosted copy
- Key Map, MIDI Map and Settings, upright and sideways
- Multi-touch and magnifier on a real phone
- Fit, knob feel and sound, upright and sideways
- Chorus and reverb controls are hidden while a map is open, so they may not be mappable there

## Decided against
- Extras: arpeggiator, echo, live waveform display, scale lock, randomize, loop recorder
