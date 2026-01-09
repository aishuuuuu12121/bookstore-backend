// 1 import multer
const multer = require('multer')
// 2 setup of destination and filename
const storage = multer.diskStorage({
    destination: function(req , file,cb){
        cb(null,'./uploades')
    },
    filename:function(req,file,cb){
        // 

        cb(null,`IMG-${file.originalname}`)
    }
})
// file filter creation
function fileFilter(req,file,cb){
    // the function shld call 'cb' with a boolean, to indicate if the file should be accepted, To accept the file pass ' true' , like so:
    if(file.mimetype=='image/png'||file.mimetype=='image/jpeg' || file.mimetype=='image.jpg')
    {
        cb(null,true)
    }else{
        // to reject this file pass ' false', like so:
        cb(null,false)
        // u can always pass an error if smtng geos wrong:
        return cb(new Error('i dont have a clue!'))
    }
}

const multerConfig = multer({
    storage,fileFilter
})

module.exports=multerConfig