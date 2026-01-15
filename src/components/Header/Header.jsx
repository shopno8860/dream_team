import logo from "../../assets/logo.png";

const Header = ({ coins }) => {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* LEFT: Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10" />
          </div>

          {/* CENTER: Coin (mobile & tablet only) */}
          <div className="lg:hidden">
            <button className="px-3 py-1 rounded-md bg-yellow-800 font-semibold">
             {coins} coins 🪙 
            </button>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            {/* Desktop Menu */}
            <nav className="hidden lg:flex gap-6  font-medium">
              <a href="#">Home</a>
              <a href="#">Fixtures</a>
              <a href="#">Team</a>
              <a href="#">Schedules</a>
            </nav>

            {/* Desktop Coin */}
            <button className="hidden lg:block px-4 py-2 rounded-md bg-yellow-800  font-semibold">
              {coins} coins 🪙 
            </button>

            {/* Mobile Menu Icon */}
            <div className="lg:hidden">
              <button className="text-2xl">☰</button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
