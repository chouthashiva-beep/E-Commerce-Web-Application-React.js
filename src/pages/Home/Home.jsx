
import "./Home.css";
import Carousel from "../../Components/Carouse/Carouse";
import CategoryCard from "../../Components/CategoryCard";
import axios from 'axios';
import { useEffect,useState } from "react";
import ProductCard from "../../Components/ProductCard";

function Home() {
    const[storeProducts,setstoreProducts]=useState([])
    useEffect(()=>{
    async function getproducts(){


     let k=  await axios.get('https://dummyjson.com/products?limit=100')
     console.log(k.data.products);
     setstoreProducts(k.data.products);
}
        getproducts();
    },[])

  return (
    <>
<div style={{

 minHeight: "100vh",
    background:
      "radial-gradient(circle at 20% 20%, #7c3aed 0%, transparent 40%), radial-gradient(circle at 80% 30%, #ec4899 0%, transparent 45%), radial-gradient(circle at 50% 80%, #3b82f6 0%, transparent 40%), linear-gradient(135deg, #0f172a, #1e1b4b)",
}}>
      <Carousel />
      <div> 
        <h1>
            Categories
        </h1>
        <div style={{display:"flex",
            justifyContent:"start",
            gap:"20px"
        }}>
           
            <CategoryCard  fileName={'Clothes.png'} CategoryName={'Clothes'}/>
             <CategoryCard  fileName={'food.png'} CategoryName={'Food'}/>
             <CategoryCard  fileName={'furniture.png'} CategoryName={'Furnitures'}/>
             <CategoryCard  fileName={'kitchen.png'} CategoryName={'Kitchen Appliances'}/>
        </div>
      </div>
      <div>
        <h1>Products</h1>
        <div
  style={{
    display: "flex",
    justifyContent: "flex-start",
    gap: "16px",
    flexWrap: "wrap",
  }}
>
        {storeProducts && storeProducts.length>1&&storeProducts.map(product=>{
            return <ProductCard key={product.id}  product={product} />
        })}
        </div>
      </div>
      </div>
    </>
  );
}

export default Home;
