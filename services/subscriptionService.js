const Subscriber = require('../models/subscriber');
const { sendEmail } = require('./emailService');

// Find existing subscriber or create a new one
const saveSubscriber = async (email) => {
    let subscriber = await Subscriber.findOne({ email });

    if (!subscriber) {
        try {
            subscriber = await Subscriber.create({ email });
        } catch (error) {
            // Handle duplicate email insertion race condition
            if (error.code === 11000) {
                subscriber = await Subscriber.findOne({ email });
            } else {
                throw error;
            }
        }
    }

    if (!subscriber) {
        throw new Error('Could not save subscriber.');
    }

    return subscriber;
};

// Send subscription confirmation email
const sendSubscriptionConfirmation = async (email) => {
    await sendEmail(
        email,
        'Subscription Confirmed ✅',
        'Thanks for subscribing to disaster alerts. Stay safe!'
    );
};

module.exports = {
    saveSubscriber,
    sendSubscriptionConfirmation
};