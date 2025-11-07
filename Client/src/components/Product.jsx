import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import Four04 from "./Four04";
import { axiosInstance } from "../utils/axiosInstance";


const Product = () => {
    const {id} = useParams();
    // const [singleProduct, setSingleProduct] = useState(null);

    // // Data fetching from database
    // useEffect(()=>{
    //     const getSingleProduct = async ()=>{
    //         const response = await axiosInstance(`iphones/${id}`);
    //         setSingleProduct(response.data);
    //     }

    //     getSingleProduct();
    // }, [])





    // // Data fetching from local file(custom)
    //// Without database fetching(custom file)

    const [singleProduct, setSingleProduct] = useState([]);

    useEffect(() => {
        const getIphoneProducts = async () => {
            try {

                const response = await fetch("/iphones.json");

                // Check for HTTP errors (e.g., 404 Not Found)
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                // console.log(data.products[0]);

                // Set the state with the products array from the JSON object
                setSingleProduct(data?.products || []);

            } catch (error) {
                console.error("Failed to fetch iPhone data:", error);
            }
        };

        getIphoneProducts();
        
    }, []);
    


    let title = singleProduct[`${id}`-1]?.product_name;
    let brief = singleProduct[`${id}`-1]?.product_brief_description;
    let img = singleProduct[`${id}`-1]?.product_img;
    let startPrice = singleProduct[`${id}`-1]?.starting_price;
    let priceRange = singleProduct[`${id}`-1]?.price_range;
    let productDescription = singleProduct[`${id}`-1]?.product_description;


    if (!singleProduct[`${id}`-1]) {
        return (
            <Four04/>
        );
    }

  return (
    
        <div>
          <section className="all-wrapper">
            <div className="container">
              <div className="top-description col-12">
                <div className="top-title-wrapper bold">
                    <div className="product_title">{title}</div>
                </div>
                    <div className="top-brief-description brief-description bold">
                        {brief}
                </div>
              </div>
 
                  <div key={id} className={`row text-center`}>
                    <div
                      className={`text-wrapper col-sm-12 col-md-6 my-auto `}
                    >
                      <div className="starting_price">{`Starting at ${startPrice}`}</div>
                      <div className="monthly_price">{priceRange}</div>
    
                      <div className="product-details">
                         {productDescription}
                      </div>
                    </div>
    
                    <div
                      className={`col-sm-12 col-md-6 image-wrapper `}
                    >
                      <div className="product-image">
                        <img src={img} alt={title} />
                      </div>
                    </div>
                  </div>

            </div>
          </section>
        </div>
  )
}

export default Product