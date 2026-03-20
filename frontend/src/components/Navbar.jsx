import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Button from './Button';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="w-full px-6 h-20 flex justify-between items-center">
      {/* Logo Section */}
      <Link to="/home" className="text-xl font-black tracking-tighter text-white uppercase">
        WATER<span className="text-indigo-500">COOLER</span>
      </Link>

      {/* Navigation Section */}
      <div className="flex items-center space-x-6 md:space-x-10 text-sm font-semibold tracking-wide">
        <Link to="/home" className="text-slate-300 hover:text-indigo-400 transition">Home</Link>
        <Link to="/contact" className="text-slate-300 hover:text-indigo-400 transition">Contact</Link>
        
        {user ? (
          <Button onClick={logout} variant="danger" className="py-2 px-5 text-xs shadow-lg shadow-red-500/10">
            Logout
          </Button>
        ) : (
          <Link to="/login">
            <Button className="py-2 px-5 text-xs shadow-lg shadow-indigo-500/10">Sign In</Button>
          </Link>
        )}
      </div>
    </nav>
  );
};


export default Navbar;