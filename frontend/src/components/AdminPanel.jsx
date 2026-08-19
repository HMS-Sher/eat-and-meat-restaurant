import { useState } from 'react';

const AdminPanel = ({ 
  items, 
  orders, 
  onAddItem, 
  onDeleteItem, 
  onDeleteOrder, 
  onClose, 
  onLogout 
}) => {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'menu'
  const [newItem, setNewItem] = useState({ name: '', price: '', category: 'Burgers', description: '', image: '' });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;

    onAddItem({
      id: Date.now(),
      name: newItem.name,
      price: Number(newItem.price),
      category: newItem.category,
      description: newItem.description || 'Delicious food item',
      image: newItem.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500'
    });

    setNewItem({ name: '', price: '', category: 'Burgers', description: '', image: '' });
    alert('Item added successfully!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-[#121722] border border-white/10 w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col h-[90vh] overflow-hidden text-white">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-[#0B0F19]">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-[#E65100]">Admin Control Panel</h2>
            <div className="flex bg-white/5 p-1 rounded-xl gap-1">
              <button 
                onClick={() => setActiveTab('orders')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'orders' ? 'bg-[#E65100] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Orders ({orders.length})
              </button>
              <button 
                onClick={() => setActiveTab('menu')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'menu' ? 'bg-[#E65100] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Menu Items ({items.length})
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={onLogout}
              className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg text-xs font-semibold"
            >
              Logout
            </button>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg bg-white/5">
              ✕
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'orders' ? (
            /* ORDERS MANAGEMENT TAB */
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Live Customer Orders</h3>
              
              {orders.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <p className="text-3xl mb-2">📥</p>
                  <p>No orders received yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {orders.map((order) => {
                    // WhatsApp message payload for quick confirmation
                    const customerPhone = order.phone || order.customer?.phone || '';
                    const cleanPhone = customerPhone.replace(/[^0-9]/g, '');
                    const formattedPhone = cleanPhone.startsWith('0') ? `92${cleanPhone.slice(1)}` : cleanPhone;
                    
                    const msg = `Assalam-o-Alaikum ${order.name || order.customer?.name || 'Valued Customer'}! 🍔\nYour Order *${order.id}* has been *Confirmed* by Eat & Meet.\n\n*Estimated Delivery Time:* 30-40 Minutes\n*Total Amount:* Rs. ${order.grandTotal || order.total}\n*Delivery Address:* ${order.address || order.customer?.address || 'Pickup'}\n\nThank you for ordering with us!`;

                    return (
                      <div key={order.id} className="bg-[#0B0F19] border border-white/10 rounded-xl p-4 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="text-xs font-mono bg-[#E65100]/20 text-[#FFB74D] px-2 py-0.5 rounded font-bold">
                                {order.id}
                              </span>
                              <h4 className="font-bold text-base text-white mt-1">{order.name || order.customer?.name}</h4>
                              <p className="text-xs text-gray-400">📞 {order.phone || order.customer?.phone}</p>
                            </div>
                            <div className="text-right">
                              <span className="text-sm font-extrabold text-green-400 block">Rs. {order.grandTotal || order.total}</span>
                              <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-0.5 rounded uppercase">
                                {order.deliveryType || order.customer?.deliveryType || 'Delivery'}
                              </span>
                            </div>
                          </div>

                          <div className="text-xs bg-white/5 p-2.5 rounded-lg space-y-1 my-2 text-gray-300">
                            <p><strong>Address:</strong> {order.address || order.customer?.address || 'N/A'}</p>
                            <p><strong>Payment:</strong> <span className="uppercase text-amber-400">{order.paymentMethod || order.customer?.paymentMethod}</span> {order.transactionId && `(TRX: ${order.transactionId})`}</p>
                          </div>

                          <div className="border-t border-white/5 pt-2">
                            <p className="text-[11px] font-semibold text-gray-400 mb-1">Ordered Items:</p>
                            <ul className="text-xs space-y-0.5 text-gray-300">
                              {order.items?.map((it, i) => (
                                <li key={i} className="flex justify-between">
                                  <span>• {it.name}</span>
                                  <span className="text-gray-400">Rs. {it.price}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                          <a
                            href={`https://wa.me/${formattedPhone}?text=${encodeURIComponent(msg)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-green-600 hover:bg-green-500 text-white text-xs font-bold py-2 rounded-lg text-center transition flex items-center justify-center gap-1"
                          >
                            💬 Send Delivery Time WhatsApp
                          </a>
                          <button 
                            onClick={() => onDeleteOrder(order.id)}
                            className="bg-red-500/20 hover:bg-red-500/40 text-red-400 p-2 rounded-lg text-xs"
                            title="Complete or Clear Order"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            
            /* MENU MANAGEMENT TAB */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Add New Item Form */}
              <div className="bg-[#0B0F19] p-4 rounded-xl border border-white/10 space-y-3 h-fit">
                <h3 className="text-sm font-bold text-[#E65100] uppercase">Add New Menu Item</h3>
                <form onSubmit={handleFormSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1">Item Name</label>
                    <input 
                      type="text" 
                      required
                      value={newItem.name} 
                      onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                      placeholder="e.g. Zinger Burger" 
                      className="w-full bg-[#121722] border border-white/10 p-2 rounded text-white outline-none focus:border-[#E65100]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1">Price (PKR)</label>
                    <input 
                      type="number" 
                      required
                      value={newItem.price} 
                      onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                      placeholder="e.g. 450" 
                      className="w-full bg-[#121722] border border-white/10 p-2 rounded text-white outline-none focus:border-[#E65100]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1">Category</label>
                    <select 
                      value={newItem.category} 
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                      className="w-full bg-[#121722] border border-white/10 p-2 rounded text-white outline-none"
                    >
                      <option value="Burgers">Burgers</option>
                      <option value="Steaks">Steaks</option>
                      <option value="Pizza">Pizza</option>
                      <option value="Beverages">Beverages</option>
                      <option value="Desserts">Desserts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1">Image URL</label>
                    <input 
                      type="url" 
                      value={newItem.image} 
                      onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                      placeholder="https://..." 
                      className="w-full bg-[#121722] border border-white/10 p-2 rounded text-white outline-none focus:border-[#E65100]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1">Description</label>
                    <textarea 
                      rows={2}
                      value={newItem.description} 
                      onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                      placeholder="Short detail..." 
                      className="w-full bg-[#121722] border border-white/10 p-2 rounded text-white outline-none resize-none"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-[#E65100] hover:bg-[#C84300] text-white font-bold py-2 rounded transition"
                  >
                    + Save Item to Menu
                  </button>
                </form>
              </div>

              {/* Live Items List */}
              <div className="lg:col-span-2 space-y-3">
                <h3 className="text-sm font-bold text-gray-400 uppercase">Existing Items List</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[55vh] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="bg-[#0B0F19] p-3 rounded-xl border border-white/5 flex gap-3 items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <h4 className="font-bold text-xs text-white">{item.name}</h4>
                          <span className="text-[10px] text-[#E65100] font-semibold">{item.category}</span>
                          <p className="text-xs text-[#FFB74D] font-bold">Rs. {item.price}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onDeleteItem(item.id)}
                        className="text-red-400 hover:text-red-300 text-xs p-1.5 bg-red-500/10 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminPanel;