# Integraciones de Cartoon Factory AI

Este repositorio prepara el entorno de producción. No guarda ejecutables pesados ni modelos de voz dentro de Git: se instalan en la máquina o runner que renderiza.

## Componentes

- **FFmpeg / ffprobe:** ensamblan audio y vídeo, convierten formatos y permiten inspeccionar el MP4 final.
- **Piper TTS:** convierte el guion en voz sintética local. Requiere descargar por separado un modelo de voz compatible; el modelo no se incluye en Git.
- **Remotion:** crea escenas y animaciones con React/TypeScript. La composición inicial `LaCuentaAnimada` es un punto de partida vertical 1080x1920.
- **Rhubarb Lip Sync:** analiza el audio y genera marcas de visemas para sincronizar la boca de personajes 2D. Su ejecutable debe instalarse aparte en el entorno; el workflow lo reportará como pendiente hasta incorporarlo.
- **Blender:** herramienta de animación y render 3D. Se instala en Docker/CI, pero todavía no hay una escena 3D propia conectada al flujo.
- **GitHub Actions:** ejecuta validaciones automáticamente al subir cambios.

## Verificación local

```bash
npm install
npm run check
```

La comprobación marca cada ejecutable como OK o PENDIENTE. No significa que todos estén ya instalados en tu teléfono ni que se haya producido un episodio.

## Próximo paso técnico

Configurar Rhubarb con una versión estable y una licencia/descarga verificadas, añadir un modelo Piper en español y conectar guion → voz → visemas → composición Remotion → FFmpeg. Los modelos y binarios se descargan durante la preparación del entorno, nunca se suben al repositorio.
