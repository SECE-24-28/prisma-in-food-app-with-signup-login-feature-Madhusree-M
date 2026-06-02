'use client'

import { useState } from "react"
import { food_items } from "./Food_Items";

export default function Sort()
{
    const [order, setOrder] = useState("default");

    let sorted_items = [...food_items];
    if(order==='low-high')
        {
            sorted_items.sort((a, b) => {
                return a.price - b.price;
            })
        }
    console.log(sorted_items);
    if(order==='high-low')
    {
        sorted_items.sort((a, b) => {
            return b.price - a.price;
        })
    }
    return(
        <>
        <h1>Sorting : </h1>
        <select 
        value={order} 
        onChange={(e) => setOrder(e.target.value)}
        >
            <option value="low-high">Low-High</option>
            <option value="high-low">High-Low</option>
        </select>
        {
            sorted_items.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <h3>{item.price}</h3>
                    <h3>{item.category}</h3>
                </div>
            ))
        }
        </>
    )
}