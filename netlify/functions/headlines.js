const Parser = require('rss-parser');
const parser = new Parser();

const FEEDS = [
  'https://www.espn.com/espn/rss/news',
  'https://feeds.bbci.co.uk/sport/rss.xml'
];

exports.handler = async function () {
  try {
    const items = [];
    for (const url of FEEDS) {
      const feed = await parser.parseURL(url);
      items.push(...feed.items.slice(0, 5).map(i => ({
        title: i.title,
        link: i.link,
        pubDate: i.pubDate
      })));
    }
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(items.slice(0, 10))
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
