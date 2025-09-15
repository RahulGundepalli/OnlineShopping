


import axios from "axios";
import { useEffect, useState } from "react";
import { AddToCartComponent } from "./AddToCartComponent"; // adjust the path if needed

export function SectionComponent({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/`)
      .then(response => {
        setProducts(response.data);
      });
  }, []);

  return (
    <div className="container-fluid p-3">
      <div className="d-flex justify-content-between fs-6">
        <div className="fs-1 font-monospace">Featured Products</div>
        <div className="d-flex">
          <div><button className="btn btn-outline-danger">BEST SELLERS</button></div>
          <div className="mx-4"><button className="btn btn-outline-primary">NEW ARRIVALS</button></div>
        </div>
      </div>

      <div className="card-container w-100 p-5">
        {
          products.map((item, index) => (
            <div key={index} className="card" style={{ width: '400px' }}>
              <div className="text-center p-3">
                <img src={item.image} alt="" className="text-center" width={"200px"} height={'150px'} />
              </div>

              <div className="card-header">
                <p className="card-title text-truncate text-center" style={{ height: '80px' }}>{item.title}</p>
              </div>

              <div className="card-footer">
                <AddToCartComponent item={item} addToCart={addToCart} />
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
