import URLs from "../Models/url.js";

export const RedirectURL = async (req, res) => {
  try {
    const { shortId } = req.params;
    const urlDoc = await URLs.findById(shortId);

    if (!urlDoc) {
      return res.status(404).send("❌ URL not found!");
    }

    return res.redirect(urlDoc.longUrl);
  } catch (err) {
    return res.status(500).send("Server Error");
  }
};
