const { neon } = require('@neondatabase/serverless');

module.exports = async (req, res) => {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const sql = neon(process.env.DATABASE_URL);
  
  // Extract data sent from your frontend
  const { type, title, description, content, category, status, author, img_url } = req.body;

  try {
    const result = await sql`
      INSERT INTO portal_items (type, title, description, content, category, status, author, img_url) 
      VALUES (${type}, ${title}, ${description}, ${content}, ${category}, ${status}, ${author}, ${img_url})
      RETURNING *
    `;
    res.status(200).json(result[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save item' });
  }
};