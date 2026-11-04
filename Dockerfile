
# Базовий образ Node.js
FROM node:24-bookworm-slim

# Робочий каталог усередині контейнера
WORKDIR /app

# Копіюємо файли залежностей
COPY package.json package-lock.json ./

# Встановлюємо залежності
RUN npm ci

# Копіюємо вихідний код застосунку
COPY . .

# Порт сервера Vite
EXPOSE 5173

# Запуск сервера розроблення
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
