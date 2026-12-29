# Audio — Episodio 01: El café de todos los días

- Modelo: Piper `es_MX-claude-high`, descargado en CI.
- Se generan ocho clips independientes, uno por intervención, y se colocan en su tiempo de escena.
- Carterín recibe un pitch shift leve para diferenciarlo; Don Monedón conserva la voz base.
- La música y los efectos se sintetizan desde cero por `scripts/create_soundtrack.py`.
- FFmpeg mezcla, comprime ligeramente la voz y limita picos.

**Importante:** el movimiento de boca de esta versión es procedural y expresivo, no sincronización fonética exacta. Rhubarb sigue pendiente de instalar y conectar para visemas reales.
