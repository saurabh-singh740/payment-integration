const productmodel=require('../models/product.model');


async function createproduct(req,res){
    const {Image,title,description,price:{amount,currency}}=req.body;
    try {
        const newproduct=new productmodel({
            Image,
            title,
            description,
            price:{amount,currency},
        });
        await newproduct.save();
        res.status(201).json({message:"product created successfully",product:newproduct});
    } catch (error) {
        res.status(500).json({message:"internal server error",error:error.message});
    }
}
async function getproducts(req,res){
    try {
        const product=await productmodel.findOne()
        res.status(200).json({product:product});
    } catch (error) {
        res.status(500).json({message:"internal server error",error:error.message});
    }











}
module.exports={createproduct,getproducts};