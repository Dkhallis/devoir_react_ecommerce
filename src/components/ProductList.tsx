import type { Product } from "../api";
import ProductCard from "./ProductCard";

interface Props {
    products: Product[];
    addToCart: (product: Product) => void;
}

export default function ProductList({ products, addToCart }: Props) {
    const productCards = products.map(product => <ProductCard key={product.id} product={product} addToCart={addToCart} />);
    
    return <div className="product-list">{productCards}</div>;
}