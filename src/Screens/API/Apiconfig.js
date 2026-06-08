const S3_BUCKET = 'lift-service';
const S3_REGION = 'ap-south-1';
const UPLOADS_BASE_URL = `https://${S3_BUCKET}.s3.${S3_REGION}.amazonaws.com`;

const apiConfig = {
  // BASE_URL: 'http://localhost:3000/api/',
  BASE_URL: 'https://job-bridge-backend.onrender.com/api/',
  getPublicS3Url: (fileKey = '') =>
    `${UPLOADS_BASE_URL}/${fileKey.replace(/^\/+/, '')}`,
};

export default apiConfig;
