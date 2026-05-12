const jwt = require('jsonwebtoken')
const Admin = require('../model/Admin')

// const protect = async (req,res,next)=>{
//     let token

//     if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
//         try{
//             token = req.headers.authorization.split(' ')[1]
//             const decoded = jwt.verify(token, process.env.JWT_SECRET)
//             req.admin = await Admin.findById(decoded.id)

//         } catch(error){
//            return res.status(401).json({
//             code:401,
//             message:error.message
//            })
//         }
//     }
//     if(!token){
//         return res.status(401).json({message:'Not authorized, no token'})
//     }
//     next()
// }

// module.exports ={protect}

const protect = async (req, res) => {
    let token

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1]
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            req.admin = await Admin.findById(decoded.id)

            if (!req.admin) {
                return res.status(401).json({ code: 401, message: 'Admin not found' })
            }

        } catch (error) {
            return res.status(401).json({
                code: 401,
                message: error.message
            })
        }
    } else {
        return res.status(401).json({ message: 'Not authorized, no token' })
    }
  
}

module.exports = { protect }