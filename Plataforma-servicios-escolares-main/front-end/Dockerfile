# Usa una imagen base de Node.js
FROM node:21 AS builder

ENV NPM_CONFIG_LOGLEVEL=warn
ENV NPM_CONFIG_RETRY=5

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos del frontend y construye la aplicación
COPY package*.json ./
RUN npm cache clean --force && npm install
COPY . .
RUN npm run build

# Usa una imagen de servidor web para servir el frontend
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html

# Copia el archivo de configuración de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expone el puerto donde Nginx servirá el frontend
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
