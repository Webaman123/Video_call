let IS_PROD = true;
const server = IS_PROD ?
   "mongodb+srv://singhaman85867_db_user:amansingh@cluster0.uvlakcp.mongodb.net/" :

    "http://localhost:8000"


export default server;