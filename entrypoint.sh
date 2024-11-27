#!/bin/sh

# Exit immediately if a command exits with a non-zero status
set -e

echo "Running custom entrypoint script..."

# echo "Copying SSL cert files from S3"

# # mkdir -p /etc/letsencrypt/live/app.test.waltz-ai.com/
# # aws s3 cp s3://waltz-ai-testing-devops-bucket/ssl-certs/app.test.waltz-ai.com/fullchain.pem /etc/letsencrypt/live/app.test.waltz-ai.com/
# # aws s3 cp s3://waltz-ai-testing-devops-bucket/ssl-certs/app.test.waltz-ai.com/privkey.pem /etc/letsencrypt/live/app.test.waltz-ai.com/
# # aws s3 cp s3://waltz-ai-testing-devops-bucket/ssl-certs/app.test.waltz-ai.com/options-ssl-nginx.conf /etc/letsencrypt/options-ssl-nginx.conf
# # aws s3 cp s3://waltz-ai-testing-devops-bucket/ssl-certs/app.test.waltz-ai.com/ssl-dhparams.pem /etc/letsencrypt/ssl-dhparams.pem

echo "starting nginx"
service nginx start 

# Execute the command passed as arguments to the container
exec "$@"