const express = require("express");
const router = express.Router();

const db = require("../config/db")
const AppError = require("../utils/AppErrors");
// router.get("/:id",(req,res)=>{
//     console.log("BOOK ID ROUTE REACHED");
//     res.json({
//         message:"id route is working ",
//         id:req.params.id
//     });


router.get("/", (req, res, next) => {
    db.query(`select mybooks.id, mybooks.title,mybooks.author_id, authors.name as author
        from mybooks join authors 
        on mybooks.author_id = authors.id `,
        (err, result) => {
            if (err) {
                return next(err);
            };

            res.json(result);
        });
});

// getting book by id (READ)
router.get("/:id", (req, res, next) => {

    const id = Number(req.params.id);
    db.query(`select mybooks.id, mybooks.title, authors.name as author
        from mybooks join authors 
        on mybooks.author_id = authors.id where mybooks.id= ?`, [id], (err, result) => {

        console.log("GET BY ID ROUTE REACHED");

        console.log("ID:", id);
        console.log("Results:", result);

        if (err) {
            return next(err);
        };

        if (result.length === 0) {
            return next(new AppError("book dosent exist ", 404));
        };
        res.json(result[0]);
    });
});



// posting a book (CREATE)
const {createBook}= require("../controller/bookcontroller");
router.post("/",createBook);
// router.post("/", (req, res, next) => {

//     const newbook = req.body;

//     if (!newbook.title || !newbook.author_id) {
//         return res.status(400).json({
//             message: "id , title and author are required"
//         })
//     }
//     if (!Number.isInteger(newbook.author_id)) {
//         return res.status(400).json({
//             message: "author_id must be an integer"
//         })
//     }
//     db.query("SELECT id from authors where id = ?", [newbook.author_id],
//         (err, result) => {
//             if (err) {
//                 return next(err);
//             }
//             if (result.length === 0) {
//                 return res.status(404).json({
//                     message: "author not found"
//                 });
//             }
//             db.query("INSERT INTO mybooks(title,author_id) VALUES(?,?) ", [newbook.title, newbook.author_id],
//                 (err, result) => {
//                     if (err) {
//                         return next(err);
//                     }
//                     res.status(201).json({
//                         message: "book uploaded",
//                         id: result.insertId,
//                         title: newbook.title,
//                         authorid: newbook.author_id
//                     });
//                 }
//             )

//         }
//     );
// });



// updating a book (UPDATE)

router.put("/:id", (req, res, next) => {
    const id = Number(req.params.id);
    // const book = books.find(book => book.id === id);

    // book.title = req.body.title;
    // book.author = req.body.author;

    db.query("UPDATE mybooks SET title = ? , author_id = ? WHERE id = ?",
        [req.body.title, req.body.author_id, id],

        (err, result) => {
            if (err) {
                console.log("MYSQL error :", err);
                return next(err);
            }

            if (result.affectedRows === 0) {
                return next(new AppError("book not found ", 404));
            }

            res.status(201).json({
                message: "book updated",
                id: id,
                title: req.body.title,
                authorid: req.body.author_id
            });
        });
});

// updating only a single field (PATCH)

router.patch("/:id", (req, res, next) => {
    const id = Number(req.params.id);
    let updates = [];
    let value = [];


    if (req.body.title) {
        updates.push("title = ?");
        value.push(req.body.title);
    }

    if (req.body.author_id) {
        updates.push("author_id = ?");
        value.push(req.body.author_id);
    }

    const sql = `UPDATE mybooks SET ${updates.join(",")} WHERE id = ?`;
    value.push(id);

    if (updates.length === 0) {
        return next(new AppError("No fields to update", 400));
    }

    db.query(sql, value,

        (err, result) => {
            if (err) {
                // console.log("MYSQL error :", err);
                // return res.status(500).json({
                //     message: "data base error "
                return next(err)
            };


            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "book not found"
                });
            }

            res.status(201).json({
                message: "book updated",
                id: id,
                title: req.body.title,
                authorid: req.body.author_id
            });
        });
});

// deleting a book (DELETE)

router.delete("/:id", (req, res, next) => {
    let id = req.params.id;

    db.query("DELETE FROM mybooks WHERE id = ?", [id],
        (err, result) => {
            if (err) {
                return next(err);

            };

            if (result.affectedRows === 0) {
                return next(new AppError("book not found", 404));
            };

            res.status(200).json({
                message: "book deleted successfully "
            })
        }
    )

});

module.exports = router;