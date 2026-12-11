# CineForge

**A code-driven animation studio built with ChatGPT.**

CineForge explores deterministic, editable animated filmmaking without generative video or image models.

## Run the MVP
Clone or download this repository, then open `index.html` in a modern browser. No installation or external assets required.

## Implemented
- Original procedural vector character with articulated arms and legs
- Walking, idle and reaching animation, blinking and mouth motion
- Three camera scales and a three-shot horror demonstration
- JSON scene editor, storyboard, playback and timeline scrubbing
- Dialogue captions and PNG frame export at 1280 × 720

Each scene defines `title`, `duration`, `action` (`walk`, `idle`, `reach`), `camera` (`wide`, `medium`, `close`) and `dialogue`.

## Project structure
- `index.html` — studio interface
- `engine.js` — Canvas renderer, character animation and timeline

## Roadmap
- [ ] Full screenplay compiler
- [ ] Advanced skeletal rigs and inverse kinematics
- [ ] Audio-driven lip sync and voice recording
- [ ] Editable lighting, backgrounds and camera keyframes
- [ ] 1080p MP4 rendering
- [ ] Multi-character scenes and asset library

## Status
Early prototype, not a production-ready animation tool. Built with ChatGPT as a coding and creative collaborator.
