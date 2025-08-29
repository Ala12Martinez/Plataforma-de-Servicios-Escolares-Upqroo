# Usa una imagen base de Node.js
FROM node:21

# Crea y establece el directorio de trabajo
WORKDIR /app

# Copia los archivos del backend
COPY package*.json ./
RUN npm install
COPY . .

# Expone el puerto en el que el backend escucha
EXPOSE 3000

# Comando para ejecutar la aplicación
CMD ["npm", "run", "start:prod"]
