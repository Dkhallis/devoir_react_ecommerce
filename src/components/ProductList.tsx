import type { CartProduct, Product } from "../api";
import ProductCard from "./ProductCard";

interface Props {
    products: Product[];
    cartItems: CartProduct[];
    addToCart: (product: Product) => void;
}

export default function ProductList({ products, cartItems, addToCart }: Props) {
    const productCards = products.map(product => {
        const item = cartItems.find(item => item.id === product.id);
        return <ProductCard key={product.id} product={product} cartQty={item ? item.cartQty : 0} addToCart={addToCart} />;
    });

    return <div className="product-list">{productCards}</div>;
}