const router = require("express").Router();


router.get("/getproduct", (req, res) => {
    res.send("hello world")
})
router.get("/getallproducts", (req, res) => {
    res.send("hello world")
})

router.post("/addproduct",(req,res)=>{
    console.log(req.body);
    res.send("add")
})

module.exports = router 