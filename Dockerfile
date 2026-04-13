FROM node:20-alpine

WORKDIR /app
COPY backend/package.json backend/package-lock.json* ./
RUN npm install --production
COPY backend/src ./src
COPY docs ./docs

ENV NODE_ENV=production
EXPOSE 4000

CMD ["node", "src/index.js"]
