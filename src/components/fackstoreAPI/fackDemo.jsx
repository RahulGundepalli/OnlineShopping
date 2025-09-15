import axios from "axios";
import React, { useEffect, useState } from "react";

export function Fakestore() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        LoadProducts();
    }, []);

    function LoadProducts() {
        axios("https://fakestoreapi.com/products")
            .then(response => {
                console.log(response.data);
                setProducts(response.data);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
            });
    }

    return (
        <div className="container-fluid">
            {products.map((item) => (
                <img src={item.image} alt={item.title} key={item.id}  height={250} width={250} />
            ))}
        </div>
    );
}
