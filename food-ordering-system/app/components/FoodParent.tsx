'use client'

import { useState } from "react";
import SearchFoodItem from "./Search";
import Filter from "./Filter";
import Sort from "./Sort";
import FoodList from "./FoodList";
import { useRouter } from "next/navigation";


type FoodItem = {
    item_id: number;
    item_name: string;
    price: number;
    category: string;
    restaurant_id: number;
    restaurant_name: string;
};


export default function FoodParent({food_items} : {
    food_items: FoodItem[];
}) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [order, setOrder] = useState("default");

    // Learnt a new thing ,In NextJS we use useRouter in place of useNavigate() in React
    // React -> useNavigate()
    // NextJs -> userouter()

    const router = useRouter();

    let result = [...food_items];

    // Search
    if (search) {
        result = result.filter(item =>
            item.item_name
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }

    // Category
    if (category !== "All") {
        result = result.filter(item =>
            item.category === category
        );
    }

    // Sort
    if (order === "low-high") {
        result.sort((a, b) => a.price - b.price);
    }

    if (order === "high-low") {
        result.sort((a, b) => b.price - a.price);
    }


    function handleClick()
    {
        router.push('/restaurants');
    }


    return (
        <>
            <div className="flex gap-5 my-5">
                <SearchFoodItem
                    search={search}
                    setSearch={setSearch}
                />

                <Filter
                    category={category}
                    setCategory={setCategory}
                />

                <Sort
                    order={order}
                    setOrder={setOrder}
                />

                <button onClick={handleClick} className="ml-auto border px-4 rounded-md mr-18 bg-green-200">View Restaurants</button>
            </div>

            <FoodList food_items={result}/>
        </>
    );
}