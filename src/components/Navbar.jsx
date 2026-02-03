import ThreeDotMenu from "./ThreeDotMenu";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Left: Logo */}
      <div className="nav-left">
        <span className="logo">JoinGroup</span>
      </div>

      {/* Center: Search (optional) */}
      <div className="nav-center">
        <input
          type="text"
          placeholder="Search groups..."
          className="nav-search"
        />
      </div>

      {/* Right: Three dots */}
      <div className="nav-right">
        <ThreeDotMenu />
      </div>
    </nav>
  );
}
