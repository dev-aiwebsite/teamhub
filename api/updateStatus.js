const { neon } = require('@neondatabase/serverless');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  const sql = neon(process.env.DATABASE_URL);
  const { id, status } = req.body;

  try {
    const result = await sql`
      UPDATE portal_items 
      SET status = ${status} 
      WHERE id = ${id} 
      RETURNING *
    `;
    res.status(200).json(result[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update status' });
  }
};