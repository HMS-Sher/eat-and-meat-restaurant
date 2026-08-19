import { X, Trash2, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ 
  isOpen = true, 
  onClose, 
  cartItems = [], 
  onRemoveItem, 
  onClearCart 
}) => {
  if (!isOpen) return null;

  // Total price calculation
  const subtotal = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  // Order place karne par alert popup, cart clear aur drawer close
  const handleCheckout = () => {
    alert('Order Placed Successfully!');
    if (onClearCart) onClearCart(); // Cart reset/khali hoga
    onClose();                      // Drawer close hoga
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-white/10 text-white flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0B0F19]">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-6 h-6 text-[#E65100]" />
              <h2 className="text-xl font-bold tracking-wide font-serif uppercase">Your Order</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 text-gray-400 space-y-3">
                <ShoppingBag className="w-12 h-12 mx-auto opacity-30 text-[#E65100]" />
                <p className="text-base font-semibold">Your cart is empty.</p>
                <p className="text-xs text-gray-500">Add items from the menu to build your feast!</p>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div 
                  key={`${item.id || index}-${index}`}
                  className="flex items-center justify-between bg-[#1A1A1A] p-4 rounded-xl border border-white/5 shadow-md"
                >
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-14 h-14 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1 ml-4">
                    <h4 className="font-bold text-sm text-white">{item.name || item.title}</h4>
                    <span className="text-[#E65100] text-sm font-extrabold mt-1 block">
                      RS {item.price}
                    </span>
                  </div>
                  <button 
                    onClick={() => onRemoveItem(index)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Remove Item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Button */}
          <div className="p-6 border-t border-white/10 bg-[#0B0F19] space-y-4">
            <div className="flex justify-between text-base font-medium text-gray-300">
              <span>Subtotal</span>
              <span className="text-[#E65100] font-black text-xl">RS {subtotal}</span>
            </div>
            <p className="text-xs text-gray-500">Taxes and delivery fee calculated at checkout.</p>
            <button 
              disabled={cartItems.length === 0}
              onClick={handleCheckout}
              className="w-full bg-[#E65100] hover:bg-[#C84300] disabled:opacity-40 text-white py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#E65100]/20"
            >
              Proceed to Checkout (RS {subtotal})
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;