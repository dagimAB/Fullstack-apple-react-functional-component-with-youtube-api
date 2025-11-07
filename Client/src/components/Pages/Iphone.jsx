import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { axiosInstance } from "../../utils/axiosInstance";

function Iphone() {

  // Initialize products state as an empty array
  const [products, setProducts] = useState([]);



  //// Without database fetching(custom file)
  useEffect(() => {
    const getIphoneProducts = async () => {
      try {

        const response = await fetch("/iphones.json");

        // Check for HTTP errors (e.g., 404 Not Found)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // console.log(data);

        // Set the state with the products array from the JSON object
        setProducts(data?.products || []);

      } catch (error) {
        console.error("Failed to fetch iPhone data:", error);
      }
    };

    getIphoneProducts();
    // The empty dependency array [] ensures this runs only once after the initial render.
  }, []);



  //// By Fetching from database
  // useEffect(() => {

  //   ///---data fetching using axios --------///
  //   const getIphones = async ()=>{
  //     const response = await axiosInstance("iphones");

  //     setProducts(response.data.products);

  //   }
  //   getIphones();



  // }, [])




  if (products.length === 0) {
    return (
      <section className="all-wrapper">
        <div className="container">
          <div className="top-description col-12">
            <h1>Loading iPhone products...</h1>
          </div>
        </div>
      </section>
    );
  }

  
 
  return (
    <div>
      <section className="all-wrapper">
        <div className="container">
          <div className="top-description col-12">
            <div className="top-title-wrapper bold">
              {/* Data is now safe to access */}
              {products[0].product_url}
            </div>
            <div className="top-brief-description brief-description">
              The best for the brightest.
            </div>
          </div>

          {products.map((product, i) => {
            let id = product.product_id;
            let productLink = product.product_link;
            let productUrl = product.product_url;
            let title = product.product_name;
            let brief = product.product_brief_description;
            let img = product.product_img;
            let startPrice = product.starting_price;
            let priceRange = product.price_range;
            let productPage = "/iphone/" + id;

            let productDiv = (
              <div key={id} className={`row text-center ${i % 2 === 0 ? "even" : "odd"}`}>
                <div
                  className={`text-wrapper col-sm-12 col-md-6 my-auto order-${i % 2 === 0 ? "1" : "2"
                    }`}
                >
                  <div className="product_title">{title}</div>
                  <div className="product_brief">{brief}</div>
                  <div className="starting_price">{`Starting at ${startPrice}`}</div>
                  <div className="monthly_price">{priceRange}</div>

                  <div className="links-wrapper">
                    <ul>
                      <li>
                        <Link to={productPage}>Learn more</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div
                  className={`col-sm-12 col-md-6 image-wrapper order-${i % 2 === 0 ? "2" : "1"
                    }`}
                >
                  <div className="product-image">
                    <img src={img} alt={title} />
                  </div>
                </div>
              </div>
            );
            return productDiv;
          })}
        </div>
      </section>
    </div>
  );
}




export default Iphone;