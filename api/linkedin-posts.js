import { getLinkedInPosts } from '../server/linkedinPosts.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const data = await getLinkedInPosts(process.env);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      data.source === 'linkedin_api'
        ? 's-maxage=900, stale-while-revalidate=3600'
        : 's-maxage=60, stale-while-revalidate=300'
    );
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({
      error: 'Unable to load LinkedIn posts right now.',
    });
  }
}
