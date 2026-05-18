// api/download.js — Vercel Serverless Function
// Supports: Instagram, Facebook, YouTube, TikTok, Twitter & more!

const SOURCE_API = "https://jerrycoder.oggyapi.workers.dev/down/alldown";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const { url, link } = req.query;
  const mediaUrl = url || link;

  // Docs
  if (!mediaUrl) {
    return res.status(200).json({
      status: "online",
      creator: "Codex-Bunny",
      telegram: "t.me/th3bunny",
      name: "All Social Media Downloader API",
      supported: ["Instagram", "Facebook", "YouTube", "TikTok", "Twitter", "and more..."],
      usage: "GET /api/download?url=VIDEO_URL",
      examples: [
        "/api/download?url=https://www.instagram.com/reel/ABC123",
        "/api/download?url=https://www.tiktok.com/@user/video/123",
        "/api/download?url=https://www.facebook.com/reel/123",
        "/api/download?url=https://youtube.com/shorts/ABC123",
      ],
    });
  }

  try {
    const apiUrl = `${SOURCE_API}?url=${encodeURIComponent(mediaUrl)}`;
    const apiRes = await fetch(apiUrl);

    if (!apiRes.ok) throw new Error(`Source API Error: ${apiRes.status}`);

    const data = await apiRes.json();

    if (data.status !== "success") {
      return res.status(500).json({
        status: "error",
        creator: "Codex-Bunny",
        telegram: "t.me/th3bunny",
        message: "Could not fetch media",
      });
    }

    // Creator fields replace karo
    return res.status(200).json({
      status: "success",
      creator: "Codex-Bunny",        // ✅ Tumhara naam
      telegram: "t.me/th3bunny",     // ✅ Tumhara telegram
      url: data.url,
      title: data.title?.split("\n")[0] || "Media",
      thumbnail: data.thumbnail,
      duration: data.duration,
      medias: data.medias?.map(m => ({
        type: m.type,
        url: m.url,
        quality: m.quality || m.resolution,
        extension: m.extension,
        is_audio: m.is_audio,
      })),
    });

  } catch (err) {
    return res.status(500).json({
      status: "error",
      creator: "Codex-Bunny",
      telegram: "t.me/th3bunny",
      message: err.message,
    });
  }
}
