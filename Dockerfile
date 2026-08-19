FROM node:18-alpine

WORKDIR /app

copy package*.json ./

RUN npm install
copy . .


EXPOSE 6664

CMD ["npm","start"]