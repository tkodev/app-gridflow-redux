FROM node:24-bookworm-slim AS build
RUN corepack enable && corepack prepare pnpm@10.28.0 --activate
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile
ARG SERVICE
RUN pnpm exec turbo run build --filter=@gridflow/${SERVICE}
RUN pnpm --filter=@gridflow/${SERVICE} deploy --legacy --prod /bundle

FROM node:24-bookworm-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /bundle .
USER node
CMD ["node", "dist/main.js"]
