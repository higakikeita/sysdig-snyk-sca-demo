FROM node:18-bullseye-slim

LABEL org.opencontainers.image.source="https://github.com/keitahigaki-prog/sysdig-snyk-sca-demo"
LABEL org.opencontainers.image.title="sysdig-snyk-sca-demo"
LABEL org.opencontainers.image.description="Sysdig x Snyk SCA enrichment verification demo app"

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY index.js ./

EXPOSE 3000

CMD ["node", "index.js"]
