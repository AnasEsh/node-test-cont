from node:20-alpine

WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3007
CMD ["node", "index.js"]