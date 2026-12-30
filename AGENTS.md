# Agent instructions — La Cuenta Animada

## Motion skills installed
This repository vendors selected MIT-licensed skills from:
- https://github.com/iart-ai/motion-skills
- https://github.com/iart-ai/tiktok-video-skills

Read the relevant skill before planning or changing video work:
- `.agents/skills/animation-principles/SKILL.md`: natural movement, easing, timing, anticipation and follow-through.
- `.agents/skills/explainer-video/SKILL.md`: story-first scripts, storyboards, narration and scene pacing.
- `.agents/skills/motion-art-direction/SKILL.md`: consistent visual and motion language.
- `.agents/skills/remotion-video/SKILL.md`: frame-driven React/Remotion implementation and render verification.
- `.agents/skills/short-form-video/SKILL.md`: vertical-video hooks, retention, pattern interrupts and safe areas.
- `.agents/skills/caption-animation/SKILL.md`: readable animated captions synchronized to real word timestamps.

## Project-specific creative rules
- Brand: **La Cuenta Animada**. Slogan: **Cada decisión tiene un precio**.
- Audience: Spanish-speaking young adults and adults; explain money and financial decisions through original stories.
- Characters include Don Monedón and Carterín. Preserve their established designs, personalities and proportions.
- Default delivery: vertical 1080x1920, 30 fps, Spanish narration, intentional music and sound effects.
- Favor expressive character acting, clear staging, strong silhouettes, readable typography and visual storytelling over static slides.
- Use a warm, distinctive palette consistent with the existing brand; do not default to generic neon-on-dark AI visuals.
- Hook immediately; keep visual changes purposeful and avoid dead air. Keep important content inside platform safe areas.
- All Remotion motion must be deterministic and frame-driven. Do not use timers, Date.now(), or Math.random() for animation.
- Captions must use verified word-level timestamps when karaoke/word-by-word timing is requested. Never invent timing by evenly splitting a sentence.
- Before claiming a video is ready, render and inspect representative frames across scenes, render the MP4, and validate resolution, frame rate, duration and audio.
- Do not replace the existing pipeline (Remotion, Piper, FFmpeg, GitHub Actions) without a clear technical reason.

## Attribution
The third-party skill documents above are reproduced in this repository under their respective MIT licenses. Original sources:
- https://github.com/iart-ai/motion-skills
- https://github.com/iart-ai/tiktok-video-skills


## Mandatory six-skill execution and quality gate
For every new or revised video, read and apply **all six** skill files listed above, not only the Remotion skill. Follow `docs/VIDEO_QUALITY_GATE.md` before implementation and before delivery. Record a concise pre-production plan (one idea, timed beats, art direction, motion hierarchy, hook, caption timing and audio plan). Do not call a render complete until the full MP4 has been generated, representative frames inspected, audio listened to, and ffprobe checks passed. Phrase-level captions are acceptable when only phrase timing exists; never label them word-synced. If any quality gate fails, fix and rerender.
