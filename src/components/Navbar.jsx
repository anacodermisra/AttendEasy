function Navbar() {
  return (
    <div className="navbar">
      <div className="navbarlist">
        <ul>
          <li className="Navbarheading">AttendEasy</li>
          <li className="logout">
            <a href="/" title="Logout">
              <i className="fas fa-sign-out-alt action-icon logout-icon"></i>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
