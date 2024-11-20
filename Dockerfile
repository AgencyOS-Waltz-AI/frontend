# Use a lightweight Node.js image
FROM node:18-slim 

#Install nginx 
RUN apt-get update -y && apt-get install -y nginx curl awscli vim procps

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

#Set Environment Variables before building the application

ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG DATABASE_URL
ARG DIRECT_URL
ARG NEXT_PUBLIC_REDIRECT_URL
ARG NEXT_OAUTH_REDIRECT_URL
ARG NODE_ENV

ENV NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
ENV DATABASE_URL=${DATABASE_URL}
ENV DIRECT_URL=${DIRECT_URL}
ENV NEXT_PUBLIC_REDIRECT_URL=${NEXT_PUBLIC_REDIRECT_URL}
ENV NEXT_OAUTH_REDIRECT_URL=${NEXT_OAUTH_REDIRECT_URL}
ENV NODE_ENV=${NODE_ENV}

# Build the application
RUN npm run build

# Install only production dependencies to reduce image size
RUN npm prune --production

#Copy Nginx configuration
RUN rm /etc/nginx/sites-available/default
COPY nginx.conf /etc/nginx/sites-available/default

# Copy the custom entrypoint script into the image
COPY entrypoint.sh /usr/local/bin/entrypoint.sh

# Make the script executable
RUN chmod +x /usr/local/bin/entrypoint.sh

# Set the custom entrypoint
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]

CMD ["npm", "start"]
