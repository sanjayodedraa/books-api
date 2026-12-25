const db = require("../config/db");

const createBook = (title, authorId) => {
    return new Promise((resolve, reject) => {

        db.query("SELECT id from authors where id = ?", [authorId],
            (err, result) => {
                if (err) {
                    return reject(err);
                }
                if (result.length === 0) {
                    return res.status(404).json({
                        message: "author not found"
                    });
                }
                db.query("INSERT INTO mybooks(title,author_id) VALUES(?,?) ", [title, authorId],
                    (err, result) => {
                        if (err) {
                            return reject(err);
                        }
                      resolve({
                        id: result.insertId,
                        title,
                        authorid : authorId
                      })
                    })

            })

    })
}
module.exports = {createBook};