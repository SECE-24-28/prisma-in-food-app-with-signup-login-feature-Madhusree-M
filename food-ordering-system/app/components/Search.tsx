'use client'

import { useState } from "react"

function SearchFoodItem({search, setSearch} : {
    search : string;
    setSearch : React.Dispatch<React.SetStateAction<string>>;
    })

    {
    const [input, setInput] = useState(search);

    function handleClick()
    {
        setSearch(input);
    }


    return (
        <div className="flex justify-end">
        <label></label>

        <div>
            <input type="text" id='search-item' 
            placeholder="Search food here.."
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            className="border rounded-md m-5 h-8"
            />
            <button onClick={handleClick} className="border px-5 py-1 rounded-md">Search</button>
        </div>
    
        {/* {
            filtered_items.map((item, idx) => {
                return(
                    <div key={idx}>
                        <h4>{item.name}</h4>
                        <p>{item.price}</p>
                    </div>
                )
            })
        } */}
        </div>
    )
}

export default SearchFoodItem;