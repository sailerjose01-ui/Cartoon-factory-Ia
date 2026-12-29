FROM node:20-bookworm
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg blender python3 python3-pip python3-venv && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN python3 -m venv /opt/piper-venv && /opt/piper-venv/bin/pip install --no-cache-dir piper-tts
ENV PATH="/opt/piper-venv/bin:${PATH}"
CMD ["npm","run","check"]
