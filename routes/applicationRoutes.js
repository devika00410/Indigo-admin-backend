const express = require('express')
const router = express.Router()
const {submitApplication,getApplications,getApplicationById,updateStatus,deleteApplication} = require('../controllers/applicationController')

// const {protect} = require('../middleware/authMiddleware')


console.log("APPLICATION ROUTES LOADED")
router.post('/submit',submitApplication)

router.get('/applications', getApplications)
router.get('/applications/:id', getApplicationById)
router.put('/status/:id', updateStatus)
router.delete('/delete/:id',  deleteApplication)

module.exports = router