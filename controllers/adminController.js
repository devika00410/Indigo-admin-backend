const Admin = require('../model/Admin')
const Application = require('../model/Application')
const Contact = require('../model/Contact')
const Job = require('../model/Job')
const Subscribe = require('../model/Subscribe')
// const jwt = require('jsonwebtoken')

// const generateToken = (id) => {
//     return jwt.sign({ id },
//         process.env.JWT_SECRET, {
//         expiresIn: process.env.JWT_EXPIRES_IN || '7d'
//     }
//     )
// }

// const signUpAdmin = async (req, res) => {
//     try {
//         const { name, email, password } = req.body
//         const existing = await Admin.findOne({ email })

//         if (existing) {
//             return res.status(200).json({
//                 code: 200,
//                 data: null,
//                 message: "Admin already exists"
//             })
//         }
//         const admin = await Admin.create({
//             name,
//             email,
//             passwordHash: password
//         })

//         res.status(201).json({
//             code: 201,
//             data: {
//                 _id: admin._id,
//                 name: admin.name,
//                 email: admin.email,
//                 token: generateToken(admin._id)
//             },
//             message: "Admin account created successfully"
//         })
//     } catch (error) {
//         res.status(400).json({
//             code: 400,
//             data: null,
//             message: error.message
//         })
//     }
// }


// const loginAdmin = async (req, res) => {
//     try {
//         const { email, password } = req.body
//         const admin = await Admin.findOne({ email })
//         if (!admin) {
//           return  res.status(400).json({
//                 code: 400,
//                 data: null,
//                 message: 'Invalid email or password'
//             })
//         }
//         const isMatch = await admin.matchPassword(password)

//         if (!isMatch) {
//            return res.status(400).json({
//                 code: 400,
//                 data: null,
//                 message: 'Invalid email or password'
//             })
//         }
//         res.status(200).json({
//             code: 200,
//             data: {
//                 _id: admin._id,
//                 name: admin.name,
//                 email: admin.email,
//                 token: generateToken(admin._id)
//             },
//             message: "Login successfully"
//         })
//     } catch (error) {
//         res.status(400).json({
//             code: 400,
//             data: null,
//             message: error.message
//         })

//     }
// }

// const getProfile = async (req, res) => {
//     res.status(200).json({
//         code: 200,
//         data: req.admin,
//         message: 'Admin fetched successfully'
//     })
// }


const getAdminDashboard = async (req, res) => {
    try {
        const [jobs, contacts, applications, subscribers] = await Promise.all([
            Job.find().sort({ createdAt: -1 }),
             Contact.find().sort({ createdAt: -1 }), 
            Application.find().sort({ createdAt: -1 }),
            Subscribe.find().sort({ createdAt: -1 })
        ])

        res.status(200).json({
            code: 200,
            data: {
                jobs, 
                applications, 
                contacts,
                subscribers
            },
            message:"Dashboard data fetched successfully"
        })
    } catch(error){
        res.status(401).json({
            code:401,
            data:null,
            message:error.message
        })
    }
}

module.exports = {getAdminDashboard}