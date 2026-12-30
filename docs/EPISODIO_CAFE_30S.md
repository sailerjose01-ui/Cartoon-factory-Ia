# Episodio — ¿Por qué el café de cada día te cuesta más de lo que crees?

**Marca:** La Cuenta Animada — Cada decisión tiene un precio.  
**Duración:** 30 s · 1080×1920 · 30 FPS · 6 bloques de 5 s.  
**Personaje:** Carterín.  
**Voz:** masculina, español latino (modelo Piper `es_MX-claude-high`), misma voz en las siete intervenciones; sin pitch shift artificial.

## Valores editables
- Precio diario del café: `coffeePrice` (por defecto de demostración: 3 USD).
- Precio de la bicicleta/meta: `targetPrice` (por defecto de demostración: 500 USD).
- Nombre de la meta: `targetName` (por defecto: tu bicicleta).

Los valores de demostración deben cambiarse por precios reales antes de publicar. La operación que aparece junta en pantalla es **precio del café × 30 días = total mensual**. La pila es una metáfora visual del gasto acumulado y se convierte en la bicicleta/meta.

## Guion de voz
| Tiempo | Voz masculina de Carterín |
|---|---|
| 0:00–0:05 | ¿A dónde se fue mi dinero este mes? |
| 0:05–0:10 | Es solo un cafecito, no pasa nada. |
| 0:10–0:15 | Pero lo tomo todos los días. |
| 0:15–0:20 | ¡Espera! ¿Todo eso gasté? |
| 0:20–0:25 | ¡Podría estar más cerca de mi bicicleta! |
| 0:25–0:28 | ¿Qué pequeño gasto te aleja de tu meta? |
| 0:28–0:30 | En el próximo episodio: compras impulsivas. |

## Producción
- Remotion: composición vertical, Carterín, tazas acumulándose, cámara y textos animados.
- Piper: siete clips con una voz masculina constante.
- FFmpeg: mezcla voz, música original y efectos de monedas, vapor, impacto y transición.
- GitHub Actions: render automático y artefacto MP4 descargable.
- Rhubarb no se usa en esta versión; el movimiento de boca todavía no tiene sincronización fonética real.

## Render
El workflow se ejecuta automáticamente cuando se actualiza el código de producción en la rama main. También puede iniciarse manualmente desde **Actions → La Cuenta Animada — Café diario 30s → Run workflow**. Descarga el artefacto `la-cuenta-animada-cafe-30s`.
