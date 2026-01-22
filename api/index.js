export default async function handler(req, res) {
  const xmlUrl = "http://195.179.226.149:9080/feed/dedicated-server-stats.xml?code=NpKuTpPd1YJSAQj0";

  try {
    const response = await fetch(xmlUrl);
    const xmlData = await response.text();

    res.setHeader("Content-Type", "text/xml");
    res.status(200).send(xmlData);
  } catch (err) {
    res.status(500).send("Failed to fetch XML");
  }
}
