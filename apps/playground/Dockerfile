FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
COPY public ./public
RUN npm run build

FROM builder AS private-runtime
RUN chown -R node:node /app
USER node
EXPOSE 5173
CMD ["npm", "run", "dev:private", "--", "--host", "0.0.0.0", "--port", "5173"]

FROM builder AS public-builder
COPY scripts/build-discovery.mjs ./scripts/
ARG PLAYGROUND_GA_MEASUREMENT_ID=""
RUN npm run build:public

FROM nginx:alpine AS public-runtime
ENV NGINX_ENVSUBST_FILTER=^PLAYGROUND_
COPY nginx/boundary.conf /opt/playground-nginx/boundary.conf
COPY nginx/public-runtime.conf.template /etc/nginx/templates/default.conf.template
COPY --from=public-builder /app/dist /usr/share/nginx/html
EXPOSE 80

FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
