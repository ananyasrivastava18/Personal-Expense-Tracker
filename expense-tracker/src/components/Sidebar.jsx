
function Sidebar({ activePage, onNavigate }) {
  const menuItems = [
    { label: "Dashboard", page: "dashboard", icon: "▦" },
    { label: "Transactions", page: "dashboard", icon: "⇄" },
    { label: "Analytics", page: "analytics", icon: "▥" },
    { label: "Settings", page: "settings", icon: "⚙" },
  ];

  return (
    <aside>
      <h3>Menu</h3>

      <ul>
        {menuItems.map((item) => (
          <li
            key={item.label}
            className={
              activePage === item.page &&
              (item.page !== "dashboard" || item.label === "Dashboard")
                ? "active-menu-item"
                : ""
            }
            onClick={() => {
              if (item.page !== "settings") {
                onNavigate(item.page);
              }
            }}
          >
            <span className="menu-icon">{item.icon}</span>
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
