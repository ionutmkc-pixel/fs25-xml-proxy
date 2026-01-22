import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const xmlUrl = "http://195.179.226.149:9080/feed/dedicated-server-stats.xml?code=NpKuTpPd1YJSAQj0";
    const response = await fetch(xmlUrl);
    const data = await response.text(); // preia tot XML-ul ca text
    res.setHeader("Content-Type", "application/xml");
    res.status(200).send(data);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch XML", details: err.message });
  }
}
