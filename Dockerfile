# Etapa de construcción
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --frozen-lockfile
COPY . .
RUN npm run build

# Etapa de producción
FROM nginx:alpine
# Copia los archivos de construcción optimizados de React a la carpeta de Nginx
COPY --from=build /app/dist /usr/share/nginx/html
# Copia la configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Expone el puerto 80, que es el puerto predeterminado de Nginx
EXPOSE 80
# Comando para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]