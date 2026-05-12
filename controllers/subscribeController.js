const Subscribe = require('../model/Subscribe')

const subscribe = async (req, res) => {
    try {
        const { email } = req.body
        const existingSubscriber = await Subscribe.findOne({ email })

        if (existingSubscriber) {
            return res.status(200).json({
                code: 200,
                data: null,
                message: 'Email already subscribed'
            })
        }

        const subscriber = await Subscribe.create({ email })
        res.status(201).json({
            code: 201,
            data: subscriber,
            message: 'Subscribed successfully'
        })
    } catch (error) {
        res.status(400).json({
            code: 400,
            data: null,
            message: error.message
        })
    }
}

const getSubscribers = async (req, res) => {
    try {
        const subscribers = await Subscribe.find().sort({ createdAt: -1 })
        res.status(200).json({
            code: 200,
            data: subscribers,
            message: 'Subscribers fetched successfully'
        })
    } catch (error) {
        res.status(400).json({
            code: 400,
            data: null,
            message: error.message
        })
    }
}

const deleteSubscriber = async (req, res) => {
    try {
        const subscriber = await Subscribe.findByIdAndDelete(req.params.id)
        if (!subscriber) {
            return res.status(404).json({
                code: 404,
                data: null,
                message: 'Subscriber not found'
            })
        }
        res.status(200).json({
            code: 200,
            data: null,
            message: 'Subscriber deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            data: null,
            message: error.message
        })
    }
}

module.exports = { subscribe, getSubscribers, deleteSubscriber }