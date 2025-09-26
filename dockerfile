# Base image
FROM node:20

# Working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy rest of the code
COPY . .

# Expose port
EXPOSE 4000

# Start the app
CMD ["node", "index.js"]
