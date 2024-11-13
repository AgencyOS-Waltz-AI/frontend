const s3Service = require('../services/s3Service');
const cloudfrontService = require('../services/cloudfrontService');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

exports.publishTemplate = catchAsync(async (req, res) => {
  const subdomain = req.body.subdomain;
  if (!subdomain) {
    throw new AppError('Subdomain is required', 400);
  }

  const bucketName = `${subdomain}-private`;
  const files = req.files;

  if (!files.html || !files.css || !files.javascript || !files.assets) {
    throw new AppError('Missing required files', 400);
  }

  let folderNumber;
  try {
    await s3Service.createBucket(bucketName);
    folderNumber = await s3Service.getNextFolderNumber(bucketName);

    // Upload main files
    await Promise.all([
      s3Service.uploadFile(bucketName, `LP/${folderNumber}/index.html`, files.html[0], 'text/html'),
      s3Service.uploadFile(bucketName, `LP/${folderNumber}/style.css`, files.css[0], 'text/css'),
      s3Service.uploadFile(bucketName, `LP/${folderNumber}/script.js`, files.javascript[0], 'application/javascript'),
      s3Service.uploadFile(bucketName, `LP/${folderNumber}/assets.json`, files.assets[0], 'application/json')
    ]);

    // Upload asset files if any
    if (files.asset_files) {
      await Promise.all(
        files.asset_files.map(file => 
          s3Service.uploadFile(
            bucketName,
            `LP/${folderNumber}/assets/${file.originalname}`,
            file,
            file.mimetype
          )
        )
      );
    }

    const distributionUrl = await cloudfrontService.getOrCreateDistribution(bucketName);
    const pageUrl = `${distributionUrl}/LP/${folderNumber}/index.html`;

    res.status(200).json({
      status: 'success',
      data: {
        message: 'Template published successfully!',
        url: pageUrl,
        folderNumber
      }
    });
  } catch (error) {
    throw new AppError(`Failed to publish template: ${error.message}`, 500);
  }
}); 