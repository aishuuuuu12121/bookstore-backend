const express=require('express')
const userController = require('../controllers/userController')
const bookController = require('../controllers/bookController')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerConfig = require('../middleware/multerMiddleware')

const route = express.Router()

route.post('/api/register',userController.userRegister)
route.post('/api/login',userController.userLogin)
route.post('/api/google-login',userController.googleLogin)
route.post('/api/addBook',jwtMiddleware,multerConfig.array('UploadedImages',3),bookController.addBook)

route.get('/api/getBooks',jwtMiddleware,bookController.getBooks)
route.get('/api/getHomeBooks',bookController.getHomeBooks)
route.get('/api/ViewBook/:id',jwtMiddleware,bookController.ViewBook)


module.exports = route