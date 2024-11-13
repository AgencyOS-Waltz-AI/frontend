const { cloudfront } = require('../config/aws');
const AppError = require('../utils/appError');

class CloudFrontService {
  constructor() {
    this.distributionCache = new Map();
  }

  async getOrCreateDistribution(bucketName) {
    try {
      if (this.distributionCache.has(bucketName)) {
        return this.distributionCache.get(bucketName);
      }

      const distributions = await cloudfront.listDistributions().promise();
      const existingDistribution = distributions.DistributionList.Items.find(
        dist => dist.Origins.Items[0].DomainName === `${bucketName}.s3.${process.env.AWS_REGION}.amazonaws.com`
      );

      if (existingDistribution) {
        const distributionUrl = `https://${existingDistribution.DomainName}`;
        this.distributionCache.set(bucketName, distributionUrl);
        return distributionUrl;
      }

      const result = await this.createDistribution(bucketName);
      return result;
    } catch (error) {
      throw new AppError(`Failed to manage CloudFront distribution: ${error.message}`, 500);
    }
  }

  async createDistribution(bucketName) {
    const params = {
      DistributionConfig: {
        CallerReference: `${bucketName}-${Date.now()}`,
        Comment: `Distribution for ${bucketName}`,
        DefaultCacheBehavior: {
          ForwardedValues: {
            Cookies: { Forward: 'none' },
            QueryString: false
          },
          MinTTL: 0,
          TargetOriginId: bucketName,
          TrustedSigners: { Enabled: false, Quantity: 0 },
          ViewerProtocolPolicy: 'redirect-to-https'
        },
        Enabled: true,
        Origins: {
          Quantity: 1,
          Items: [{
            DomainName: `${bucketName}.s3.${process.env.AWS_REGION}.amazonaws.com`,
            Id: bucketName,
            S3OriginConfig: {
              OriginAccessIdentity: ''
            }
          }]
        }
      }
    };

    const result = await cloudfront.createDistribution(params).promise();
    const distributionUrl = `https://${result.Distribution.DomainName}`;
    this.distributionCache.set(bucketName, distributionUrl);
    return distributionUrl;
  }
}

module.exports = new CloudFrontService(); 