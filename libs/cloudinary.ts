import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (cloudName && apiKey && apiSecret) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(cloudName && apiKey && apiSecret);
}

/**
 * Deletes one or more Cloudinary image assets by their public_id.
 * Errors are logged but do not throw so product mutations remain resilient.
 */
export async function deleteCloudinaryAssets(publicIds: (string | null | undefined)[]): Promise<void> {
  if (!isCloudinaryConfigured()) {
    return;
  }

  const validIds = Array.from(
    new Set(
      publicIds
        .filter((id): id is string => typeof id === "string" && id.trim().length > 0)
        .map((id) => id.trim())
    )
  );

  if (validIds.length === 0) {
    return;
  }

  await Promise.allSettled(
    validIds.map((publicId) =>
      cloudinary.uploader.destroy(publicId, { resource_type: "image" })
    )
  );
}

export { cloudinary };
