# Mandatory video quality gate — La Cuenta Animada

Every new video task must use all six repository skills before implementation. Do not treat skill presence as skill execution.

## Required pre-production pass (all six)
1. Read `.agents/skills/explainer-video/SKILL.md`: one message, script-first, timed beats, storyboard.
2. Read `.agents/skills/motion-art-direction/SKILL.md`: define mood, palette, motion personality, easing, hero/support/texture and restraint.
3. Read `.agents/skills/animation-principles/SKILL.md`: specify anticipation, arcs, easing, stagger, follow-through and beat timing.
4. Read `.agents/skills/short-form-video/SKILL.md`: first-second hook, open loop, pattern interrupts, 9:16 safe areas and no dead air.
5. Read `.agents/skills/remotion-video/SKILL.md`: frame-driven deterministic composition, large subject, continuous motivated motion and render plan.
6. Read `.agents/skills/caption-animation/SKILL.md`: readable captions in safe areas; use verified word timestamps for karaoke. If only phrase timing exists, use phrase-level captions and never pretend they are word-synced.

## Proof episode creative plan
- Duration: exactly 10 seconds; 1080x1920; 30 fps.
- Core idea: small recurring expenses become a meaningful monthly amount.
- Visual metaphor: a coffee cup tips and turns into a stream of coins; Don Monedón reacts.
- Motion language: playful and warm; ease-out entrances, restrained overshoot, arc-based coin movement, staggered coins, secondary character/body movement and subtle ambient background.
- Sound: one consistent male Latin-American Spanish Piper voice, original low-volume music, discrete cup/coin accents.
- Captions: large high-contrast phrase-level captions inside mobile-safe areas. No fake word-level timing.
- No copyrighted footage or music.

## Proof render request — 2026-12-30
The user requested a 10-second proof render. Run the `proof-10s.yml` workflow and review the resulting MP4 before delivery.

## Mandatory render QA
1. Install and type-check/build the composition.
2. Render the complete MP4; do not call source code a finished video.
3. Inspect frames at 0s, 2s, 5s, 8s and 9.8s for clipping, character consistency, readable captions, visual continuity and broken geometry.
4. Verify with ffprobe: 1080x1920, 30 fps, 10.0 seconds, video and audio streams, non-zero file.
5. Listen to the complete audio and verify narration intelligibility, music ducking and sound-effect timing.
6. If any gate fails, fix and rerender. Never claim ready until all gates pass.

## Failure patterns to reject
- static character cutouts with no acting;
- arbitrary zooms or random motion;
- text that competes with the character or is too small;
- captions outside TikTok/Reels safe areas;
- music louder than speech;
- generic placeholder visuals;
- unverified word-level subtitle timing;
- passing codec checks without visual inspection.
