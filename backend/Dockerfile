FROM node:lts

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . /app/

EXPOSE 3000
EXPOSE 4000

CMD ["npm", "start"]
