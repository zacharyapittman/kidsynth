# Kid Synth v1.3.1: project state (January 1, 2027)

## Goal
A simple synthesizer for anyone, not just kids, that looks fun but professional. A progressive web app that installs on a phone and saves progress. The name stays KidSynth.

## Working rules
- Don't write code or create files until I say so.
- Update the artifact and make a zip only when I ask.
- Versions are x.y.z. Every app change adds at least 0.0.1. Feature updates raise the middle number.
- The version in this file, in the app, the zip name and the artifact must match.

## Current build
v1.3.1: kid-synth-v1.3.1.zip. Test artifact: https://claude.ai/artifact/4ytD7YuQr5xndck8qZCKZf
Script syntax checked only. Not run in a browser or tried on a device.

## New in 1.3.1
- Two-handle range slider with Reverse and Full range, in Settings (mod wheel) and MIDI Map
- Home screen version now follows the app version (it still showed 1.2.0 in 1.3.0)

## New in 1.3.0
- MIDI connects at launch and on return to the app; input list checked every 2 seconds
- Opening Settings rescans; Reconnect MIDI button
- Settings shows the last MIDI message and its input
- Mod wheel Min and Max per target, with Full range
- MIDI Map: Full range button and reverse hint

## Features
- Wave, ADSR, Tone, Wobble, Master; popouts allowed, no top bar
- Sine, triangle, square, saw; wave view; centered Lopsided
- Wobble targets: pitch, filter, volume
- Chorus and reverb (3.5 s), on/off and amount
- Computer keyboard: A to ; white keys, W E T Y U O P black keys, Z/X octave
- MIDI by mapping; sustain and pitch bend work unmapped; mod wheel target, range and takeover
- Saved sounds with Save, Delete, previous and next; backup and restore
- Updates only when chosen: Check for updates, then Install. sw.js unchanged.

## Open question
MIDI with Controller set to All did not work in MIDIWeb Browser (AUv3, iPad). Cause not found. Try MIDIWeb alone and inside the host.

## Still to check
- MIDI at launch, plug and unplug, Reconnect, last-message line
- Mod wheel range and takeover
- Range slider by touch, including handles close together
- Update to 1.3.1 with Check and Install (back up first)
- Saved sounds list on the iPhone 16 Pro
- Cutoff fix and volume by ear, headphones included
- Double-tap reset and chorus/reverb mapping on real devices
- MIDI with the Launchkey 49; stuck-knob fix on the Mac
- Backup and restore on a phone (skipped for now)
- Install and offline use; fit upright and sideways; multi-touch and magnifier

## Decided against
- Arpeggiator, echo, live waveform display, scale lock, randomize, loop recorder
- "Tap to turn on sound" notice
