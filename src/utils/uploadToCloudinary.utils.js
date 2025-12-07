  import cloudinary from "../config/cloudinary.js";

  export const uploadToCloudinary = async (fileBuffer, folder = "ecommerce") => {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder },
          (error, result) => {
            if (error) return reject(error);
            resolve(result.secure_url);
          }
        )
        .end(fileBuffer);
    });
  };
