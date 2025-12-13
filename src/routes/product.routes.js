const express= require('express');
const productcontroller=require('../controller/product.controller');
const router=express.Router();


router.post('/',productcontroller.createproduct);
router.get('/getitem',productcontroller.getproducts);
module.exports=router;