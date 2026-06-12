const { neon } = require('@neondatabase/serverless');

module.exports = async (req, res) => {
  const sql = neon(process.env.DATABASE_URL);
  
  try {
    const items = await sql`SELECT * FROM portal_items ORDER BY created_at DESC`;
    res.status(200).json(items);
  } catch (error) {
    // This will print the exact database error in your Vercel terminal
    console.error("GET ITEMS ERROR:", error.message); 
    
    // This sends the exact error to your frontend
    res.status(500).json({ error: error.message });
  }
};