FROM node:alpine

WORKDIR /app

COPY ***.json /app
RUN npm ci

COPY index.js /app

CMD ["npm","run","start"]