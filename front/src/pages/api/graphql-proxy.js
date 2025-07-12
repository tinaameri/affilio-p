// pages/api/graphql-proxy.js
import { strapiClient } from '../../api/clinet';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { query, variables } = req.body;

    // تشخیص نوع query برای تعیین مدت کش
    const isPostsQuery = query.includes('posts') || query.includes('articles');
    const isStaticQuery =
      query.includes('categories') || query.includes('tags');

    let cacheControl = 'no-cache';

    if (isStaticQuery) {
      // داده‌های استاتیک - کش طولانی
      cacheControl = 'public, s-maxage=3600, stale-while-revalidate=86400';
    } else if (isPostsQuery) {
      // پست‌ها - کش متوسط
      cacheControl = 'public, s-maxage=300, stale-while-revalidate=600';
    }

    // تنظیم کش
    res.setHeader('Cache-Control', cacheControl);

    // درخواست به Strapi
    const data = await strapiClient.request(query, variables);

    res.status(200).json(data);
  } catch (error) {
    console.error('GraphQL Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
