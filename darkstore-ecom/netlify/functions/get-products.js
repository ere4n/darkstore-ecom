const { MongoClient } = require("mongodb");
let cachedClient = null;
async function getClient() {
  if (cachedClient) return cachedClient;
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  cachedClient = client;
  return client;
}
exports.handler = async () => {
  try {
    const client = await getClient();
    const items = await client.db("darkstore").collection("products").find({}).toArray();
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify(items) };
  } catch (err) {
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: err.message }) };
  }
};
