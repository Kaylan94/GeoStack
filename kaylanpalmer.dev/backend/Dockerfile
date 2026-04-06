# This Dockerfile sets up the backend environment for the Kaylan Palmer portfolio website. 
# It uses Node.js and connects to a PostgreSQL database.
# Make sure to build the Docker image and run the container with the appropriate environment variables for database connection.
# The database connection variables are set in the .env file.
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

RUN npm run build

WORKDIR /app/src

CMD [ "node", "server.js" ]
