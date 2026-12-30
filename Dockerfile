FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

# What the last builds left: a page that is open during an update still asks for its own files (names with a hash, src/city/zones and the workers). Kept for an hour and a half, longer would make the image heavy.
FROM ghcr.io/etozhealkhipce/almaty-2026/app:last AS before
RUN find /usr/share/nginx/html/assets -type f -mmin +90 -delete

FROM nginx:1.29-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=before /usr/share/nginx/html/assets /usr/share/nginx/html/assets
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
