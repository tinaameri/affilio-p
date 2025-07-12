// pages/api/revalidate.js
export default async function handler(req, res) {
  if (req.query.secret !== process.env.REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid token' });
  }

  try {
    const { slug } = req.query;

    if (slug) {
      await res.revalidate(`/${slug}`);
    } else {
      // revalidate همه صفحات
      await res.revalidate('/');
    }

    return res.json({ revalidated: true });
  } catch (err) {
    return res.status(500).send('Error revalidating');
  }
}
