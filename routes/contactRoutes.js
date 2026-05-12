const express = require('express')
const {submitContact,getSubmissions,getSubmissionsById,updateSubmissionStatus,deleteSubmission} = require('../controllers/contactController')
const router = express.Router()



router.post('/',submitContact)
router.get('/',getSubmissions)
router.get('/:id',getSubmissionsById)
router.put('/:id',updateSubmissionStatus)
router.delete('/:id',deleteSubmission)

module.exports = router