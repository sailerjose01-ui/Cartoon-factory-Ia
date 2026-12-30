# Cartoon Factory AI — La Cuenta Animada

Sistema de producción de episodios animados originales para **La Cuenta Animada**.  
Eslogan: **Cada decisión tiene un precio**.

## Episodio activo
**EP. 01 — El café de todos los días**  
- 60 segundos, vertical 1080×1920, 30 FPS.
- 8 escenas de 7,5 segundos (225 fotogramas cada una).
- Personajes: Don Monedón y Carterín.
- Remotion: escenas vectoriales animadas y composición.
- Piper: diálogos por escena; Carterín con timbre diferenciado.
- FFmpeg: mezcla de voz, música y efectos.
- GitHub Actions: render automático y artefacto MP4.

## Cómo producirlo
En GitHub: abre **Actions → Cartoon Factory — El café de todos los días → Run workflow**.  
Al terminar, entra al run y descarga el artefacto **la-cuenta-animada-episodio-01**.

En un equipo con Node.js, Python, FFmpeg y Piper:
```bash
npm install
python -m pip install piper-tts
python scripts/create_soundtrack.py
python scripts/render_audio.py
npx remotion browser ensure
npx remotion render src/remotion/index.ts LaCuentaAnimada out/video-sin-audio.mp4
ffmpeg -y -i out/video-sin-audio.mp4 -i out/dialogos.wav -i out/banda-sonora.wav -filter_complex "[1:a]volume=1[voice];[2:a]volume=0.28[music];[voice][music]amix=inputs=2:duration=longest:dropout_transition=0,alimiter=limit=0.92[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t 60 out/la-cuenta-animada-episodio-01.mp4
```

## Documentación
- [Storyboard y guion técnico](docs/EPISODIO_01_CAFE.md)
- [Integraciones](docs/INTEGRACIONES.md)
- [Producción de audio](docs/PRODUCCION_AUDIO.md)

## Estado honesto de integraciones
- Remotion: integrado en la composición.
- Piper: integrado en el workflow de voces.
- FFmpeg/ffprobe: integrado para montaje y verificación.
- Rhubarb: pendiente de integración fonética real; por ahora la boca tiene movimiento procedural.
- Blender: no requerido para este episodio 2D.
- GitHub Actions: automatiza el render en runner de GitHub.

## Episodio de 30 segundos — El café diario

Nuevo flujo manual: **Actions → La Cuenta Animada — Café diario 30s → Run workflow**. Permite introducir el precio real del café, el precio de la meta y su nombre. El MP4 aparece como artefacto `la-cuenta-animada-cafe-30s`.

- Composición: `src/remotion/coffee30-index.ts`.
- Guion y producción: [docs/EPISODIO_CAFE_30S.md](docs/EPISODIO_CAFE_30S.md).
- Voz: Piper `es_MX-claude-high`, masculina y constante para Carterín.
- Audio: música y efectos originales mezclados con FFmpeg.
- Subtítulos: diálogos completos por bloque de cinco segundos; sincronía por bloque, no palabra a palabra.

Los precios iniciales del workflow son valores de demostración (6.000 COP por café y 900.000 COP para la bicicleta); cámbialos por los valores reales antes de publicar.


## Mandatory quality process
All six Motion Skills must be read and applied to every new video. The checklist and proof render are documented in [docs/VIDEO_QUALITY_GATE.md](docs/VIDEO_QUALITY_GATE.md). The 10-second proof composition is `src/remotion/RootProof10.tsx`; run it from **Actions → La Cuenta Animada — Proof 10s → Run workflow**. Download artifact `la-cuenta-animada-prueba-10s` after the workflow succeeds. A successful render is not considered visually approved until representative frames and the full audio have been inspected.
