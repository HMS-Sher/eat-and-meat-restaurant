import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { menuItems as defaultMenuItems } from '../data/menuData';

const MenuModal = ({ isOpen, onClose, items }) => {
  if (!isOpen) return null;

  // Safe data check
  const menuList = (items && items.length > 0) ? items : defaultMenuItems;

  // PDF Download Function
  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();

      // Header Title
      doc.setFontSize(20);
      doc.setTextColor(230, 81, 0);
      doc.text("EAT & MEET - OFFICIAL MENU", 14, 20);

      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text("Steakhouse & Grill | Call: 0322-7580041", 14, 26);
      doc.text("--------------------------------------------------------------------------------", 14, 30);

      // Preparing Data for PDF Table
      const tableRows = menuList.map(item => [
        item.category || 'General',
        item.name || 'Unnamed Item',
        `Rs. ${item.price || 0}`,
        item.description || 'N/A'
      ]);

      // Call autoTable directly as a function
      autoTable(doc, {
        startY: 35,
        head: [['Category', 'Item Name', 'Price', 'Description']],
        body: tableRows,
        headStyles: { fillColor: [230, 81, 0], textColor: [255, 255, 255], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [245, 245, 245] },
        styles: { fontSize: 8, cellPadding: 3 },
        columnStyles: {
          0: { cellWidth: 35 },
          1: { cellWidth: 40 },
          2: { cellWidth: 25 },
          3: { cellWidth: 85 }
        }
      });

      // Save PDF
      doc.save("Eat_and_Meet_Menu.pdf");
    } catch (error) {
      console.error("PDF Generation Error:", error);
      alert("PDF Error: " + error.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#121722] border border-white/10 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-white">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#0B0F19]">
          <div>
            <h2 className="text-xl font-bold uppercase text-[#E65100]">Eat & Meet Menu Card</h2>
            <p className="text-xs text-gray-400">View complete menu or download PDF version</p>
          </div>

          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={handleDownloadPDF}
              className="bg-[#E65100] hover:bg-[#C84300] active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
              Download PDF
            </button>

            <button 
              type="button"
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-lg bg-white/5 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body - Items List */}
        <div className="p-6 overflow-y-auto space-y-6">
          {menuList.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No menu items available.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {menuList.map((item, index) => (
                <div key={item.id || index} className="p-4 bg-[#0B0F19] rounded-xl border border-white/5 flex gap-4">
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-white">{item.name}</h4>
                        <span className="text-[#FFB74D] font-extrabold text-xs">Rs. {item.price}</span>
                      </div>
                      <span className="text-[10px] text-[#E65100] font-semibold tracking-wider uppercase block mt-0.5">{item.category}</span>
                      <p className="text-gray-400 text-xs mt-1 line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default MenuModal;