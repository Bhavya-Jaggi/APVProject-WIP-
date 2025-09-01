const express = require('express')
const router = express.Router();
const taskService = require('../server')
const  docService = require('../docx')


router.post('/addNewUser' , taskService.addNewUser);
router.post('/addCollegeInfo' , taskService.addCollegeInfo);
router.post('/addExamInfo' , taskService.addExamInfo);
router.get('/downloadDocx' , docService.createDocument);
router.post('/studentReferences' , taskService.refrenceTable);



module.exports = router