const jwt=require("jsonwebtoken")

const protect=async(req,res,next)=>{
    try{
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            const token=req.headers.authorization.split(" ")[1];
            const decoded= jwt.verify(token,process.env.JWT_SECRET);

            req.user=decoded;
            next();

        }
        else{
            res.status(401).json({
                message:"Not authorized"
            })  
        }


    }
    catch(error){
        console.log(error);
        res.status(401).json({
            message:"invalid token"
        })
    }
}


module.exports=protect