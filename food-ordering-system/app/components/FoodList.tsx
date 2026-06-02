type FoodItem = {
    item_id: number;
    item_name: string;
    price: number;
    category: string;
    restaurant_id: number;
    restaurant_name: string;
};


export default function FoodList({food_items}: {food_items : FoodItem[]})
{
    return(
        <div className="flex flex-wrap gap-7 mx-10">
        {
            food_items.map((item) => (
                <div key={item.item_id} className="border bg-slate-100 p-5 w-80 rounded-md">
                    <h1 className="font-bold text-2xl">{item.item_name}</h1>
                    <h1 >Price : ₹{item.price}</h1>
                    <h1>Category : {item.category}</h1>
                    <h1 className="font-semibold text-xl">Restaurant : {item.restaurant_name}</h1>
                </div>
            ))
        }
        </div>
    )
}