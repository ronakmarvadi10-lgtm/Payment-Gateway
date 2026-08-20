import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  FaHeart,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { addToCart } from "../Redux/CartSlice";
import { addWishlist } from "../Redux/WishlistSlice";
import API from "../Services/api";

import "./ProductCard.css";

function ProductCard({
  title = "Featured Products",
  filter = "all",
}) {

  const [products,setProducts]=useState([]);

  const navigate=useNavigate();
  const dispatch=useDispatch();

  const sliderRef=useRef();

  useEffect(()=>{
    getProducts();
  },[filter]);

  const getProducts=async()=>{

    try{

      const res=await API.get("/products");

      let data=[...res.data];

      if(filter==="new"){
        data=data.filter(item=>item.isNew);
      }

      if(filter==="sale"){
        data=data.filter(item=>item.isSale);
      }

      if(
        filter!=="all" &&
        filter!=="new" &&
        filter!=="sale"
      ){
        data=data.filter(
          item=>item.category===filter
        );
      }

      setProducts(data.slice(0,7));

    }
    catch(err){
      console.log(err);
    }

  };

  const handleWishlist=(e,item)=>{
    e.stopPropagation();
    dispatch(addWishlist(item));
  };

  const handleCart=(e,item)=>{
    e.stopPropagation();

    dispatch(
      addToCart({
        ...item,
        selectedSize:item.size[0],
        quantity:1,
      })
    );
  };

  const scrollLeft=()=>{
    sliderRef.current.scrollBy({
      left:-1200,
      behavior:"smooth",
    });
  };

  const scrollRight=()=>{
    sliderRef.current.scrollBy({
      left:1200,
      behavior:"smooth",
    });
  };

  return(

<div className="products">

<div className="product-header">

<h2>{title}</h2>

<div>

<button
className="arrow-btn"
onClick={scrollLeft}
>
<FaChevronLeft/>
</button>

<button
className="arrow-btn"
onClick={scrollRight}
>
<FaChevronRight/>
</button>

</div>

</div>

<div
className="home-product-container"
ref={sliderRef}
>

{

products.map(item=>(
<div className="product-card" key={item.id} onClick={() => navigate(`/product/${item.id}`)}>


    

    <div className="product-image">
        <img
            src={item.image}
            alt={item.name}
        />
    </div>

    <div className="product-details">

        <h3 className="product-name">
            {item.name}
        </h3>

        <div className="price-row">
            <span className="new-price">
                ₹{item.price}
            </span>

            <span className="old-price">
                ₹{Math.round(item.price + (item.price * item.discount) / 100)}
            </span>
        </div>

    </div>

</div>
))

}

</div>

</div>

  );

}

export default ProductCard;