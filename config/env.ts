export const ENV = {
  AWS_DEFAULT_REGION: process.env.NEXT_PUBLIC_DEFAULT_REGION || 'us-east-1',
  AWS_EMAIL_REGION_MAPPER_URL:
    process.env.NEXT_PUBLIC_CLOUDFRONT_EMAIL_REGION_MAPPER_URL || '',

  BASE_URL_DEFAULT:
    process.env.NEXT_PUBLIC_MATOMO_API_URL || 'http://localhost:8000/py',
  BASE_URL_US:
    process.env.NEXT_PUBLIC_MATOMO_API_URL_US || 'http://localhost:8000/py',
  BASE_URL_EU:
    process.env.NEXT_PUBLIC_MATOMO_API_URL_EU || 'http://localhost:8000/py'
}
