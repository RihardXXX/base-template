FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY index.html ./index.html
COPY server.js ./server.js

EXPOSE 3000

CMD ["node", "server.js"]
