# Use Node
FROM node:18

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# Inject environment variables (IMPORTANT!)
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Expose frontend port
EXPOSE 3000

# Start React dev server
CMD ["npm", "start"]

