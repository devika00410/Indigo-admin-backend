const Contact = require('../model/Contact')

// const serviceCategories = [
//     { label: "Consulting" },
//     { label: "GIS & spatial services" },
//     { label: "Web Developement" },
//     { label: "Cloud computing" },
//     { label: "Document scanning services" },
//      {label:"Others"}
// ]


// get or create the single contact document

// const getContactDoc = async (req, res) => {
//     let doc = await Contact.findOne()
//     if (!doc) doc = await Contact.create({ categories: serviceCategories, submissions: [] })
//     return doc
// }


// Public


const submitContact = async (req, res) => {
    try {
        const { name, email, category, message } = req.body
        // const doc = await getContactDoc()
    const contact = await Contact.create({
            name, email, category, message
        })

        res.status(201).json({
            code: 201,
            data: contact,
            message: 'Form submitted successfully'
        })
    }
    catch (error) {
        console.log("CONTACT ERROR:", error.message)
        res.status(400).json({
            code: 400,
            data: null,
            message: 'Form submitted failed'
        })
    }
}


// Admin

const getSubmissions = async (req, res) => {
    try {
        // const doc = await getContactDoc()
        // const submissions = doc.submissions.sort((a, b) => b.createdAt - a.createdAt)

        const contacts = await Contact.find().sort({ createdAt: -1 })

        res.status(200).json({
            code: 200,
            data: contacts,
            message: "Submissions fetched successfully"

        })
    } catch (error) {
        res.status(400).json({
            code: 400,
            data: null,
            message: "Submissions fetched failed"
        })
    }
}

const getSubmissionsById = async (req, res) => {
    try {
        // const doc = await getContactDoc()
        // const submission = doc.submissions.id(req.params.id)

        const contact = await Contact.findById(req.params.id)
        if (!contact) {
            return res.status(401).json({
                code: 401,
                data: null,
                message: "Submissions fetched failed"
            })
        }
        res.status(200).json({
            code: 200,
            data: contact,
            message: "Submissions fetched successfully"
        })
    } catch (error) {
        res.status(400).json({
            code: 401,
            data: null,
            message: "Submissions fetched failed"
        })
    }
}

const updateSubmissionStatus = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        )
        if (!contact) {
            return res.status(400).json({
                code: 400,
                data: null,
                message: "Submissions status updated failed"
            })
        }
        res.status(200).json({
            code: 200,
            data: contact,
            message: 'Submission status updated successfully'
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            data: null,
            message: "Submissions status updated failed"
        })
    }
}

const deleteSubmission = async (req, res) => {
    try {
        // const doc = await getContactDoc()
        //         const submissions = doc.submission.id(req.params.id)

        const contact = await Contact.findByIdAndDelete(req.params.id)
        if (!contact) {
            return res.status(400).json({
                code: 400,
                data: null,
                message: 'Submissions not found'
            })
        }
        

        res.status(200).json({
            code: 200,
            data: null,
            message: 'Submission deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            code: 500,
            data: null,
            message: 'Submission deleted successfully'
        })
    }

}

module.exports = { submitContact, getSubmissions, getSubmissionsById, updateSubmissionStatus, deleteSubmission }