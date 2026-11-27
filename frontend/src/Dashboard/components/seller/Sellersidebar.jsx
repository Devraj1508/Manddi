
function SellerSidebar({ activeTab, setActiveTab }) {

  const menuItems = [
    "Dashboard",
    "My Products",
    "Add Product",
    "Orders",
    "Shop Profile",
    "Settings"
  ];

  return (
    <aside className="seller-sidebar">

      <h2 className="seller-logo">Dukaan360</h2>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className={
              activeTab === item ? "active" : ""
            }
            onClick={() => setActiveTab(item)}
          >
            {item}
          </button>
        ))}
      </nav>

    </aside>
  );
}

export default SellerSidebar;
