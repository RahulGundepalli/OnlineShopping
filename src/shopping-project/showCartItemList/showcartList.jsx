import { useLocation } from "react-router-dom";

export function ShowCartList() {
    const location = useLocation();
    const cartItems = location.state?.cartItems || [];

    return (
        <div>
            <h1>Cart Item List</h1>
            {cartItems.length > 0 ? (
                <ul>
                    {cartItems.map((item, idx) => (
                        <li key={idx}>{item.title}</li>
                    ))}
                </ul>
            ) : (
                <p>No items in cart</p>
            )}
        </div>
    );
}
