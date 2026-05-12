const Application = require('../model/Application')

const submitApplication = async(req, res) => {
    try {
        const { name, email, position, description } = req.body
        const application = await Application.create({ name, email, position, description })
        res.status(200).json({
            code: 200,
            data: application,
            message: "Application submitted successfully"
        })
    } catch (error) {
        res.status(400).json({
            code: 400,
            data: null,
            message: 'Application submitted failed'
        })
    }
}

const getApplications = async(req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 })
        res.status(200).json({
            code: 200,
            data: applications,
            message: "Application fetched successfully"
        })
    } catch (error) {
        res.status(400).json({
            code: 400,
            data: null,
            message: 'Application not found'
        })
    }
}

const getApplicationById = async(req, res) => {
    try {
        const application = await Application.findById(req.params.id)
        if (!application) {
            return res.status(400).json({
                code: 400,
                data: null,
                message: 'Application not found'
            })
        }
        res.status(200).json({
            code:200,
            data:applications,
            message:"Applications fetched successfully"
        })
    } catch(error){
        res.status(400).json({
            code:400,
            data:null,
            message:'Application not found'
        })
    }
}

const updateStatus = async(req,res)=>{
    try{
        const applications = await Application.findByIdAndUpdate(req.params.id,
            {status:req.body.status},
            {new:true}
        )
        if(!applications){
            return res.status(400).json({
                code:400,
                data:null,
                message:'Application not found'
            })
        }
        res.status(200).json({
            code:200,
            data:applications,
            message: "Status updated successfully"
        })
    } catch(error){
        res.status(400).json({
            code:400,
            data:null,
            message:'Status update failed'
        })
    }
}

const deleteApplication = async(req,res)=>{
    try{
 const application = await Application.findByIdAndDelete(req.params.id)

 if(!application){
    return res.status(400).json({
        code:400,
        data:null,
       message: "Application not found"
    })
 }

 res.status(200).json({
    code:200,
    data:null,
    message:"Application deleted successfully"
 })
} catch(error){
    res.status(400).json({
        code:400,
        data:null,
        message:'Application delete failed'
    })
}

}


module.exports = {submitApplication,getApplications,getApplicationById,updateStatus,deleteApplication}