import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../config/s3.js";
import { env } from "../config/env.js";
import crypto from "crypto";

export const uploadToS3 = async (file, folder = "uploads") => {
  const fileKey = `${folder}/${crypto.randomUUID()}-${file.originalname}`;

  const command = new PutObjectCommand({
    Bucket: env.awsS3Bucket,
    Key: fileKey,
    Body: file.buffer,
    ContentType: file.mimetype,
  });

  await s3.send(command);

  return `https://${env.aws.s3Bucket}.s3.${env.aws.region}.amazonaws.com/${fileKey}`;
};
