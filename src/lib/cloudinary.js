import { Cloudinary } from "@cloudinary/url-gen";
import { limitFit } from "@cloudinary/url-gen/actions/resize";
import { format, quality } from "@cloudinary/url-gen/actions/delivery";
import { auto as autoFormat } from "@cloudinary/url-gen/qualifiers/format";
import { autoGood, autoBest } from "@cloudinary/url-gen/qualifiers/quality";
import { dpr } from "@cloudinary/url-gen/actions/delivery";
import { auto as autoDpr } from "@cloudinary/url-gen/qualifiers/dpr";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "";

export const cld = cloudName
  ? new Cloudinary({ cloud: { cloudName } })
  : null;

/**
 * Returns a high-quality, auto-formatted (AVIF/WebP) responsive Cloudinary image URL.
 * Falls back to `fallbackUrl` if Cloudinary isn't configured yet.
 */
export function getOptimizedImageUrl(
  publicId,
  { width = 1000, highDetail = false, fallbackUrl = "" } = {}
) {
  if (!cld || !publicId) return fallbackUrl;
  return cld
    .image(publicId)
    .resize(limitFit().width(width))
    .delivery(format(autoFormat()))
    .delivery(quality(highDetail ? autoBest() : autoGood()))
    .delivery(dpr(autoDpr()))
    .toURL();
}

/**
 * Returns an optimized Cloudinary video URL (`f_auto,q_auto:good`).
 */
export function getOptimizedVideoUrl(
  publicId,
  { width = 1280, fallbackUrl = "" } = {}
) {
  if (!cld || !publicId) return fallbackUrl;
  return cld
    .video(publicId)
    .resize(limitFit().width(width))
    .delivery(format(autoFormat()))
    .delivery(quality(autoGood()))
    .toURL();
}
