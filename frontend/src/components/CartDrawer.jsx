import { useState } from 'react';

const CartDrawer = ({ isOpen, cartItems = [], onClose, onRemoveItem, onClearCart, onPlaceOrder }) => {
  const [step, setStep] = useState('cart'); // 'cart' or 'checkout'
  const [placedOrder, setPlacedOrder] = useState(null); // Success screen state

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    deliveryType: 'delivery', // 'delivery' or 'pickup'
    paymentMethod: 'cod', // 'cod', 'easypaisa', 'jazzcash', 'card'
    transactionId: ''
  });

  if (!isOpen) return null;

  // Subtotal & Delivery Fee Calculation
  const subtotal = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const deliveryFee = customer.deliveryType === 'delivery' ? 150 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!customer.name || !customer.phone) {
      alert("Please fill in required fields (Name & Phone)");
      return;
    }
    if (customer.deliveryType === 'delivery' && !customer.address) {
      alert("Please provide complete delivery address");
      return;
    }
    if ((customer.paymentMethod === 'easypaisa' || customer.paymentMethod === 'jazzcash') && !customer.transactionId) {
      alert("Please enter the Transaction ID / Ref Number after sending payment");
      return;
    }

    const finalOrderDetails = {
      ...customer,
      id: `ORD-${Date.now().toString().slice(-4)}`,
      subtotal,
      deliveryFee,
      grandTotal,
      items: cartItems,
      status: 'Pending',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onPlaceOrder(finalOrderDetails);
    setPlacedOrder(finalOrderDetails); // Trigger success confirmation view
    onClearCart();
  };

  const handleCloseAll = () => {
    setPlacedOrder(null);
    setStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="bg-[#121722] w-full max-w-md h-full flex flex-col justify-between border-l border-white/10 text-white shadow-2xl">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-[#0B0F19]">
          <h2 className="text-lg font-bold text-[#E65100]">
            {placedOrder ? 'Order Confirmation' : step === 'cart' ? 'Your Order Cart' : 'Checkout & Payment'}
          </h2>
          <button 
            type="button"
            onClick={handleCloseAll}
            className="p-2 text-gray-400 hover:text-white rounded-lg bg-white/5"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          
          {/* STEP 3: ORDER SUCCESS SCREEN */}
          {placedOrder ? (
            <div className="text-center space-y-5 my-auto py-6">
              <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                ✅
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-white">Order Received!</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Order ID: <span className="text-[#FFB74D] font-mono font-bold">{placedOrder.id}</span>
                </p>
              </div>

              <div className="bg-[#0B0F19] p-4 rounded-xl border border-white/10 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-400">Estimated Delivery Time:</span>
                  <span className="text-green-400 font-bold">⏱️ 30 - 45 Mins</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-gray-400">Total Amount:</span>
                  <span className="text-[#FFB74D] font-bold">Rs. {placedOrder.grandTotal}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-gray-400">Payment Mode:</span>
                  <span className="text-gray-200 uppercase font-semibold">{placedOrder.paymentMethod}</span>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/923227580041?text=${encodeURIComponent(
                  `Assalam-o-Alaikum! I have placed Order ${placedOrder.id} for Rs. ${placedOrder.grandTotal} via ${placedOrder.paymentMethod.toUpperCase()}. Please confirm my order.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-lg transition"
              >
                💬 Track / Confirm on WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCloseAll}
                className="text-xs text-gray-400 hover:text-white underline pt-2 block mx-auto cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          ) : step === 'cart' ? (
            
            /* STEP 1: CART ITEMS LIST */
            <>
              {cartItems.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <p className="text-4xl mb-3">🛒</p>
                  <p className="font-semibold">Your cart is empty</p>
                  <p className="text-xs text-gray-500 mt-1">Add delicious items from menu to start</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-[#0B0F19] rounded-xl border border-white/5">
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                        )}
                        <div>
                          <h4 className="text-sm font-semibold">{item.name}</h4>
                          <p className="text-xs text-[#FFB74D]">Rs. {item.price}</p>
                        </div>
                      </div>
                      <button 
                        type="button"
                        onClick={() => onRemoveItem(index)}
                        className="text-red-400 hover:text-red-300 text-xs bg-red-500/10 hover:bg-red-500/20 px-2.5 py-1.5 rounded-lg transition"
                      >
                        Remove
                      </button>
                    </div>
                  ))}

                  <button 
                    type="button"
                    onClick={onClearCart}
                    className="w-full text-xs text-gray-400 hover:text-red-400 py-2 transition text-center"
                  >
                    Clear Entire Cart
                  </button>
                </div>
              )}
            </>
          ) : (

            /* STEP 2: CHECKOUT & LOCATION / PAYMENT FORM */
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4 text-sm">
              
              {/* Service Method Switch */}
              <div>
                <label className="text-xs text-gray-400 uppercase font-semibold block mb-2">Order Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomer(prev => ({ ...prev, deliveryType: 'delivery' }))}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                      customer.deliveryType === 'delivery' 
                        ? 'border-[#E65100] bg-[#E65100]/20 text-white' 
                        : 'border-white/10 bg-[#0B0F19] text-gray-400'
                    }`}
                  >
                    🚴 Home Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomer(prev => ({ ...prev, deliveryType: 'pickup' }))}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                      customer.deliveryType === 'pickup' 
                        ? 'border-[#E65100] bg-[#E65100]/20 text-white' 
                        : 'border-white/10 bg-[#0B0F19] text-gray-400'
                    }`}
                  >
                    🛍️ Takeaway / Pickup
                  </button>
                </div>
              </div>

              {/* Customer Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-300 block mb-1">Full Name *</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    value={customer.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Ali Raza" 
                    className="w-full bg-[#0B0F19] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#E65100] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-300 block mb-1">Phone Number (WhatsApp) *</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    required 
                    value={customer.phone}
                    onChange={handleInputChange}
                    placeholder="0300-1234567" 
                    className="w-full bg-[#0B0F19] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#E65100] outline-none"
                  />
                </div>

                {customer.deliveryType === 'delivery' && (
                  <div>
                    <label className="text-xs text-gray-300 block mb-1">Complete Delivery Address *</label>
                    <textarea 
                      name="address" 
                      required
                      rows={2}
                      value={customer.address}
                      onChange={handleInputChange}
                      placeholder="House No, Street, Landmark, Area Name..." 
                      className="w-full bg-[#0B0F19] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#E65100] outline-none resize-none"
                    />
                  </div>
                )}
              </div>

              {/* Payment Methods Options */}
              <div>
                <label className="text-xs text-gray-400 uppercase font-semibold block mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {[
                    { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
                    { id: 'easypaisa', label: 'Easypaisa', icon: '📱' },
                    { id: 'jazzcash', label: 'JazzCash', icon: '📲' },
                    { id: 'card', label: 'Card on Delivery', icon: '💳' }
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setCustomer(prev => ({ ...prev, paymentMethod: method.id }))}
                      className={`p-2.5 rounded-xl border text-xs text-left transition ${
                        customer.paymentMethod === method.id 
                          ? 'border-[#E65100] bg-[#E65100]/20 text-white font-bold' 
                          : 'border-white/10 bg-[#0B0F19] text-gray-400'
                      }`}
                    >
                      <span className="mr-1.5">{method.icon}</span> {method.label}
                    </button>
                  ))}
                </div>

                {/* Mobile Wallet Details */}
                {(customer.paymentMethod === 'easypaisa' || customer.paymentMethod === 'jazzcash') && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-2 text-xs">
                    <p className="font-semibold text-amber-400">
                      Send Rs. {grandTotal} to {customer.paymentMethod.toUpperCase()}:
                    </p>
                    <p className="text-gray-200">Account Title: <strong className="text-white">Eat & Meet Restaurant</strong></p>
                    <p className="text-gray-200">Account No: <strong className="text-amber-300">0322-7580041</strong></p>
                    
                    <div className="pt-2">
                      <label className="text-[10px] text-gray-400 block mb-1">Transaction TRX ID / Ref Number *</label>
                      <input 
                        type="text" 
                        name="transactionId"
                        required
                        value={customer.transactionId}
                        onChange={handleInputChange}
                        placeholder="e.g. TRX-9821389" 
                        className="w-full bg-[#0B0F19] border border-white/20 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                )}

                {customer.paymentMethod === 'card' && (
                  <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-xs">
                    <p className="text-blue-300 font-medium">Card POS Machine Available</p>
                    <p className="text-[11px] text-gray-400 mt-1">Rider will bring the POS card terminal to your address.</p>
                  </div>
                )}
              </div>

            </form>
          )}
        </div>

        {/* Footer Actions */}
        {!placedOrder && cartItems.length > 0 && (
          <div className="p-5 border-t border-white/10 bg-[#0B0F19] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>Rs. {subtotal}</span>
              </div>
              
              {step === 'checkout' && customer.deliveryType === 'delivery' && (
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Charges</span>
                  <span>Rs. {deliveryFee}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                <span>Total Amount</span>
                <span className="text-[#FFB74D]">Rs. {step === 'checkout' ? grandTotal : subtotal}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button 
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full bg-[#E65100] hover:bg-[#C84300] active:scale-98 text-white font-bold py-3 rounded-xl transition text-sm shadow-lg cursor-pointer"
              >
                Proceed to Checkout →
              </button>
            ) : (
              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-1/3 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition text-xs cursor-pointer"
                >
                  ← Back
                </button>
                <button 
                  type="submit"
                  form="checkout-form"
                  className="w-2/3 bg-green-600 hover:bg-green-500 active:scale-98 text-white font-bold py-3 rounded-xl transition text-xs shadow-lg cursor-pointer"
                >
                  Confirm & Place Order
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default CartDrawer;