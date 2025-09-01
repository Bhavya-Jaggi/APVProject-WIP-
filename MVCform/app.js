const express = require('express')
const { Packer } = require('docx')
const { createDocument } = require(`./docx`)
const cors = require('cors')


const app = express();

app.use(express.json());
app.use(express.static('public'))
app.use(cors({
    origin: '*'
}))

const userRouter = require('./taskRouter/taskRouter')

app.use('/' , userRouter)



    

// app.get('/generateDocx' , async (req, res) => {
//     try
//     {
//         res.status(200).json({
//             success: true,
//             message: `You can download your file at http://localhost:3000/downloadDocx?title=MyDoc&body=Conte`
//         })
//     }
//     catch (err)
//     {
//         res.status(400).json({
//             success: false,
//             message: `Error occured`,
//             error: err
//         })
//     }
// })

app.listen(3000)


