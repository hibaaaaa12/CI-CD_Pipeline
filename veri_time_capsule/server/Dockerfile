FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

# Writable data folder owned by the non-root user
RUN mkdir /data && chown node:node /data
ENV DATA_FILE=/data/data.json

USER node
EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=3s \
  CMD node -e "fetch('http://localhost:5000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "index.js"]