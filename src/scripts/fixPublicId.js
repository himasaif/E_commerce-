import { prisma } from "../config/prisma.js";

async function fixPublicIds() {
  const images = await prisma.productImage.findMany();

  for (const img of images) {
    if (!img.publicId) {
      try {
        // Extract everything after /upload/
        const urlParts = img.url.split("/upload/");
        const afterUpload = urlParts[1]; // v123/products/whatever.jpg
        
        // Remove version (v123/)
        const publicIdWithExt = afterUpload.substring(afterUpload.indexOf("/") + 1);

        // Remove file extension
        const publicId = publicIdWithExt.replace(/\.[^/.]+$/, "");

        await prisma.productImage.update({
          where: { id: img.id },
          data: { publicId },
        });

        console.log(`Updated image ${img.id} → ${publicId}`);
      } catch (err) {
        console.error(`Error in image ${img.id}:`, err);
      }
    }
  }

  console.log("DONE updating publicId for all images.");
  process.exit();
}

fixPublicIds();
