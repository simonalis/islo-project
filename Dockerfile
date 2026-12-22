FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY src ./src
COPY build.mjs server.mjs ./
RUN npm run build && npm prune --omit=dev && mkdir -p data && chown -R node:node data
USER node
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.mjs"]
