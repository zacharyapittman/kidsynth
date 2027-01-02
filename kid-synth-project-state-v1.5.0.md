# Kid Synth v1.5.0: project state (January 1, 2027)

## Goal
A simple synthesizer for anyone, not just kids, that looks fun but professional. A progressive web app that installs on a phone and saves progress. The name stays KidSynth.

## Working rules
- Don't write code or create files until I say so.
- Update the artifact and make a zip only when I ask.
- Versions are x.y.z. Every app change adds at least 0.0.1. Feature updates raise the middle number.
- The version in this file, in the app, the zip name and the artifact must match.

## Current build
v1.5.0: kid-synth-v1.5.0.zip. Test artifact not updated (still 1.3.1): https://claude.ai/artifact/4ytD7YuQr5xndck8qZCKZf
Run in headless Chromium: both layouts, Settings, Stereo/Mono, and device choice with test devices. Not tried in Safari or on a device.

## New in 1.5.0
- Settings: Audio output has Stereo and Mono buttons and a device list; sample rate, latency and peak-limit light removed
- Device list only where the browser can switch output (not Safari); names may need microphone permission
- Missing device falls back to the system default
- Audio output choices stay on the device and are not in backups
- Chorus is now stereo (two delays moving in opposite directions)
- Level meter under Volume kept; there was none in Settings

## Features
- Wave, ADSR, Tone, Wobble, Master; popouts allowed, no top bar
- Sine, triangle, square, saw; wave view; centered Lopsided
- Wobble targets: pitch, filter, volume
- Stereo chorus and reverb (3.5 s), on/off and amount
- Audio output: Stereo or Mono, device list where supported
- Analog button (saved with sounds, mappable)
- Waveforms up to 511 harmonics
- Computer keyboard: A to ; white keys, W E T Y U O P black keys, Z/X octave
- MIDI by mapping; sustain and pitch bend work unmapped; mod wheel target, range and takeover
- Saved sounds with Save, Delete, previous and next; backup and restore
- Updates only when chosen: Check for updates, then Install. sw.js unchanged.

## Open question
MIDI with Controller set to All did not work in MIDIWeb Browser (AUv3, iPad). Cause not found. Try MIDIWeb alone and inside the host.

## Still to check
- 1.4.0 by ear: loudness, stacked notes, resonance, Analog on and off
- Lopsided dragging stays smooth on the phone
- Stereo chorus by ear, on headphones and speakers; chorus level in Mono
- Device list on real hardware, including unplugging and Android
- New effects layout on the iPad and iPhone, upright and sideways
- Audio output section in Safari; CPU and crackles
- MIDI at launch, plug and unplug, Reconnect, last-message line
- Mod wheel range and takeover
- Range slider by touch, including handles close together
- Update to 1.5.0 with Check and Install (back up first)
- Saved sounds list on the iPhone 16 Pro
- Cutoff fix and volume by ear, headphones included
- Double-tap reset and chorus/reverb mapping on real devices
- MIDI with the Launchkey 49; stuck-knob fix on the Mac
- Backup and restore on a phone (skipped for now)
- Install and offline use; fit upright and sideways; multi-touch and magnifier

## Decided against
- Peak-limit warning and meter in Settings
- Arpeggiator, echo, live waveform display, scale lock, randomize, loop recorder
- "Tap to turn on sound" notice
