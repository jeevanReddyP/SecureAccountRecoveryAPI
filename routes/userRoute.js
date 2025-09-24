const express=require("express")
const usercontroller=require("../controllers/userController")
const router=express.Router()


router.post("/signin",usercontroller.signinUser)
router.post("/login",usercontroller.loginUser)
router.post("/forgot-password",usercontroller.forgotpassword)
router.post("/reset-password/:token",usercontroller.resetPass)
module.exports=router