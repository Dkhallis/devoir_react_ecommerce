import type { CartProduct } from "../api";
import CartItem from "./CartItem";

interface Props {
    products: CartProduct[];
    addToCart: (product: CartProduct) => void;
    removeFromCart: (product: CartProduct) => void;
    clearCart: () => void;
}

export default function Cart({ products, addToCart, removeFromCart, clearCart}: Props) {
    const items = products.map(product => <CartItem key={product.id} product={product} addToCart={addToCart} removeFromCart={removeFromCart} />);
    const total = products.reduce((sum, product) => sum + Number(product.price) * product.cartQty, 0);
    const itemCount = products.reduce((sum, product) => sum + product.cartQty, 0);
    return (
        <div className="cart">
            <h2 className="cart__title">Cart ({itemCount})</h2>
            {items}
            {itemCount > 0 && <button className="button"onClick={clearCart}>Clear cart</button>}
            {itemCount === 0 ? ( 
                <p>Your cart is empty</p>
            ) : (
                <p className="cart__total">Total: {total.toFixed(2)}€</p>
            )}  
        </div>
    )
}