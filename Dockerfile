# Use a lightweight Node.js image
FROM node:18-slim 

# Install nginx and other required packages
RUN apt-get update -y && apt-get install -y nginx curl awscli vim procps

# Install pnpm
RUN npm install -g pnpm

# Set the working directory in the container
WORKDIR /app

# Copy package.json and pnpm-lock.yaml to the container
COPY package.json ./
COPY pnpm-lock.yaml ./

# Install dependencies using pnpm
RUN pnpm install

# Copy the rest of the application code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Set Environment Variables before building the application
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG DATABASE_URL
ARG DIRECT_URL
ARG NEXT_PUBLIC_REDIRECT_URL
ARG NEXT_OAUTH_REDIRECT_URL
ARG NODE_ENV
ARG NEXT_PUBLIC_MATOMO_API_URL
ARG NEXT_PUBLIC_BACKEND_API_URL
ARG NEXT_PUBLIC_DOMAIN
ARG SUPABASE_SECRET_KEY
ARG NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
ARG ANTHROPIC_API_KEY
ARG NODE_OPTIONS="--max-old-space-size=4096"

ENV NODE_OPTIONS=${NODE_OPTIONS}
ENV NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
ENV DATABASE_URL=${DATABASE_URL}
ENV DIRECT_URL=${DIRECT_URL}
ENV NEXT_PUBLIC_REDIRECT_URL=${NEXT_PUBLIC_REDIRECT_URL}
ENV NEXT_OAUTH_REDIRECT_URL=${NEXT_OAUTH_REDIRECT_URL}
ENV NODE_ENV=${NODE_ENV}
ENV NEXT_PUBLIC_BACKEND_API_URL=${NEXT_PUBLIC_BACKEND_API_URL}
ENV NEXT_PUBLIC_MATOMO_API_URL=${NEXT_PUBLIC_MATOMO_API_URL}
ENV NEXT_PUBLIC_DOMAIN=${NEXT_PUBLIC_DOMAIN}
ENV SUPABASE_SECRET_KEY=${SUPABASE_SECRET_KEY}
ENV NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=${NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}
ENV ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}

# Build the application using pnpm
RUN pnpm run build

# Install only production dependencies to reduce image size
RUN pnpm prune --prod

# Copy Nginx configuration
RUN rm /etc/nginx/sites-available/default
COPY nginx.conf /etc/nginx/sites-available/default

# Copy the custom entrypoint script into the image
COPY entrypoint.sh /usr/local/bin/entrypoint.sh

# Make the script executable
RUN chmod +x /usr/local/bin/entrypoint.sh

# Set the custom entrypoint
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]

CMD ["pnpm", "start"]