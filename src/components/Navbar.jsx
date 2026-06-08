// src/components/Navbar.jsx
import './Navbar.css';

const navLinks = [
  { label: 'Trang chủ', active: false },
  { label: 'Khám phá', active: false },
  { label: 'Gian hàng', active: false },
  { label: 'Bác sĩ AI', active: false },
  { label: 'Đồ thị tri thức', active: false },
  { label: 'Blog', active: false },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Brand */}
      <div className="navbar-brand">
        <i className="bi bi-flower2"></i>
        Plantify
      </div>

      {/* Nav links */}
      <ul className="navbar-nav">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a href="#" className={`nav-link${link.active ? ' active' : ''}`}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="navbar-actions">
        <button className="icon-btn" title="Chế độ sáng/tối">
          <i className="bi bi-brightness-high"></i>
        </button>
        <a href="#" className="btn-login">Hỏi AI</a>
        <a href="#" className="btn-login">Đăng nhập</a>
        <a href="#" className="btn-register">Đăng ký</a>
      </div>
    </nav>
  );
}
