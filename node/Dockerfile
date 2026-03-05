FROM node:alpine

WORKDIR /app

COPY ***.json /app
RUN npm install

COPY index.js /app

CMD ["npm","run","start"]