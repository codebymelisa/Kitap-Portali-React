import React from 'react';
import { Link } from 'react-router-dom';

// sepetCount ismini kullanarak App.jsx ile tam bağladık
const Navbar = ({ sepetCount }) => (
  <header>
    <div className="logo"><h1>kitap diyarı</h1></div>
    <nav>
      <ul>
        <li><Link to="/">anasayfa</Link></li>
        <li><Link to="/kategoriler">kategoriler</Link></li>
        <li><Link to="/hakkimizda">hakkımızda</Link></li>
        <li><Link to="/iletisim">iletişim</Link></li>
      </ul>
    </nav>
    <div className="buttons">
      <Link to="/login"><button className="login-btn">giriş</button></Link>
      <Link to="/sepet"><button className="cart-btn">sepet ({sepetCount})</button></Link>
    </div>
  </header>
);

export default Navbar;