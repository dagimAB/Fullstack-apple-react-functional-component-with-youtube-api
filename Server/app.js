const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require('dotenv').config();

const app = express();

app.use(cors());

app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("up and running");
});

const conn = mysql.createConnection({
  host: process.env.HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

conn.connect((err) => {
  if (err) {
    console.log("Error occurd: ", err);
  } else {
    console.log("Database successfully connected");
  }
});

app.get("/create-table", (req, res) => {
  let productsTable = `create table if not exists products(
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_url VARCHAR(255),
        product_name VARCHAR(100) NOT NULL
    )`;

  let productDescriptionTable = `create table if not exists product_descriptions (
        description_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        product_brief_description VARCHAR(255),
        product_description TEXT,
        product_img VARCHAR(255),
        product_link VARCHAR(255),
        FOREIGN KEY (product_id) REFERENCES products(product_id)
            ON DELETE CASCADE
    )`;

  let productPriceTable = `create table if not exists product_price(
    price_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    starting_price VARCHAR(50),
    price_range VARCHAR(100),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
)`;

  let usersTable = `create table if not exists users(
    user_id INT AUTO_INCREMENT PRIMARY KEY,    
    user_name VARCHAR(50),
    user_password VARCHAR(50)
)`;

  let ordersTable = `create table if not exists orders(
    order_id INT AUTO_INCREMENT,
    product_id INT,
    user_id INT,                
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
)`;

  conn.query(productsTable, (err) => {
    if (err) console.log(err);
    else {
      conn.query(productDescriptionTable, (err) => {
        if (err) console.log(err);
        else {
          conn.query(productPriceTable, (err) => {
            if (err) console.log(err);
            else {
              conn.query(usersTable, (err) => {
                if (err) console.log(err);
                else {
                  conn.query(ordersTable, (err) => {
                    if (err) console.log(err);
                    else {
                      res.send("Tables are created successfully!");
                    }
                  });
                }
              });
            }
          });
        }
      });
    }
  });
});

app.post("/addiphones", (req, res) => {
  const {
    product_url,
    product_name,
    product_brief_description,
    product_description,
    product_img,
    product_link,
    starting_price,
    price_range,
  } = req.body;

  console.log("Received data:", req.body); // Add this to see what's received

  let insertProduct = `INSERT INTO products (product_url, product_name) VALUES (?, ?)`;
  let insertProductDescription = `INSERT INTO product_descriptions (product_id, product_brief_description, product_description, product_img, product_link) VALUES (?, ?, ?, ?, ?)`;
  let insertProductPrice = `INSERT INTO product_price (product_id, starting_price, price_range) VALUES (?, ?, ?)`;

  conn.query(insertProduct, [product_url, product_name], (err, results) => {
    if (err) {
      console.log("Error inserting product:", err);
      return res
        .status(500)
        .json({ message: "Database error", error: err.message });
    } else {
      let product_id = results.insertId;

      conn.query(
        insertProductDescription,
        [
          product_id,
          product_brief_description,
          product_description,
          product_img,
          product_link,
        ],
        (err, results) => {
          if (err) {
            console.log("Error inserting description:", err);
            return res
              .status(500)
              .json({ message: "Database error", error: err.message });
          } else {
            conn.query(
              insertProductPrice,
              [product_id, starting_price, price_range],
              (err, results) => {
                if (err) {
                  console.log("Error inserting price:", err);
                  return res
                    .status(500)
                    .json({ message: "Database error", error: err.message });
                } else {
                  res.json({ message: "Info inserted successfully" });
                }
              }
            );
          }
        }
      );
    }
  });
});


app.get("/iphones", (req, res) => {
  let selectData =
    "SELECT * FROM products JOIN product_descriptions JOIN product_price ON products.product_id = product_descriptions.product_id AND products.product_id = product_price.product_id ";

  conn.query(selectData, (err, rows) => {
      let iphones = {products : rows };
      // iphones.products = rows;
      var stringIphones = JSON.stringify(iphones);
      if (!err) res.json({ products: rows });
      else console.log(err);
    })
});

app.get("/iphones/:id", (req, res)=>{
  const phoneId = req.params.id
  let getProduct = `SELECT * FROM products JOIN product_descriptions JOIN product_price ON products.product_id = product_descriptions.product_id AND products.product_id = product_price.product_id where products.product_id = ?`;

  conn.query(getProduct,[phoneId], (err, result)=>{
    if(err){
      console.error("Database Error: ", err);
      res.status(500).send("Internal Server Error");
    }else if(result.length == 0){
      res.status(404).send("Page Not Found");
    }else{
      const phone = result[0];
      res.json(phone)
    }
  })
})




app.listen(4000, () => {
  console.log("Running on: http://localhost:4000");
});
