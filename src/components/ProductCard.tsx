import { API_BASE_URL, type Product } from "../api";

interface Props {
    product: Product;
    addToCart: (product: Product) => void;
    cartQty: number;
}

export default function ProductCard({ product, addToCart, cartQty }: Props) {
    const available = product.quantity - cartQty;
    return (
        <article className="product-card">
            {product.image ? (
                <img className="product-card__image" src={API_BASE_URL + product.image.contentUrl} alt={product.name} />
            ) : (
                <div className="product-card__image product-card__image--placeholder" aria-hidden="true">
                    {product.name.charAt(0)}
                </div>
            )}
            <div className="product-card__body">
                <h2 className="product-card__name">{product.name}</h2>
                <p className="product-card__quantity">Available: {available}</p>
                <p className="product-card__description">{product.description}</p>
                <p className="product-card__price">{product.price.toFixed(2)}€</p>                <p className="product-card__quantity">Available: {product.quantity}</p>
                <button className="product-card__add-to-cart" onClick={() => addToCart(product)} disabled={available <= 0}>
                    Add to Cart
                </button>
            </div>
        </article>
    )
}