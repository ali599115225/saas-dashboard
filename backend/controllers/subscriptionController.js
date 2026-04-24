import Subscription from "../models/Subscription.js";

export const createSubscription = async (req, res) => {
  try {
    const sub = await Subscription.create(req.body);
    res.json({ message: "Subscription created", sub });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};

export const getSubscriptions = async (req, res) => {
  try {
    const subs = await Subscription.findAll();
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};
