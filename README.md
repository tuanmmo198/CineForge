# CineForge · Script-to-Film Studio

**An experimental autonomous animation pipeline built with ChatGPT.**

![CineForge production pipeline](docs/pipeline.svg)

## The vision

Enter a screenplay and let the studio handle the rest: narrative analysis, character design, shot planning, animation, dialogue, editing and rendering. ChatGPT acts as the creative and technical director, while a deterministic graphics engine turns structured instructions into editable animation. No generative image or video model is required.

## Try the current prototype

Download or clone this repository and open `index.html` in a modern desktop browser. Enter a short screenplay (one beat per line), choose the target duration, and click **Generate storyboard**. Review the result, edit the scene JSON, preview the film, then export a frame or WebM video. No API key is needed for the offline prototype.

## Production pipeline

| Stage | Responsibility | Status |
|---|---|---|
| Screenplay | Accept story text and target runtime | Implemented |
| AI director | Interpret intent, continuity and shot design with ChatGPT | Planned integration |
| Scene compiler | Convert narrative beats to a typed timeline | Offline baseline |
| Art department | Design consistent characters, props and sets | Procedural demo assets |
| Animation | Articulated poses, walking and gestures | Prototype |
| Cinematography | Wide, medium and close framing | Prototype |
| Audio | Voice casting, dialogue synthesis, sound design and lip sync | Planned |
| Post-production | Captions, cuts and video capture | Prototype (silent WebM) |
| Quality control | Validate scene structure, continuity and rendering | Partial |

## Architecture

```mermaid
flowchart TD
 A[Screenplay] --> B[Director: ChatGPT planned / offline compiler today]
 B --> C[Validated scene contract]
 C --> D[Asset and character registry]
 C --> E[Timeline and camera]
 D --> F[Procedural animation engine]
 E --> F
 F --> G[Canvas preview]
 G --> H[Video export]
 C -. planned .-> I[Voice and sound pipeline]
 I -. planned .-> H
```

## Engineering principles

- Preserve character identity and body proportions across shots.
- Use articulated vector rigs and editable keyframes instead of warping still images.
- Separate story planning from rendering; regenerate an individual scene without rebuilding the whole film.
- Keep scene data portable and human-editable.
- Never embed secret API keys in public client code.

## Repository layout

- `index.html` — Studio interface
- `compiler.js` — Offline screenplay-to-scene baseline
- `engine.js` — Vector renderer, animation, timeline and video capture
- `docs/pipeline.svg` — Original vector pipeline illustration
- `docs/ARCHITECTURE.md` — AI automation design and acceptance criteria
- `tests/compiler.test.cjs` — Compiler regression tests

## Roadmap

1. **Director:** connect a server-side ChatGPT workflow using validated structured scene output.
2. **Asset factory:** reusable character rigs, environments, props and style presets.
3. **Motion:** inverse kinematics, grounded foot placement, emotion and action blending.
4. **Audio:** multilingual voice, phoneme timing, sound layers and mixing.
5. **Render farm:** deterministic 1080p MP4, vertical and landscape formats, quality checks and resumable rendering.

## Current limitations

This is an early prototype, not a finished autonomous film generator. The offline compiler uses simple text heuristics, not ChatGPT inference. Scenes reuse a demo environment and character; the current video export is silent WebM and records in real time. Advanced character generation, audio, physics, MP4 and live model integration remain future work.

Developed with **ChatGPT** as a coding and creative collaborator.
