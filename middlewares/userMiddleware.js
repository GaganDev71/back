let jwt = require("jsonwebtoken")
let userAuth = async (req, res, next) => {
     
    let token = req.cookies.token;
    if (!token) {
        return res.status(400).json({ success: false, message: "Pls provide token" })
    }
    let decoded = await jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded){
          return res.status(400).json({ success: false, message: "not valid token" })
    }
    req.user = decoded.id;
    next()
}

module.exports = { userAuth }