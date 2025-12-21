# Base image
FROM node:22-alpine

# Create app directory
WORKDIR /usr/src/app

# Install dependencies
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copy source code
COPY . .

# Expose application port
EXPOSE 3000

# Default to production mode; can be overridden at runtime
ENV NODE_ENV=production

# Start the application
CMD ["node", "src/index.js"]
