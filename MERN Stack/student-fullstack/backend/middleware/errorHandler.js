const errorHandler=(error,req,res,next)=>{
    console.error(error.message);

    if(res.headersSent){
        return next(error);
    }

    // invalid JSON request

    if(error.type==="entity.parse.failed"){
        return res.status(400).json({
            message:"Invalid JSON request"
        });
    }

    //unique constraint violation
    if(error.code==="23505"){
        return res.status(409).json({
            message:"A record with this unique value already exists"
        });
    }


    //foreign key violation 
    if(error.code==="23503"){
        return res.status(400).json({
            message:"Invalid related record"
        });
    }

    //unexpected server error
    res.status(500).json({
        message:"Internal server error"
    });
};

export default errorHandler;

