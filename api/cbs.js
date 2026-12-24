// Vercel serverless function: GET /api/cbs?id=120010
module.exports = async (req, res) => {
  const id = String(req.query.id || '120010');
  if (!['120010', '200010'].includes(id)) return res.status(400).json({ error: 'bad id' });
  try {
    const r = await fetch(`https://api.cbs.gov.il/index/data/price?id=${id}&format=json&download=false&last=13`);
    if (!r.ok) throw new Error('CBS ' + r.status);
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json(data);
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
};
