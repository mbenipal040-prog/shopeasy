import React, { use, useState } from 'react'
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import headphones from "../../public/headphones.png"
import watch from "../../public/watch.png"
import sneakers from "../../public/sneakers.png"

function Head( ) {
    let [show,setshow]=useState(false);
    let [count,setcount]=useState(0);
    let [added,setadded]=useState(true);
    
  return (
    <div>
    <div class="h-80 w-80 border  border-gray-600 rounded-2xl mb-2">
      <button class="absolute right-2 mt-4 text-green-800 bg-green-950 pl-2 pr-2 text-sm rounded-2xl">Cart :{count}</button>
      <img src={headphones} alt="headphones" class="h-40 w-44 ml-14" />
      <h2>Wireless Headphones</h2>
      <h3>Experience crystal-clear sound with confort wireless headphones. Perfect for music, gaming, and everyday use.</h3>
      <p>&#8377; 1499</p>
      <button onClick={()=>{setshow(!show)}}>
        { show ? <FaHeart class="text-red-700"/> : <FaRegHeart />}
      </button>
      <button onClick={()=>{setadded(!added),setcount(count+1)}}>{added ? "Remove" : "Add to Cart"}</button>

      { added && (
        <p class="text-sm ">Added to cart</p>
      )
      } 
      </div>
      <div class="h-80 w-80 border  border-gray-600 rounded-2xl mb-2">
      <button class="absolute right-2 mt-4 text-green-800 bg-green-950 pl-2 pr-2 text-sm rounded-2xl">Cart :{count}</button>
      <img src={watch} alt="watch" class="h-40 w-44 ml-14" />
      <h2>Smart Watch</h2>
      <h3>Stay connected and track your daily activities with this stylish smartwatch. A perfect combination of technology and style.</h3>
      <p>&#8377; 1499</p>
      <button onClick={()=>{setshow(!show)}}>
        { show ? <FaHeart class="text-red-700"/> : <FaRegHeart />}
      </button>
      <button onClick={()=>{setadded(!added),setcount(count+1)}}>{added ? "Remove" : "Add to Cart"}</button>

      { added && (
        <p class="text-sm ">Added to cart</p>
      )
      } 
      </div>
      <div class="h-80 w-80 border  border-gray-600 rounded-2xl mb-2">
      <button class="absolute right-2 mt-4 text-green-800 bg-green-950 pl-2 pr-2 text-sm rounded-2xl">Cart :{count}</button>
      <img src={sneakers} alt="sneakers" class="h-40 w-44 ml-14" />
      <h2>Sneakers</h2>
      <h3>Step into comfort and style with these trendy sneakers. Perfect for everyday wear, casual outings, and long walks.</h3>
      <p>&#8377; 1499</p>
      <button onClick={()=>{setshow(!show)}}>
        { show ? <FaHeart class="text-red-700"/> : <FaRegHeart />}
      </button>
      <button onClick={()=>{setadded(!added),setcount(count+1)}}>{added ? "Remove" : "Add to Cart"}</button>

      { added && (
        <p class="text-sm ">Added to cart</p>
      )
      } 
      </div>
    </div>
  )
}

export default Head
