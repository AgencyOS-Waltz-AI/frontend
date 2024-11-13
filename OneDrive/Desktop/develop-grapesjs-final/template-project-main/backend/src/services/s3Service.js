const { s3 } = require('../config/aws');
const AppError = require('../utils/appError');

class S3Service {
  async createBucket(bucketName) {
    try {
      await s3.createBucket({
        Bucket: bucketName,
      }).promise();

      await s3.putPublicAccessBlock({
        Bucket: bucketName,
        PublicAccessBlockConfiguration: {
          BlockPublicAcls: false,
          BlockPublicPolicy: false,
          IgnorePublicAcls: false,
          RestrictPublicBuckets: false
        }
      }).promise();

      const bucketPolicy = {
        Version: '2012-10-17',
        Statement: [{
          Sid: 'PublicReadGetObject',
          Effect: 'Allow',
          Principal: '*',
          Action: 's3:GetObject',
          Resource: `arn:aws:s3:::${bucketName}/*`
        }]
      };

      await s3.putBucketPolicy({
        Bucket: bucketName,
        Policy: JSON.stringify(bucketPolicy)
      }).promise();

      return true;
    } catch (error) {
      throw new AppError(`Failed to create bucket: ${error.message}`, 500);
    }
  }

  async uploadFile(bucketName, key, file, contentType) {
    try {
      await s3.putObject({
        Bucket: bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: contentType
      }).promise();
    } catch (error) {
      throw new AppError(`Failed to upload file: ${error.message}`, 500);
    }
  }

  async getNextFolderNumber(bucketName) {
    try {
      const listParams = {
        Bucket: bucketName,
        Prefix: 'LP/'
      };
      
      const listedObjects = await s3.listObjectsV2(listParams).promise();
      const folders = new Set();
      
      listedObjects.Contents?.forEach(object => {
        const match = object.Key.match(/LP\/(\d+)\//);
        if (match) {
          folders.add(parseInt(match[1]));
        }
      });
      
      return folders.size > 0 ? Math.max(...folders) + 1 : 1;
    } catch (error) {
      throw new AppError(`Failed to get next folder number: ${error.message}`, 500);
    }
  }
}

module.exports = new S3Service(); 