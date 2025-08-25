# frontend/Dockerfile
FROM node:20-alpine
WORKDIR /app

# install deps first so they can be cached
COPY package*.json ./
RUN npm ci

# copy source separately
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev"]