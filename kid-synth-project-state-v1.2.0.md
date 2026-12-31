# Kid Synth v1.2.0: project state (December 30, 2026)

## Goal
A simple synthesizer for anyone, not just kids, that looks fun but professional. A progressive web app that installs on a phone and saves progress. The name stays KidSynth.

## Working rules
- Don't write code or create files until I say so.
- Update the artifact and make a zip only when I ask. (v1.2.0 was zip only, to save tokens.)
- Versions are x.y.z. Every app change adds at least 0.0.1. Feature updates raise the middle number.
- The version in this file, in the app, the zip name and the artifact must match.

## Current build
v1.2.0: kid-synth-v1.2.0.zip. The test artifact (https://claude.ai/artifact/4ytD7YuQr5xndck8qZCKZf) is still v1.1.0.
Smoke-tested in headless Chromium (phone-sized and desktop): reset, saved list, meter, chorus mapping, Settings. Not yet tried by ear, on a Mac or on a phone.

## New in 1.2.0
- Logo: separate tapered underline; app icons are "KS"
- Settings, Key Map and MIDI Map open with a normal tap (no long press)
- Double-click or double-tap resets knobs, faders and effect sliders to the loaded saved sound, or the built-in default
- Cutoff and other knobs apply while no note is playing
- Chorus and reverb stay visible in Key Map and MIDI Map
- Saved sounds list can no longer shrink to nothing
- "Octave" label
- About twice as loud at the same setting, with a level meter under Volume

## Features
- Wave, ADSR, Tone, Wobble, Master; popouts allowed, no top bar
- Sine, triangle, square, saw; wave view; centered Lopsided
- Wobble targets: pitch, filter, volume
- Chorus and reverb (3.5 s), on/off and amount
- Computer keyboard: A to ; white keys, W E T Y U O P black keys, Z/X octave
- MIDI by mapping; sustain and pitch bend work unmapped; mod wheel target and takeover settings
- Saved sounds with Save, Delete, previous and next; backup and restore
- Updates only when chosen: Check for updates, then Install. sw.js unchanged.

## Still to check
- Update from 1.1.0 to 1.2.0 with Check and Install (back up first)
- Saved sounds list on the iPhone 16 Pro
- Cutoff fix and new volume by ear, headphones included
- Double-tap reset and chorus/reverb mapping on real devices
- Mod wheel menus, MIDI with the Launchkey 49
- Stuck-knob fix on the Mac
- Backup and restore on a phone (skipped for now)
- Install and offline use; fit upright and sideways; multi-touch and magnifier

## Decided against
- Arpeggiator, echo, live waveform display, scale lock, randomize, loop recorder
