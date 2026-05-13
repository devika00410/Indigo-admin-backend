const express = require('express');
const dotenv = require('dotenv');


dotenv.config();

const cors = require('cors')
const connectDB = require('./Config/db')
const PORT = process.env.PORT || 3001;

console.log('ENV CHECK:', process.env.MONGODB_URI ? 'URI loaded' : 'URI MISSING')
console.log('PORT:', process.env.PORT)

connectDB();

const app = express();


// app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(cors()) 
app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.path}`, typeof next)
    next()
})

app.use('/api/admin', require('./routes/adminRoutes'))
app.use('/api/application', require('./routes/applicationRoutes'))  
app.use('/api/jobs', require('./routes/jobRoutes'))  
app.use('/api/contact', require('./routes/contactRoutes'))
app.use('/api/subscribe', require('./routes/subscribeRoutes'));

app.get('/', (req, res) => {
    res.send('Server is running')
})



app.listen(PORT, () => {
    console.log(`Server is running on the :${PORT}`)
})
