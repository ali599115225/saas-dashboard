export const handleBotRequest = async (req, res) => {
  try {
    console.log("Bot webhook received:", req.body);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: "Bot error", error: err.message });
  }
};
