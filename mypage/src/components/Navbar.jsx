import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <img src="https://dummyimage.com/100x40/000/fff&text=LOGO" alt="logo" />
      <ul className="flex space-x-6">
        <li>
          <Link to="/" className="hover:text-gray-300">
            Accueil
          </Link>
        </li>
        <li>
          <Link to="/services" className="hover:text-gray-300">
            Services
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-gray-300">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
