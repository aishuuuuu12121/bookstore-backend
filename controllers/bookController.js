const books = require('../models/bookModel')
exports.addBook=async(req,res)=>{
    console.log("inside addBook");
    console.log(req.body);
    // object destructuring
    const {title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category} = req.body
    // image file to filename
    console.log(req.files); //image file[{...},{},{}]
    const UploadedImages = []
    req.files.map(item=>UploadedImages.push(item.filename))
    console.log(UploadedImages) //[img,img,img]
    // get user mail from jwt verification
    const userMail = req.payload
    console.log(userMail);

 try{
    const existingBook = await books.findOne({title,userMail})
    if(existingBook){
        res.status(402).json("Book already exist...")
    }else{
        const newBook = await books({title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category,UploadedImages,userMail})
        await newBook.save()
        res.status(200).json({message:"Added Success"})
    }

}
catch(err){
    res.status(500).json(err)
}
    

    
    // res.send("Request Received...")
}



exports.getBooks=async(req,res)=>{
    try{
        const allBooks = await books.find()
        res.status(200).json(allBooks)
    }catch(err){
        console.log("Error"+err);
        
    }
}
exports.getHomeBooks=async(req,res)=>{
    try{
        const allBooks = await books.find().sort({_id:-1}).limit(4)
        res.status(200).json(allBooks)
    }catch(err){
        console.log("Error"+err);
        
    }
}

exports.ViewBook=async(req,res)=>{
    console.log(req.params);
    try{
        const {id} = req.params
        console.log(id);
        const ViewExistBook = await books.findOne({_id:id})
        if(ViewExistBook){
          res.status(200).json(ViewExistBook)
        }else{
            res.status(404).json("Book Not Found")
        }

    }catch(err)
    {
      res.status(500).json(err)

    }
    res.send("req received")
    
}

