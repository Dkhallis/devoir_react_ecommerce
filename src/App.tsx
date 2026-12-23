import { useEffect, useState } from 'react';
import './App.css'
import { getCollection, type CartProduct, type Category, type Product } from './api';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ProductFilters from './components/ProductFilters';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartProduct[]>(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) as CartProduct[] : [];
  });  
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sort, setSort] = useState('default');
  const [total, setTotal] = useState(0);
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

      function addToCart(product: Product) {
      const item = cartItems.find(item => item.id === product.id);
      const cartQty = item ? item.cartQty : 0;
      if (cartQty >= product.quantity) return;

      if (item) {
        setCartItems(prevItems => prevItems.map(item => item.id === product.id ? { ...item, cartQty: item.cartQty + 1 } : item));
      } else {
        setCartItems(prevItems => [...prevItems, { ...product, cartQty: 1 }]);
      }
    }

    function removeFromCart(product: CartProduct) {
      if (product.cartQty > 1) {
        setCartItems(prevItems => prevItems.map(item => item.id === product.id ? { ...item, cartQty: item.cartQty - 1 } : item));
      } else {
        setCartItems(prevItems => prevItems.filter(item => item.id !== product.id));
      }
    }

    function clearCart() {
      setCartItems([]);
    }

  async function loadMore() {
    if (!nextUrl) return;
    setIsLoading(true);
    const data =await getCollection<Product>(nextUrl);
    setProducts(prevProducts => [...prevProducts, ...data.items]);
    setNextUrl(data.next);
    setIsLoading(false);
  }

  useEffect(() => {
    
    const fetchProducts = async () => {
      const productsData = await getCollection<Product>('/products');
      setProducts(productsData.items);
      setTotal(productsData.total);
      setNextUrl(productsData.next)

      const categoriesData = await getCollection<Category>('/categories');
      setCategories(categoriesData.items);
    };

    fetchProducts();
  }, []);

  useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}, [cartItems]);

  const visibleProducts = products.filter(product =>
  selectedCategory === '' || product.category['@id'] === selectedCategory
  );
  if (sort === 'asc') visibleProducts.sort((a, b) => a.price - b.price);
  if (sort === 'desc') visibleProducts.sort((a, b) => b.price - a.price);

  return (
    <>
      <header className="header">
        <h1 className="header__title">Ecommerce</h1>
      </header>
      <main className="main">
        <div>
            <ProductFilters categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} sort={sort} setSort={setSort} count={visibleProducts.length} />
            <ProductList products={visibleProducts} cartItems={cartItems} addToCart={addToCart} />
          <div className="load-more">
              <p>{products.length} of {total} products loaded</p>
            {nextUrl && (
              <button className="button" onClick={loadMore} disabled={isLoading}>
                {isLoading ? 'Loading…' : 'Load more'}
              </button>
            )}
          </div>
        </div>      
        <Cart products={cartItems} addToCart={addToCart} removeFromCart={removeFromCart} clearCart={clearCart} />
      </main>
    </>
  )
}

export default App
