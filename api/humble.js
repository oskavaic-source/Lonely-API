export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  try {
    const { message } = req.body;

    const response = await fetch("https://api.humbleai.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer hum_DSP2U0PJC985M8RPyjkqd4f1Bmi4WHYMNET1Aa2cBXCO3EXhY3G6LMFzxYNj"
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: message }]
      })
    });

    const data = await response.json();
    return res.status(200).json(data);

  } catch (e) {
    console.error("Error:", e);
    return res.status(500).json({ error: "Server error", details: e.message });
  }
}
