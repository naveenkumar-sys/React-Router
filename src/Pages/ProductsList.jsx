import axios from "axios";
import React, { useEffect, useState } from "react";

const ProductsList = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("https://fakestoreapi.com/products/");
    // console.log(res);
    setProducts(res.data);
  };
  //   console.log(products);
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className='flex flex-wrap justify-center gap-3 text-center mt-10'>
      {products.map((ele) => {
        return (
          <div key={ele.id} className="border w-[300px] p-3">
            <img
              src={ele.image}
              alt="image"
              className="w-[100px] h-[100px] mx-auto "
            />
            <h1>{ele.title}</h1>
            <p>{ele.price}</p>
          </div>
        );
      })}
    </div>
  );
};

export default ProductsList;
