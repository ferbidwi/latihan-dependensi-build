FROM node:20.11.1-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
CMD ["node", "-e", "console.log('service-b isolated runtime on same host')"]
