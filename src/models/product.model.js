const mongoose=require('mongoose');

const productSchema=new mongoose.Schema({
    Image:String,
    title:String,
    description:String,
    price:{amount :{
        type:Number,
        min:0,
    }, currency:{
        type:String, default:"INR",enum:["INR","USD",]
    }},

})
const product=mongoose.model("product",productSchema);

module.exports=product;