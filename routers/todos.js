const { db } = require('../config/db');

const router = require('express').Router()
const  jwt =  require('jsonwebtoken')


const auth = async (req, res, next) => {
    try {

        const token = req.headers.authorization?.split(" ")[1];
        // console.log(token);

        if (!token) return res.status(401).json({ status: "fail", message: "Login to get access" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);


        const user = await db.query(`SELECT * FROM users WHERE id=${decoded.id}`);

        req.user = user
        return next()

    } catch (error) {
        console.log(error.message);

    }
}


router.get("/", auth ,async function (req, res) {
    try {


        const sql = `SELECT * FROM items`

        const data = await db.query(sql)

        res.status(200).json(data)
    } catch (err) {
        res.status(500).json({ status: "fail", message: err.message ?? err })
    }
});


router.get("/:id", function (req, res) {
    try {

    } catch (err) {
        res.status(500).json({ status: "fail", message: err.message ?? err })
    }
})

router.post('/create', async function(req, res){
try {
 const sql = 'INSERT INTO items (name, title, description, create_at) VALUES (?,?,?,?)'
 const result= await db.query (sql,[req.body.name, req.body.title, req.body.description, req.body.create_at])
 return res.json(result)
} catch (error) {
    
}
})
router.put('/update/:id', async function(req, res){
 try {
    
    const sql1 = 'UPDATE items SET name=?, title=? , description=? WHERE id=?';
    const result = await db.query(sql1,[req.body.name, req.body.title, req.body.description, req.params.id])
    return res.json(result)
 } catch (error) {
    
 }
})
router.delete('/delete/:id',async function (req, res) {
    try {
        const sql2 = 'DELETE FROM items WHERE id=?';
        const result= await db.query(sql2,[req.params.id])
        return res.json(result)
    } catch (error) {
        
    }
})



module.exports = router