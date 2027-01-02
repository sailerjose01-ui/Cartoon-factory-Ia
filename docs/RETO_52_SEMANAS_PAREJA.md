# Reto de ahorro de 52 semanas — pareja

**Marca:** La Cuenta Animada  
**Duración objetivo:** 48 s · **Formato:** 1080×1920 · 30 fps  
**Objetivo conjunto:** $13.780.000 COP  
**Objetivo por persona:** $6.890.000 COP  
**Mecánica:** cada integrante ahorra $5.000 × número de semana. La pareja deposita el doble cada semana.

## Verificación matemática
- Semana 1: $5.000 cada uno; $10.000 entre los dos.
- Semana 2: $10.000 cada uno; $20.000 entre los dos.
- Semana 14: $70.000 cada uno; $140.000 entre los dos.
- Semana 52: $260.000 cada uno; $520.000 entre los dos.
- Suma por persona: $5.000 × (1+2+…+52) = $6.890.000.
- Suma conjunta: $13.780.000.

## Idea central
Dos personas convierten una regla semanal sencilla en un ahorro conjunto de $13.780.000 al completar 52 semanas. La alcancía es el objeto continuo que conecta las escenas: empieza pequeña, recibe monedas y termina llena.

## Guion y storyboard (tiempos orientativos)
| Tiempo | Voz masculina | Acción / animación | Texto clave |
|---|---|---|---|
| 0–4 s | “¿Y si tú y tu pareja pudieran ahorrar casi catorce millones en un año?” | La pareja entra en arco desde lados opuestos, mira una montaña de billetes que cae detrás; reacción de sorpresa y mirada a cámara. Primer fotograma ya contiene la cifra. | ¿$13.780.000 EN 1 AÑO? |
| 4–9 s | “Con este reto de 52 semanas, pueden lograrlo paso a paso.” | La cámara se acerca a una alcancía central; el calendario de 52 casillas se despliega alrededor. | RETO 52 SEMANAS |
| 9–17 s | “La regla es simple: cada semana, cada uno guarda cinco mil pesos más que la semana anterior.” | Semana 1 y 2 se marcan; cada personaje deposita monedas en su propia alcancía. Brazos siguen el arco, monedas rebotan y las alcancías se comprimen ligeramente al recibirlas. | +$5.000 POR SEMANA |
| 17–25 s | “En la semana catorce, cada uno guarda setenta mil. Y el reto sigue creciendo.” | Calendario pasa rápido hasta 14; barra/torre de monedas crece en escalones; la pareja se anima mutuamente. | SEMANA 14 · $70.000 C/U |
| 25–34 s | “En la semana cincuenta y dos, cada uno aporta doscientos sesenta mil pesos.” | Cambio de plano con golpe musical; calendario aterriza en 52; ambos levantan sus alcancías llenas, esfuerzo y celebración. | SEMANA 52 · $260.000 C/U |
| 34–42 s | “Al final, cada persona reúne seis millones ochocientos noventa mil.” | Dos columnas de monedas se juntan; contador suma de forma legible, sin tapar caras. | $6.890.000 CADA UNO |
| 42–48 s | “¡Entre los dos, trece millones setecientos ochenta mil! ¿Aceptan el reto?” | La pareja choca las manos; billetes/monedas celebratorios, corazón aparece; cierre con ambas alcancías. | $13.780.000 ENTRE LOS DOS · ¿ACEPTAN? |

## Dirección de arte
- Inspiración de ritmo y lenguaje visual: pareja de protagonistas, fondos radiales saturados, calendario grande, alcancías rosadas, cifras gruesas con contorno y monedas/billetes flotantes.
- Crear personajes originales propios; no copiar personajes, marca de agua, usuario, composición exacta ni ilustraciones del video de referencia.
- Personaje A: camiseta amarilla, pantalón azul, pelo corto oscuro. Personaje B: blusa morada, falda morada, pelo oscuro largo. Mantener proporciones, ropa y rasgos en todas las escenas.
- Paleta: verde esmeralda de marca, crema, dorado/amarillo y morado de apoyo. Fondos radiales con cambios de color por beat.
- Escenario continuo: alcancía/calendario como eje; transiciones por acercamiento, giro o elementos que se convierten en el siguiente plano. Evitar pantallas de diapositivas.

## Jerarquía de movimiento
- **Hero:** actuación de pareja (anticipación, mirada, gesto, depósito, reacción y celebración), monedas y alcancías.
- **Support:** calendario que se voltea, contador que suma, pilas de monedas que crecen con stagger.
- **Texture:** billetes/monedas lentos en profundidad, fondo radial con deriva muy sutil.
- Entradas ease-out 300–500 ms; overshoot moderado en cifras/alcancías; arcos para monedas; follow-through de manos/cabello/ropa 40–80 ms; no más de un tercio de elementos en movimiento a la vez.
- Interrupt visual cada 2–4 s, con intervalos irregulares; cortes motivados por voz y acentos musicales.

## Audio y subtítulos
- Voz: masculina, español latino, cálida, segura y enérgica; ritmo aproximado 135–145 palabras/min.
- Música instrumental original o con licencia apta para redes, alegre y ascendente; bajar bajo la voz.
- SFX: whoosh suave en transiciones, tintineo por depósito, golpe blando al caer calendario, fanfarria corta en cifra final.
- Subtítulos en frases de 2–6 palabras, máximo dos líneas, alto contraste y dentro de zona segura. Si se usan subtítulos palabra por palabra, generar tiempos reales con Whisper sobre el audio final; no dividir frases uniformemente ni inventar tiempos.
- Mantener texto importante en zona central segura: despejar ~120 px arriba, ~320 px abajo y ~120 px a la derecha.

## Control de calidad obligatorio
1. Construir con Remotion y animación determinista basada en frames.
2. Generar voz final y transcribir con Whisper para tiempos reales.
3. Renderizar MP4 completo; inspeccionar al menos 8 fotogramas distribuidos por todos los beats.
4. Escuchar audio completo y comprobar voz clara, música debajo y SFX sincronizados.
5. Validar con ffprobe: 1080×1920, 30 fps, ~48 s, streams de vídeo y audio.
6. No marcar como terminado hasta superar todas las comprobaciones.
