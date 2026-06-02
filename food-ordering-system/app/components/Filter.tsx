'use client'

import { useState } from "react"
import { food_items } from "./Food_Items";
import FoodList from "./FoodList";

export default function Filter({category, setCategory} : {
    category : string,
    setCategory : React.Dispatch<React.SetStateAction<string>>;
})
{
    // const [category, setCategory] = useState("All");
    return(
        <>
        <select 
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border rounded-md m-3"
        >
            <option value="All">Filter by Categories</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
        </select>

        <br /><br />

        </>
    )
}
