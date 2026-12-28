export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <h3>🛍️ Shopora</h3>
          <p>Quality products at honest prices, delivered to your door.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <p>Electronics</p>
          <p>Fashion</p>
          <p>Home & Kitchen</p>
        </div>
        <div>
          <h4>Help</h4>
          <p>Track order</p>
          <p>Returns</p>
          <p>Contact us</p>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Shopora. Built with React, Node.js, Express and MongoDB.</div>
    </footer>
  );
}
