function Header({ userName, onLogout }) {
  return (
    <header style={{
      padding: "10px 20px",
      background: "#007bff",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 100
    }}>
      <h1>BookMyEvent</h1>
      <div>
        <span>Welcome, {userName}</span>
        <button onClick={onLogout} style={{ marginLeft: "10px" }}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;