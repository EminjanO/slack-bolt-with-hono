export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end("Method Not Allowed");
  // ✅ Acknowledge fast so Shopify is happy
  res.status(200).end("ok");
  try {
    // Optional: read body later if needed
    const raw = await new Response(req).text();
    // TODO: verify HMAC, parse JSON, enqueue a job, etc.
    console.log("orders_paid webhook received");
  } catch (e) {
    console.error(e);
  }
}
