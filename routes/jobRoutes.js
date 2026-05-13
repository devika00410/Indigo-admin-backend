const express = require('express')
const router = express.Router()

const {
  getJobs,
  getJobsById,
  createJobs,
  updateJobs,
  toggleJobStatus,
  deleteJob
} = require('../controllers/jobController')

router.get('/', getJobs)
router.get('/:id', getJobsById)

router.post('/admin', createJobs)
router.put('/admin/:id', updateJobs)
router.delete('/admin/:id', deleteJob)

module.exports = router