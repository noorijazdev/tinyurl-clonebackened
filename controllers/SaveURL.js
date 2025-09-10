import URLs from "../Models/url.js";

export const SaveURL = async (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) {
    return res.status(400).json({ ok: false, message: "longUrl is required" });
  }

  const normalized = /^https?:\/\//i.test(longUrl)
    ? longUrl
    : `http://${longUrl}`;

  try {
    const newURL = new URLs({ longUrl: normalized });
    const savedRef = await newURL.save();

    const shortUrl = `${process.env.BASE_URL}/url/${savedRef._id}`;
    res.status(200).json({ ok: true, shortUrl });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Internal Server Error" });
  }
};
