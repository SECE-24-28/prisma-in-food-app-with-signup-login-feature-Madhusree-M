'use client'

import { useState } from "react"
import { food_items } from "./Food_Items";

export default function Filter()
{
    const [category, setCategory] = useState("All");

    let filtered_cat = [...food_items];

    if(category==='Veg')
    {
        filtered_cat = filtered_cat.filter((item) => {
            return item.category === 'Veg'
        })
    }

    if(category==='Non-Veg')
    {
        filtered_cat = filtered_cat.filter((item) => {
            return item.category === 'Non-Veg'
        })
    }
    return(
        <>
        <h2>Filtered using Dropdown : </h2>
        <select 
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        >
            <option value="All">All</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
        </select>

        <br /><br />

        {
            filtered_cat.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <h4>{item.price}</h4>
                    <h4>{item.category}</h4>
                </div>
            ))
        }
        </>
    )
}
