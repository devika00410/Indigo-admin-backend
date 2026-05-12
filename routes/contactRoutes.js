const express = require('express')
const {submitContact,getSubmissions,getSubmissionsById,updateSubmissionStatus,deleteSubmission} = require('../controllers/contactController')
const router = express.Router()



router.post('/contact',submitContact)
router.get('/contact',getSubmissions)
router.get('/contact/:id',getSubmissionsById)
router.put('/contact/:id',updateSubmissionStatus)
router.delete('/contact/:id',deleteSubmission)

module.exports = router