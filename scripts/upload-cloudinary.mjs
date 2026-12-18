import fs from "node:fs";
import path from "node:path";
import { v2 as cloudinary } from "cloudinary";

// Load .env without external dependencies
const envPath = path.resolve(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.error(
    "Missing Cloudinary credentials. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env"
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

const FOLDERS = ["Sweatshirts", "Watches", "Shoes", "Brand"];

const SWEATSHIRT_IMAGES_DIR = path.resolve(
  process.cwd(),
  "public/Images/Sweatshirt images "
);
const SWEATSHIRT_VIDEOS_DIR = path.resolve(
  process.cwd(),
  "public/Videos/Sweatshirt video"
);
const BRAND_DIR = path.resolve(process.cwd(), "public/Brand");

function toPublicId(filename) {
  return path
    .parse(filename)
    .name.toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

async function ensureFolders() {
  for (const folder of FOLDERS) {
    try {
      await cloudinary.api.create_folder(folder);
      console.log(`Created/verified folder: ${folder}`);
    } catch (err) {
      console.error(`Failed to create folder ${folder}:`, err.message || err);
    }
  }
}

async function uploadImagesFromDir(dirPath, folder) {
  const results = {};
  if (!fs.existsSync(dirPath)) {
    console.warn(`Directory not found: ${dirPath}`);
    return results;
  }

  const files = fs
    .readdirSync(dirPath)
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f));

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const publicId = toPublicId(file);
    const beforeKB = Math.round(fs.statSync(fullPath).size / 1024);

    // Low-storage incoming transformation: cap at 1600px, auto perceptual quality, strip metadata
    const res = await cloudinary.uploader.upload(fullPath, {
      folder,
      public_id: publicId,
      overwrite: true,
      unique_filename: false,
      resource_type: "image",
      transformation: [
        {
          width: 1600,
          crop: "limit",
          quality: "auto:good",
          flags: "strip_profile",
        },
      ],
    });

    const afterKB = Math.round(res.bytes / 1024);
    console.log(
      `[IMAGE] ${file} -> ${res.public_id} (${beforeKB} KB -> ${afterKB} KB stored)`
    );
    results[file] = {
      public_id: res.public_id,
      secure_url: res.secure_url,
      width: res.width,
      height: res.height,
      bytes: res.bytes,
    };
  }
  return results;
}

async function uploadVideosFromDir(dirPath, folder) {
  const results = {};
  if (!fs.existsSync(dirPath)) {
    console.warn(`Directory not found: ${dirPath}`);
    return results;
  }

  const files = fs
    .readdirSync(dirPath)
    .filter((f) => /\.(mp4|mov|webm)$/i.test(f));

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const publicId = toPublicId(file);
    const beforeKB = Math.round(fs.statSync(fullPath).size / 1024);

    // Low-storage incoming transformation for muted hero videos: cap 1280px, strip audio, auto codec & quality
    const res = await cloudinary.uploader.upload(fullPath, {
      folder,
      public_id: publicId,
      overwrite: true,
      unique_filename: false,
      resource_type: "video",
      transformation: [
        {
          width: 1280,
          crop: "limit",
          quality: "auto:good",
          video_codec: "auto",
          audio_codec: "none",
        },
      ],
    });

    const afterKB = Math.round(res.bytes / 1024);
    console.log(
      `[VIDEO] ${file} -> ${res.public_id} (${beforeKB} KB -> ${afterKB} KB stored)`
    );
    results[file] = {
      public_id: res.public_id,
      secure_url: res.secure_url,
      width: res.width,
      height: res.height,
      bytes: res.bytes,
    };
  }
  return results;
}

async function main() {
  console.log(`Uploading to Cloudinary cloud: ${cloudName}\n`);
  await ensureFolders();

  const manifest = {
    cloud_name: cloudName,
    folders: FOLDERS,
    sweatshirts_images: await uploadImagesFromDir(
      SWEATSHIRT_IMAGES_DIR,
      "Sweatshirts"
    ),
    sweatshirts_videos: await uploadVideosFromDir(
      SWEATSHIRT_VIDEOS_DIR,
      "Sweatshirts"
    ),
    brand: await uploadImagesFromDir(BRAND_DIR, "Brand"),
  };

  const outPath = path.resolve(
    process.cwd(),
    "src/data/cloudinary-assets.json"
  );
  fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2));
  console.log(`\nSaved manifest to ${outPath}`);
}

main().catch((err) => {
  console.error("Upload failed:", err);
  process.exit(1);
});
