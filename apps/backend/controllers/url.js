import {
  createLink,
  getAllLinks,
  getLinkById,
  getLinkByShortUrl,
  updateLink,
  deleteLink,
} from "../services/index.js";

export const createUrl = async (req, res) => {
  try {
    const { url, shortUrl } = req.body;
    if (!url || !shortUrl) {
      return res.status(400).json({ error: "URL and shortUrl are required" });
    }
    const newLink = await createLink({ url, shortUrl });
    res.status(201).json(newLink);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUrls = async (req, res) => {
  try {
    const links = await getAllLinks();
    res.json(links);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const link = await getLinkById(id);
    if (!link) {
      return res.status(404).json({ error: "Link not found" });
    }
    res.json(link);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const updatedLink = await updateLink(id, data);
    res.json(updatedLink);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteLink(id);
    res.json({ message: "Link deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const redirectUrl = async (req, res) => {
  try {
    const { shortUrl } = req.params;
    const link = await getLinkByShortUrl(shortUrl);
    if (!link) {
      return res.status(404).json({ error: "Link not found" });
    }
    return res.redirect(link.url);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
