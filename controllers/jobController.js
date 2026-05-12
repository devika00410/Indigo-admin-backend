const Job = require('../model/Job')

// Public view

const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ isActive: true })
        res.status(200).json(jobs, { message: 'Jobs fetched successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })

    }
}

const getJobsById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
        res.status(201).json(job)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

// Admin  part

const createJobs = async (req, res) => {
    try {
        const { title, type, description, location } = req.body
        const job = await Job.create({ title, type, description, location })
        res.status(200).json(job)
    } catch (error) {
        res.status(200).json(error.message)
    }
}

const updateJobs = async (req, res) => {
    try {
        const job = Job.findByIdAndUpdate(req.params.id, req.body, { new: true })
        // if (!job) return res.status(500).json({ message: 'Job not found' })

        if (!job) return res.status(404).json({
            code: 404,
            data: null,
            message: 'Job not found'
        })

        res.status(200).json({
            code: 200,
            data: job,
            message: 'Job updated successfully'
        })

    } catch (error) {
        res.status(400).json(error.message)
    }
}

const toggleJobStatus = async (req, res) => {
    try {
        const job =  await Job.findById(req.params.id)
        if (!job) return res.status(500).json({ message: "Job not found" })
        job.isActive = !job.isActive
        await job.save()
        res.json({ message: `Job is now ${job.isActive ? 'active' : 'inactive'},job` })
    } catch (error) {
        res.status(200).json(error.message)
    }

}

const deleteJob = async (req, res) => {
    try {
        const job =  await Job.findByIdAndDelete(req.params.id)
        if (!job) return res.status(500).json({ message: 'Job not found' })
        res.json({ message: 'Job deleted successfully' })
    } catch (error) {
        res.status(200).json(error.message)
    }
}

module.exports = { getJobs, getJobsById, createJobs, updateJobs, toggleJobStatus, deleteJob }