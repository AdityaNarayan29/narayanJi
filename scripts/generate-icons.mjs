// Generate PWA icons and favicons from source logo
// Usage: node scripts/generate-icons.mjs

import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOURCE_LOGO = path.join(__dirname, "../N.png");
const ICONS_DIR = path.join(__dirname, "../public/icons");
const PUBLIC_DIR = path.join(__dirname, "../public");
const APP_DIR = path.join(__dirname, "../app");

// Ensure directories exist
if (!fs.existsSync(ICONS_DIR)) {
  fs.mkdirSync(ICONS_DIR, { recursive: true });
}

async function generateIcons() {
  console.log("Generating icons from N.png...\n");

  try {
    // PWA Icons
    await sharp(SOURCE_LOGO)
      .resize(192, 192, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(ICONS_DIR, "icon-192.png"));
    console.log("Created: public/icons/icon-192.png");

    await sharp(SOURCE_LOGO)
      .resize(512, 512, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(ICONS_DIR, "icon-512.png"));
    console.log("Created: public/icons/icon-512.png");

    // Apple Touch Icon
    await sharp(SOURCE_LOGO)
      .resize(180, 180, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(ICONS_DIR, "apple-touch-icon.png"));
    console.log("Created: public/icons/apple-touch-icon.png");

    // Favicon sizes
    await sharp(SOURCE_LOGO)
      .resize(32, 32, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(PUBLIC_DIR, "favicon-32x32.png"));
    console.log("Created: public/favicon-32x32.png");

    await sharp(SOURCE_LOGO)
      .resize(16, 16, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(PUBLIC_DIR, "favicon-16x16.png"));
    console.log("Created: public/favicon-16x16.png");

    // Generate ICO file (use 32x32 PNG as favicon.ico)
    await sharp(SOURCE_LOGO)
      .resize(32, 32, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(PUBLIC_DIR, "favicon.ico"));
    console.log("Created: public/favicon.ico");

    // Also copy to app directory for Next.js App Router
    await sharp(SOURCE_LOGO)
      .resize(32, 32, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
      .png()
      .toFile(path.join(APP_DIR, "favicon.ico"));
    console.log("Created: app/favicon.ico");

    // OG Image (for social sharing)
    await sharp(SOURCE_LOGO)
      .resize(1200, 630, { fit: "contain", background: { r: 10, g: 10, b: 10, alpha: 1 } })
      .png()
      .toFile(path.join(PUBLIC_DIR, "og-image.png"));
    console.log("Created: public/og-image.png");

    console.log("\nAll icons generated successfully!");
  } catch (error) {
    console.error("Error generating icons:", error);
    process.exit(1);
  }
}

generateIcons();
