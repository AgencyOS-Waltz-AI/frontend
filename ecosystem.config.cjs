// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'waltz-ai frontend',
      script: 'pnpm',
      args: 'start',
      cwd: '/var/opt/frontend/app',
      watch: true,
      //    node_args: "-r dotenv/config",
      //    args: "dotenv_config_path=../.env"

      env: {
	    NEXT_PUBLIC_SUPABASE_URL: "https://ogynjtpkjmuesfhvzluk.supabase.co",
	    NEXT_PUBLIC_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9neW5qdHBram11ZXNmaHZ6bHVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjcxMTEwMjAsImV4cCI6MjA0MjY4NzAyMH0.C-D1cVn7dziN37FrEeuxNBYY5dF4fp-9dyeYteYtBgw",
	    DATABASE_URL: "postgresql://postgres.ogynjtpkjmuesfhvzluk:gIGggTAkc99KWC52@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true",
	    DIRECT_URL: "postgresql://postgres.ogynjtpkjmuesfhvzluk:gIGggTAkc99KWC52@aws-0-us-east-1.pooler.supabase.com:5432/postgres?pgbouncer=true&connection_limit=30&pool_timeout=20&connect_timeout=20",

	    NEXT_OAUTH_REDIRECT_URL:"https://app.dev.waltz-ai.com/auth/callback",

	    NODE_ENV: "production"
      }
    }
  ]
}
