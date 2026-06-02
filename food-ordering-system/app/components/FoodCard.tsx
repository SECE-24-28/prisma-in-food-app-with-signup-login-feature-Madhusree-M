const item = {
    id: 1,
    name: 'Dosa',
    price: 70,
    category: 'Veg'
}

export default function FoodCard()
{
    return(
        <>
        <div className="border" key={item.id}>
            <h2>{item.name}</h2>
            <h2>₹{item.price}</h2>
            <h2>{item.category}</h2>
        </div>
        </>
    )
}