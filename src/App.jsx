import React from 'react'
import Card from './components/Card'

const App = () => {

const products = [
  {
    productImage: "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-q4rmo-500x500.webp",
    productName: "iPhone 16 Pro Max 256GB",
    productPrice: "$1,199.00",
    condition: "Brand New"
  },
  {
    productImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhOhivc0QKF_yyVAbTBqBrsdI5rDFlCWgl9mLoYiYfwg&s",
    productName: "iPhone 16 Pro 128GB",
    productPrice: "$999.00",
    condition: "Brand New"
  },
  {
    productImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj3eZIHfdOnwlIx5oboFEXX5yTlwMxnP5PBA&s",
    productName: "iPhone 15 Pro Max 512GB",
    productPrice: "$949.00",
    condition: "Used"
  },
  {
    productImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZL-zioqYs9-cxYR68KY4TeivnpWNq8IUJ47AySEag8w&s",
    productName: "iPhone 15 256GB",
    productPrice: "$749.00",
    condition: "Brand New"
  },
  {
    productImage: "https://istorm.com.cy/cdn/shop/files/IMG-18066212_m_jpeg_1_0309e930-fe76-4ddd-af9f-d254dd67d304.jpg?v=1757468704&width=1445",
    productName: "iPhone 14 Pro 256GB",
    productPrice: "$699.00",
    condition: "Used"
  },
  {
    productImage: "https://appleshop.com.pk/wp-content/uploads/2022/09/iphone-14-purple-1.jpg",
    productName: "iPhone 14 128GB",
    productPrice: "$599.00",
    condition: "Refurbished"
  },
  {
    productImage: "https://www.moosani.pk/images/product_gallery/1778768270_apple-iphone-17-air-pakistan-priceoye-oasjv-500x500.webp",
    productName: "iPhone 13 Pro Max 256GB",
    productPrice: "$549.00",
    condition: "Used"
  },
  {
    productImage: "https://gait.com.qa/media/catalog/product/M/G/MG1D4AHA__1.jpg?quality=100&fit=bounds&height=700&width=700",
    productName: "iPhone 13 128GB",
    productPrice: "$449.00",
    condition: "Brand New"
  },
  {
    productImage: "https://i4you.ru/image/cache/catalog/0iPhone/iPhone14/i14yellow3-500x600.jpg",
    productName: "iPhone 12 Pro 128GB",
    productPrice: "$399.00",
    condition: "Used"
  },
  {
    productImage: "https://cubeonline.pk/cdn/shop/files/iphone-14-plus-air-armor-halolock-magsafe-Clear_1024x1024.webp?v=1701681491",
    productName: "iPhone SE (3rd Gen) 64GB",
    productPrice: "$299.00",
    condition: "Brand New"
  }
];

  return (
    <div className='parent'>
 
     {products.map(function(elem){
        return <Card img={elem.productImage}  name={elem.productName} price ={elem.productPrice}
        condition={elem.condition}/>
         
         
     })}
    
  </div>
  )
}

export default App

