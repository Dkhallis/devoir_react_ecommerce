import type { CartProduct } from "../api"

interface Props {
    product: CartProduct,
    addToCart: (product: CartProduct) => void,
    removeFromCart: (product: CartProduct) => void
}

export default function CartItem({ product, addToCart, removeFromCart }: Props) {
    return (
        <div className="cart-item">
            <h3 className="cart-item__name">{product.name}</h3>
            <p className="cart-item__price">Price: {product.price.toFixed(2)}€</p>            
            <p className="cart-item__quantity">Quantity: {product.cartQty}</p>
            <button className="cart-item__remove" onClick={() => removeFromCart(product)}>-</button>
            <button className="cart-item__add" onClick={() => addToCart(product)} disabled={product.quantity === 0}>
                +
            </button>
        </div>
    )
}