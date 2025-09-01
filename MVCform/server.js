const db = require('./database/db')

module.exports =
{
    addNewUser: async (req, res) => {
        try {
            const { full_name, dob, father_name, residential_address, mobile_number, permanent_address, aadhaar } = req.body


            const result = await db.query(`INSERT INTO formdb (full_name , dob , father_name , residential_address , mobile_number , permanent_address ,  aadhaar ) VALUES ($1 , $2 , $3 , $4 , $5 , $6 , $7) RETURNING *`, [full_name, dob, father_name, residential_address, mobile_number, permanent_address, aadhaar])

            res.status(201).json({
                success: true,
                message: `Data saved to database successfully`
            })
        }
        catch (err) {
            if (err) {
                res.status(500).json({
                    success: false,
                    message: `Some server error occured`,
                    error: err
                })
                console.log(err)
            }
        }
    },

    addCollegeInfo: async (req, res) => {
        try {
            const { college_name, course, semester, year, student_id } = req.body;

            const result = await db.query(`INSERT INTO student_college_info (college_name , course , semester , year , student_id) VALUES ($1 , $2 , $3 , $4 , $5) RETURNING *`, [college_name, course, semester, year, student_id]);


            res.status(200).json({
                success: true,
                message: `Data successfully submitted to the server!`
            })


        }
        catch (err) {
            res.status(500).json({
                success: false,
                message: `Internal Server Error`,
                error: err
            })

        }


    },

    addExamInfo: async (req, res) => {
        try {
            const { year, examination, board_university, main_subjects_branch, marks_division, student_id } = req.body;

            if (!year || !examination || !board_university || !main_subjects_branch || !marks_division || !student_id) {
                res.status(400).json({
                    success: false,
                    message: `Input all fields or check if your fields are valid or not?`
                })
            }

            else {
                const result = await db.query(`INSERT INTO student_exam_info ( year , examination , board_university , main_subjects_branch , marks_division , student_id ) VALUES ( $1, $2,$3, $4, $5, $6) RETURNING *`, [year, examination, board_university, main_subjects_branch, marks_division, student_id]);

                res.status(200).json({
                    success: true,
                    message: `Data submitted succcessfully`
                })
            }
        }
        catch (err) {
            res.status(500).json({
                success: false,
                message: `Internal server Error`,
                Error: err
            })
        }
    },

    test: async (req, res) => {
        try {
            const { Document, Paragraph, TextRun, Packer, Alignment } = require('docx');
            const saveAs = require('file-saver')
            const doc = new Document(
                {
                    sections: [
                        {
                            properties:
                            {
                                page:
                                {
                                    margin:
                                    {
                                        top: 1000,
                                        right: 720,
                                        bottom: 1000,
                                        left: 720,
                                    },
                                    orientation: "potrait"
                                }
                            },
                            children:
                                [
                                    new Paragraph(
                                        {
                                            text: "This is the text of a paragraph at the center",
                                            properties: {
                                                alignment: "center"
                                            },
                                            children:
                                                [
                                                    new TextRun
                                                        ({
                                                            text: "this part is bold",
                                                            bold: true
                                                        }),
                                                    new TextRun("This is normal text"),
                                                ]
                                        }),
                                    new Paragraph(""),
                                    // new Table
                                    // ({

                                    // })
                                ]
                        }
                    ]
                }
            )
        }
        catch (err) {
            console.log(err)
        }
    },

    refrenceTable: async (req, res) => {
        try {
            const { reference_name, reference_address, reference_phone_number, student_id } = req.body;

            const result = await db.query(`INSERT INTO student_reference (reference_name , reference_address , reference_phone_number , student_id) VALUES ($1 , $2 , $3 , $4) RETURNING *`, [reference_name, reference_address, reference_phone_number, student_id])


            res.status(200).json({
                success: true,
                message: `Data submitted to database successfully!`
            })
        }
        catch (err) {
            if (err) {
                res.status(500).json({
                    success: false,
                    message: `Operation Failed!`,
                    error: err
                })
            }
        }
    }

}