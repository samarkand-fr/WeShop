
import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";
import getCurrentUser from "@/actions/getCurrentUser";

export const runtime = "nodejs";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;

cloudinary.config({
  cloud_name: cloudName,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied" },
        { status: 403 }
      );
    }

    if (
      !cloudName ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        { error: "Cloudinary configuration missing" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { images } = body;

    if (!Array.isArray(images) || images.length === 0 || images.length > 50) {
      return NextResponse.json(
        { error: "Invalid images list" },
        { status: 400 }
      );
    }

    // Validate every URL before deleting anything.
    const publicIds: string[] = [];

    for (const imageUrl of images) {
      if (typeof imageUrl !== "string") {
        return NextResponse.json(
          { error: "Invalid image URL" },
          { status: 400 }
        );
      }

      let url: URL;

      try {
        url = new URL(imageUrl);
      } catch {
        return NextResponse.json(
          { error: "Malformed image URL" },
          { status: 400 }
        );
      }

      if (
        url.protocol !== "https:" ||
        url.hostname !== "res.cloudinary.com"
      ) {
        return NextResponse.json(
          { error: "Image URL not allowed" },
          { status: 400 }
        );
      }

      const parts = url.pathname.split("/").filter(Boolean);

      if (
        parts[0] !== cloudName ||
        parts[1] !== "image" ||
        parts[2] !== "upload"
      ) {
        return NextResponse.json(
          { error: "Invalid Cloudinary URL" },
          { status: 400 }
        );
      }

      const publicIdParts = parts.slice(3);

      if (publicIdParts[0]?.match(/^v\d+$/)) {
        publicIdParts.shift();
      }

      const lastPart = publicIdParts[publicIdParts.length - 1];

      if (lastPart) {
        publicIdParts[publicIdParts.length - 1] =
          lastPart.replace(/\.[^.]+$/, "");
      }

      const publicId = publicIdParts.join("/");

      if (!publicId.startsWith("weshop/products/")) {
        return NextResponse.json(
          { error: "Image folder not allowed" },
          { status: 400 }
        );
      }

      publicIds.push(publicId);
    }

    // Remove duplicate public IDs.
    const uniquePublicIds = Array.from(new Set(publicIds));

    for (const publicId of uniquePublicIds) {
      const result = await cloudinary.uploader.destroy(publicId, {
        resource_type: "image",
      });

      if (result.result !== "ok" && result.result !== "not found") {
        throw new Error(
          `Cloudinary deletion failed: ${result.result}`
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cloudinary deletion error:", error);

    return NextResponse.json(
      { error: "Unable to delete Cloudinary images" },
      { status: 500 }
    );
  }
}
