# CineForge — AI Video Generator & Text-to-Animation Studio

**An experimental, self-hosted AI filmmaking tool built with ChatGPT. Turn a screenplay into a storyboard, procedural 2D animation and a video preview.**

![GitHub stars](https://img.shields.io/github/stars/tuanmmo198/CineForge?style=flat-square) ![Version](https://img.shields.io/badge/version-0.2.0-20b2aa?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-Canvas-F7DF1E?style=flat-square) ![OpenAI](https://img.shields.io/badge/OpenAI-Responses_API-412991?style=flat-square)

**Write the story. Let CineForge make the movie.**

Looking for a script-to-video tool, AI storyboard generator, cartoon video maker or a code-driven alternative to generative video? CineForge explores a different approach: AI plans the scenes, and a procedural animation engine draws the frames. Run the offline demo without an API key, or configure the optional OpenAI API director.

If this project is useful or you want to follow its development, consider giving it a ⭐ on GitHub. Issues, feedback and contributions are welcome.

![12-second procedural animation demo](docs/demo.gif)

*Animated preview: 96 sampled frames rendered from the current engine via the SVG adapter, encoded as a looping GIF. No generated images or video models.*

![CineForge production pipeline](docs/pipeline.svg)

## Preview: The Haunted Village

These three stills are exported from the existing engine drawing commands using an SVG adapter, not AI-generated concept art.

| Wide shot | Medium shot | Close shot |
|---|---|---|
| ![Wide camera frame](docs/demo-shot-1.svg) | ![Medium camera frame](docs/demo-shot-2.svg) | ![Close camera frame](docs/demo-shot-3.svg) |

### Quick start (offline, no API key)

```bash
git clone https://github.com/tuanmmo198/CineForge.git
cd CineForge
```

Open `index.html` in a modern browser. Try the screenplay in [examples/haunted-village.txt](examples/haunted-village.txt), generate the storyboard, press Play, and export a silent WebM clip. For development, run `npm test` with Node.js 20+.

## Features at a glance

- AI script-to-video planning with the optional ChatGPT Director
- Automatic storyboard generation from text
- Editable scene JSON, video timeline and cinematic camera framing
- Programmatically drawn 2D cartoon characters and articulated animation
- Local browser preview, PNG frames and silent WebM export
- English and Vietnamese screenplay input; no external image assets required

## The vision

Enter a screenplay and let the studio handle the rest: narrative analysis, character design, shot planning, animation, dialogue, editing and rendering. ChatGPT acts as the creative and technical director, while a deterministic graphics engine turns structured instructions into editable animation. No generative image or video model is required.

## V0.2 — ChatGPT Director

Requires Node.js 20+. Set `OPENAI_API_KEY` in your environment (PowerShell: `$env:OPENAI_API_KEY = 'your-key'`), optionally set `OPENAI_MODEL` (default `gpt-4.1-mini`), then run `npm start`. Open http://127.0.0.1:8787 and select **ChatGPT Director (API)**. AI mode sends the screenplay to OpenAI and may incur API charges. Never commit your key. Run `npm test` for mocked regression tests. Offline mode requires no key.

The server requests structured scene JSON, validates supported motion and camera primitives, normalizes shot durations, and preserves existing projects on errors. Live API execution requires a configured key and has not yet been verified.

## Try the current prototype

Download or clone this repository and open `index.html` in a modern desktop browser. Enter a short screenplay (one beat per line), choose the target duration, and click **Generate storyboard**. Review the result, edit the scene JSON, preview the film, then export a frame or WebM video. No API key is needed for the offline prototype.

## Production pipeline

| Stage | Responsibility | Status |
|---|---|---|
| Screenplay | Accept story text and target runtime | Implemented |
| AI director | Interpret intent, continuity and shot design with ChatGPT | Implemented; requires API key |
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
 A[Screenplay] --> B[Director: OpenAI API or offline compiler]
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

1. **Director:** expand the scene contract and verify live API access.
2. **Asset factory:** reusable character rigs, environments, props and style presets.
3. **Motion:** inverse kinematics, grounded foot placement, emotion and action blending.
4. **Audio:** multilingual voice, phoneme timing, sound layers and mixing.
5. **Render farm:** deterministic 1080p MP4, vertical and landscape formats, quality checks and resumable rendering.

## Current limitations

This is an early prototype, not a finished autonomous film generator. Offline mode uses heuristics; API mode uses model inference when configured. Scenes reuse a demo environment and character; the current video export is silent WebM and records in real time. Advanced character generation, audio, physics and MP4 remain future work.

Developed with **ChatGPT** as a coding and creative collaborator.

## Frequently asked questions

**Can CineForge generate videos from text?** Yes, the prototype turns short script beats into an animated preview and exports silent WebM using a reusable character and environment.

**Is an AI subscription required?** No for the offline compiler. The optional AI director requires an OpenAI API key and may incur usage charges.

**Is it an alternative to text-to-video diffusion models?** It is an experimental code-driven approach, not a photorealistic video model. Animation remains structured and editable.

**Can I create a full animated movie?** That is the long-term goal. Current capabilities and limitations are documented above.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for starter tasks and [CHANGELOG.md](CHANGELOG.md) for release history. Security guidance is in [SECURITY.md](SECURITY.md).
