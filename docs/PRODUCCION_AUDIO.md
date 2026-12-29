# Audio y postproducción — Episodio piloto

## Voz
- Motor: Piper TTS.
- Modelo: `es_MX-claude-high`, voz española latinoamericana de alta calidad.
- Modelo descargado durante GitHub Actions; no se guarda el archivo binario de 63 MB en Git.
- La narración es original y se encuentra en `scripts/narracion.txt`.

## Música y efectos
`scripts/create_soundtrack.py` genera una banda sonora original mediante síntesis matemática, sin samples comerciales ni música protegida:
- cama ambiental cinematográfica de bajo volumen;
- pulsos graves para tensión;
- impactos en el gancho y los giros;
- whooshes para transiciones;
- campanillas breves para detalles de dinero.

## Mezcla
FFmpeg limpia graves y agudos innecesarios de la voz, aplica compresión ligera, mezcla música/efectos por debajo de la narración y limita picos. El MP4 final conserva el vídeo y añade AAC estéreo.

## Límites de esta versión
- La voz es narración en off, no diálogo de personajes.
- No hay lip-sync porque los personajes actuales no articulan fonemas.
- El score y los efectos son una primera banda sonora sintética original; la mezcla se debe escuchar y ajustar tras descargar el primer MP4.
- No se añade música comercial ni se copia audio del vídeo de referencia.
