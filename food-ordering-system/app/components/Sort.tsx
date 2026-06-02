export default function Sort({order, setOrder}: {
    order: string;
    setOrder: React.Dispatch<React.SetStateAction<string>>;
})
{
    return(
        <>
        <select 
        value={order} 
        onChange={(e) => setOrder(e.target.value)}
        className="border rounded-md m-3"
        >
            <option value="default">Sort By Default</option>
            <option value="low-high">Low-High</option>
            <option value="high-low">High-Low</option>
        </select>
        {/* {
            sorted_items.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <h3>{item.price}</h3>
                    <h3>{item.category}</h3>
                </div>
            ))
        } */}
        </>
    )
}