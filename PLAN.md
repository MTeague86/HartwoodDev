# Hartwood: Emberwatch — Implementation Plan

## Product brief

Build a polished, one-screen browser survival game. The player is the last warden of a
forest shrine, protecting its ember from shadow creatures until dawn. The experience
should be immediately playable, readable without a tutorial modal, and work with
keyboard, pointer, and touch.

## Experience goals

- **One clear verb:** move through the grove and automatically repel nearby shades.
- **Tension with recovery:** enemies arrive in increasingly dense waves; clearing a
  wave restores a little shrine health and gives a short breathing period.
- **Atmosphere:** moonlit forest, warm ember light, fireflies, subtle screen shake,
  particles, and concise sound cues generated with the Web Audio API.
- **Accessible controls:** WASD/arrow keys, click/touch movement, pause, mute, reduced
  motion support, and a clearly labeled start/restart action.
- **No build step:** static HTML/CSS/JavaScript that runs from any local web server.

## Build checklist

- [x] Create deterministic, testable game-state utilities.
- [x] Implement movement, auto-attack, enemy steering, waves, scoring, health, and loss.
- [x] Create a responsive canvas renderer with procedural forest art and particles.
- [x] Add a semantic HUD, title screen, game-over state, controls, and touch support.
- [x] Persist best score and expose pause/mute controls.
- [x] Add Node unit tests for core game rules.
- [x] Document local setup and controls.
- [x] Record implementation and tool-usage notes under `.logs/`.

## Tool plan and constraints

- **`$playwright-interactive`:** intended for browser inspection, interaction, and a
  final screenshot. This environment does not expose the skill or a Playwright browser,
  so browser validation is documented as unavailable rather than silently simulated.
- **`$imagegen`:** reviewed and applied as the asset decision framework. Its built-in
  image tool is not exposed in this environment and the API fallback is not authorized
  or configured, so the game uses original procedural canvas artwork and has no
  project-referenced generated bitmap.
- **`$openai-docs`:** followed the prescribed Codex manual helper path. The helper was
  run, but the official documentation host could not be resolved in this environment.

## Acceptance criteria

1. Start, play, pause, lose, and restart without a page refresh.
2. Input works from keyboard and pointer/touch.
3. Canvas remains sharp and correctly scaled after resize.
4. Best score survives reloads when local storage is available.
5. Core rules pass automated tests in Node.

