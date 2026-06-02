// input: text

'use client'

import { useState } from "react"
import { food_items } from "./Food_Items";

function SearchFoodItem()
{
    const [searchItem , setSearchItem] = useState('');
    const [input, setInput] = useState("");

    const filtered_items = searchItem=="" ? [] :food_items.filter((item) => {
        return item.name.toLowerCase().includes(searchItem.toLowerCase());
    })

    function handleClick(e:any)
    {
        setSearchItem(input);
    }

    return (
        <>
        <h1>Search :</h1>
        <label></label>
        <input type="text" id='search-item' 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        />

        <button onClick={handleClick}>Search</button>
    
        <h1>Filtered Food Items :</h1>
        {
            filtered_items.map((item, idx) => {
                return(
                    <div key={idx}>
                        <h4>{item.name}</h4>
                        <p>{item.price}</p>
                    </div>
                )
            })
        }
        </>
    )
}

export default SearchFoodItem;