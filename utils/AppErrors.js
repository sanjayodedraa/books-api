class AppErrors extends Error{
    
    constructor(message,statusCode){
        super(message);
        this.statusCode = statusCode;
    }
}
module.exports = AppErrors;