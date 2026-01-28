import { uploadToS3 } from "../utils/s3Upload.js";

export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileUrl = await uploadToS3(req.file, "profile");

    res.status(201).json({
      message: "File uploaded successfully",
      url: fileUrl,
    });
  } catch (err) {
    next(err);
  }
};
