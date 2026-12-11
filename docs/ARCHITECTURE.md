# Autonomous film production architecture

## Goal
Input: a screenplay, language, visual style, aspect ratio and target duration.
Output: an editable project plus a rendered film. The user may approve the storyboard before rendering.

## Proposed ChatGPT director contract
A secure backend accepts a screenplay and requests structured JSON, never executable generated code. Validate all fields and reject unsupported actions. Keep the model API key on the server, and require explicit configuration before sending scripts to a model provider.

### Project schema (future)
- project: title, language, fps, width, height, seed
- cast: stable character IDs, reference palette, rig specification, voice ID
- locations: reusable asset IDs, lighting, spatial anchors
- shots: start frame, duration, shot scale, camera transform, location ID
- tracks: character actions, keyframes, dialogue and audio references
- continuity: wardrobe, props, screen direction, physical constraints

### Current scene contract
`{title, duration, action, camera, dialogue}` where action is walk, idle or reach and camera is wide, medium or close.

## Proposed automated stages
1. Parse screenplay into beats, character relationships and locations.
2. Resolve reusable cast and environment assets.
3. Create storyboard and shot list with duration budgets.
4. Translate action intent into supported motion primitives.
5. Produce speech, phoneme cues and subtitles; align them with the timeline.
6. Render each frame, composite layers and encode audiovisual output.
7. Run checks for missing assets, invalid timing, continuity and export validity.
8. Deliver the project and video; permit scene-level revision.

## Acceptance criteria for the next release
- All scene references resolve; all time intervals are valid.
- Same input and seed reproduce the same visual timeline.
- Character proportions do not change between shots.
- No secret API key appears in browser bundles or repository history.
- A complete short film renders without manual frame editing.
- Unsupported model-generated actions produce actionable validation errors.
