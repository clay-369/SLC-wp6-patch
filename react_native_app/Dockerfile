# Base image ophalen
FROM node:24-alpine

# stel node omgeving in, development of production
# standaard op production, compose overschrijft dit naar development bij build en run
ARG NODE_ENV=development
ENV NODE_ENV $NODE_ENV

# Default port 8081 for node
EXPOSE 8081

# installeer global packages
ENV NPM_CONFIG_PREFIX=/home/node/.npm-global
ENV PATH /home/node/.npm-global/bin:$PATH
RUN npm i --unsafe-perm --allow-root -g npm@latest expo-cli@latest

# installeer eerst dependencies op een andere locatie voor makkelijker app binding voor lokale ontwikkeling
# vanwege standaard /opt permissies moeten we de map met root aanmaken en rechten aanpassen
RUN mkdir /opt/react_native_app
WORKDIR /opt/react_native_app
ENV PATH /opt/react_native_app/.bin:$PATH
COPY package.json package-lock.json ./
RUN npm install

# kopieer broncode als laatste, omdat dit het meest verandert
WORKDIR /opt/react_native_app
# voor development gebruiken we bind mount volumes; uitcommentariëren voor productie
COPY . .

ENTRYPOINT ["npm", "run"]
CMD ["web"]