const Subscriber = require('../models/Subscriber');

module.exports = {
    subscribe: async (req, res) => {
        try {
            const newSubscriber = new Subscriber(req.body);
            await newSubscriber.save();
            res.json({ message: 'Subscribed successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getSubscribers: async (req, res) => {
        try {
            const subscribers = await Subscriber.find();
            res.json(subscribers);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    deleteSubscriber: async (req, res) => {
        try {
            await Subscriber.findByIdAndDelete(req.params.id);
            res.json({ message: 'Subscriber deleted' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};