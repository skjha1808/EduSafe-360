const {
    saveSubscriber,
    sendSubscriptionConfirmation
} = require('../services/subscriptionService');

// Handle disaster alert subscription
const subscribe = async (req, res) => {
    try {
        const { email } = req.body;

        const normalizedEmail =
            typeof email === 'string' ? email.trim().toLowerCase() : '';

        if (!normalizedEmail) {
            return res.status(400).send('Email is required.');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).send('Please enter a valid email address.');
        }

        await saveSubscriber(normalizedEmail);

        try {
            await sendSubscriptionConfirmation(normalizedEmail);
        } catch (emailError) {
            console.error('Subscription email error:', emailError);

            return res.status(502).send(
                'Your subscription was saved, but the confirmation email could not be sent. Please try again.'
            );
        }

        return res.send('Subscription successful! Check your inbox.');

    } catch (err) {
        console.error('Subscription error:', err);

        return res.status(500).send(
            'Something went wrong. Please try again later.'
        );
    }
};

module.exports = { subscribe };