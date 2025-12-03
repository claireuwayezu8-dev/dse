const router = require("express").Router()
const bcrypt = require('bcryptjs');
const  jwt =  require('jsonwebtoken')
const { db } = require("../config/db");
router.post("/signup", async function (req, res) {
    console.log(req.body);

try {
 const existinguser = await db.query(`SELECT * FROM users WHERE email='${req.body.email}'`);

    if (existinguser[0].length != 0) {
        return res.status(403).json("email alread exist")
    }

    const hashedPassword =  bcrypt.hashSync(req.body.password, 10);

    const user = await db.query(
        `INSERT INTO users(name, email, password, age) VALUES(?, ?, ?, ?)`,
        [req.body.name, req.body.email, hashedPassword, req.body.age]
    );
    console.log(user);

    res.status(201).json({ status: "success", message: "User created successfully", data: { user } });
    
} catch (error) {
    console.log(error.message);
    
}
})

router.post("/login", async (req, res) => {

    const user = await db.query(`SELECT * FROM users WHERE email='${req.body.email}'`);


    if (!user[0].length) {
        return res.status(401).json({ status: 'fail', message: 'Wrong email or password' });
    }


    const isTrue = await bcrypt.compare(req.body.password, user[0][0].password);

    if (!isTrue) { return res.status(401).json({ status: 'fail', message: 'Wrong email or password' }); }


    const token = jwt.sign({ id: user[0][0].id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })

    res.status(200).json({ status: "success", message: "Logged in successfully!", token })
})

module.exports = router