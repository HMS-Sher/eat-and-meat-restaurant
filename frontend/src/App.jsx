import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import CartDrawer from './components/CartDrawer';
import MenuModal from './components/MenuModal';
import { menuItems as initialMenuItems } from './data/menuData';

function App() {
  // Menu Items State (LocalStorage Sync)
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('app_menu_items');
    return savedItems ? JSON.parse(savedItems) : initialMenuItems;
  });

  // Orders State (LocalStorage Sync)
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('app_orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);

  // Storage Sync
  useEffect(() => {
    localStorage.setItem('app_menu_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('app_orders', JSON.stringify(orders));
  }, [orders]);

  // Cart Handlers
  const handleAddToCart = (item) => setCart((prevCart) => [...prevCart, item]);
  const handleRemoveFromCart = (indexToRemove) => setCart(cart.filter((_, index) => index !== indexToRemove));
  const handleClearCart = () => setCart([]);

  // Order Placement Handler
  const handlePlaceOrder = (orderDetails) => {
    setOrders((prevOrders) => [orderDetails, ...prevOrders]);
  };

  // Order Status & Admin Controls
  const handleDeleteOrder = (orderId) => {
    setOrders((prevOrders) => prevOrders.filter(order => order.id !== orderId));
  };

  const handleAddItem = (newItem) => setItems([newItem, ...items]);
  const handleDeleteItem = (id) => setItems(items.filter(item => item.id !== id));
  const handleUpdatePrice = (id, newPrice) => setItems(items.map(item => item.id === id ? { ...item, price: newPrice } : item));

  const scrollToReservation = () => {
    const section = document.getElementById('reservation');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#e5e5e5]">
      <Navbar 
        cartCount={cart.length} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminLoginOpen(true)}
        onOpenBookTable={scrollToReservation}
        onOpenMenuModal={() => setIsMenuModalOpen(true)}
      />
      
      <Hero onOpenBookTable={scrollToReservation} />
      <MenuSection menuItemsList={items} onAddToCart={handleAddToCart} />
      <ReservationSection /> 
      <ContactSection />
      <Footer />

      {/* Menu Modal */}
      <MenuModal 
        isOpen={isMenuModalOpen} 
        onClose={() => setIsMenuModalOpen(false)} 
        items={items}
      />

      {/* Cart Drawer Component */}
      <CartDrawer 
        isOpen={isCartOpen}
        cartItems={cart}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Admin Login Modal */}
      {isAdminLoginOpen && !isAdminAuthenticated && (
        <AdminLogin 
          onLoginSuccess={() => setIsAdminAuthenticated(true)}
          onClose={() => setIsAdminLoginOpen(false)}
        />
      )}

      {/* Admin Panel Component */}
      {isAdminAuthenticated && (
        <AdminPanel 
          items={items}
          orders={orders}
          onAddItem={handleAddItem}
          onDeleteItem={handleDeleteItem}
          onUpdatePrice={handleUpdatePrice}
          onDeleteOrder={handleDeleteOrder}
          onClose={() => setIsAdminAuthenticated(false)}
          onLogout={() => {
            setIsAdminAuthenticated(false);
            setIsAdminLoginOpen(false);
          }}
        />
      )}
    </div>
  );
}

export default App;