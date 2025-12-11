FROM node:20-alpine

# Install bash and dependencies
RUN apk add --no-cache bash openssl libc6-compat

WORKDIR /app

# Copy package.json first for caching npm install
COPY package*.json ./
RUN npm install

# Copy the rest of the app
COPY . .

# Generate Prisma client inside image
RUN npx prisma generate

# Build Nest app
RUN npm run build

# Run the built app
CMD ["node", "dist/main.js"]

