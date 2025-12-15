import express from 'express'
import con from '../utils/db.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

// 1. Login Route
router.post('/adminlogin', (req, res) => {
    // Checks if the user exists with that email and password
    const sql = "SELECT * from users Where email = ? and password = ?"
    con.query(sql, [req.body.email, req.body.password], (err, result) => {
        if (err) return res.json({ loginStatus: false, Error: "Query error" })
        if (result.length > 0) {
            const email = result[0].email;
            const token = jwt.sign(
                { role: "admin", email: email },
                "jwt_secret_key", 
                { expiresIn: '1d' }  
            );
            res.cookie('token', token)
            return res.json({ loginStatus: true });
        } else {
            return res.json({ loginStatus: false, Error: "Wrong email or password" });
        }
    });
});

// 2. Sign Up Route (Based on your PDF requirements)
router.post('/signup', (req, res) => {
    // SQL to insert the 4 fields: Name, Email, Password, Phone [cite: 19, 20, 21, 22]
    const sql = "INSERT INTO users (`name`, `email`, `password`, `phone`) VALUES (?)"
    
    // Group the values in an array
    const values = [
        req.body.name,
        req.body.email,
        req.body.password,
        req.body.phone
    ]

    con.query(sql, [values], (err, result) => {
        if(err) {
            // Useful to see the error in the console if it fails
            console.log(err); 
            return res.json({status: false, Error: "Query Error"})
        }
        return res.json({status: true})
    })
});

// 3. Get All Users Route
router.get('/get_users', (req, res) => {
    const sql = "SELECT * FROM users";
    con.query(sql, (err, result) => {
        if(err) return res.json({status: false, Error: "Query Error"})
        return res.json({status: true, Result: result})
    })
});

// 4. Delete User Route
router.delete('/delete_user/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM users WHERE id = ?";
    con.query(sql, [id], (err, result) => {
        if(err) return res.json({status: false, Error: "Query Error"+err})
        return res.json({status: true, Result: result})
    })
});

// 5. Get Single User (To fill the Edit Form)
router.get('/user/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM users WHERE id = ?";
    con.query(sql, [id], (err, result) => {
        if(err) return res.json({status: false, Error: "Query Error"})
        return res.json({status: true, Result: result})
    })
})

// 6. Update User Route
router.put('/edit_user/:id', (req, res) => {
    const id = req.params.id;
    // Update Name, Email, Password, and Phone [cite: 32, 34, 36, 37]
    const sql = "UPDATE users SET name=?, email=?, password=?, phone=? WHERE id=?";
    
    const values = [
        req.body.name,
        req.body.email,
        req.body.password,
        req.body.phone
    ]

    con.query(sql, [...values, id], (err, result) => {
        if(err) return res.json({status: false, Error: "Query Error"+err})
        return res.json({status: true, Result: result})
    })
})

export { router as adminRouter }