import { useEffect, useState } from 'react';
import './App.css'
import { getCollection, type CartProduct, type Category, type Product } from './api';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ProductFilters from './components/ProductFilters';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sort, setSort] = useState('default');
  const [total, setTotal] = useState(0);
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function addToCart(product: Product) {
    const p = cartItems.find(item => item.id === product.id);
    const cartProduct = { ...product, cartQty: p ? p.cartQty + 1 : 1, quantity: product.quantity - 1 };
    if (p) {
      setCartItems(prevItems => prevItems.map(item => item.id === product.id ? cartProduct : item));
    } else {
      setCartItems(prevItems => [...prevItems, cartProduct]);
    }
    setProducts(prevProducts => prevProducts.map(item => item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item));
  }

  function removeFromCart(product: CartProduct) {
    const p = cartItems.find(item => item.id === product.id);
    if (p) {
      if (p.cartQty > 1) {
        const cartProduct = { ...product, cartQty: p.cartQty - 1, quantity: product.quantity + 1 };
        setCartItems(prevItems => prevItems.map(item => item.id === product.id ? cartProduct : item));
      } else {
        setCartItems(prevItems => prevItems.filter(item => item.id !== product.id));
      }
    }
    setProducts(prevProducts => prevProducts.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
  }

  function clearCart() {
    setProducts(prevProducts => prevProducts.map(product => {
      const item = cartItems.find( item => item.id === product.id);
      return item ? { ...product, quantity: product.quantity + item.cartQty } : product;
    }));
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
            <ProductList products={visibleProducts} addToCart={addToCart} />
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
