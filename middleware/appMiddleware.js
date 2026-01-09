const appMiddleware = (req,res,next)=>{
    console.log("inside App middleware");
    next()
    
}
module.exports = appMiddleware