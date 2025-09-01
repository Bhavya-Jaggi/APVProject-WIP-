const { Document, Paragraph, TextRun, Packer, AlignmentType } = require('docx');
// const fs = require('fs')
const createDocument = async (req , res) => {

    const doc =  new Document(
        {
            sections:
                [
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
                                orientation: "portrait"
                            }
                        },
                        children:
                            [
                                new Paragraph(
                                    {
                                        alignment: AlignmentType.CENTER,
                                        text: "This is the text of a paragraph at the center",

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
    const buffer = await Packer.toBuffer(doc)

        res.setHeader('Content-Disposition', 'attachment; filename=document.docx');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');

        

        return res.send(buffer);
}



module.exports = {
    createDocument
};
// const send = () => {
//     Packer.toBuffer(doc).then((buffer) => {
//         fs.writeFileSync("test.docx" , buffer)
//     })
// }

// send();