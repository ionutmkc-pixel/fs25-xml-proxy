import fetch from 'node-fetch';

export default async function handler(req, res) {
  const serverXmlUrl = 'http://195.179.226.149:9080/feed/dedicated-server-stats.xml?code=NpKuTpPd1YJSAQj0';

  try {
    const response = await fetch(serverXmlUrl);
    const xmlData = await response.text();

    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(xmlData);
  } catch (error) {
    res.status(500).send('<error>Could not fetch XML</error>');
  }
}
