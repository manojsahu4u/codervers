var jwt = require('jsonwebtoken');


auth = (req)=>{
    let token = req.header('Authorization');
    let token_result = jwt.verify(token, 'codeinverse', (err, decoded) => {
        if (err) {
          console.log('Token is invalid');
          
        } else {
          console.log('Decoded Token:', decoded);
          
        }
      });
      console.log("token_result"+token_result);
     
}
module.exports = auth;



