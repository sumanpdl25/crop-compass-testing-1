import { Link } from "react-router-dom";
import { ShoppingCart, User, ListOrdered } from "lucide-react";
import { useRecoilValue } from "recoil";
import { noofitemsincart } from "../store/atom";

function Navbar() {
  const noOfItems = useRecoilValue(noofitemsincart);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#B6CEB4]/80 backdrop-blur-md z-50 py-4 px-10 flex justify-between items-center border-b border-[#3E4A3D]/10">
      
      {/* Brand Logo */}
      <div className="text-2xl font-bold text-[#3E4A3D] tracking-tight">
        <Link to="/home" className="hover:opacity-80 transition-opacity">
          Crop<span className="italic font-serif font-medium"> Compass</span>
        </Link>
      </div>

      {/* Navigation Icons */}
      <div className="flex items-center space-x-8">
        
        {/* My Orders Icon */}
        <Link 
          to="/myorders" 
          className="text-[#3E4A3D] hover:text-[#4F6D46] transition-all hover:scale-110 active:scale-95"
          title="My Orders"
        >
          <ListOrdered size={24} strokeWidth={2} />
        </Link>

        {/* Profile Icon */}
        <Link 
          to="/profile" 
          className="text-[#3E4A3D] hover:text-[#4F6D46] transition-all hover:scale-110 active:scale-95"
          title="Profile"
        >
          <User size={24} strokeWidth={2} />
        </Link>

        {/* Cart Icon with Badge */}
        <Link 
          to="/cart" 
          className="relative text-[#3E4A3D] hover:text-[#4F6D46] transition-all hover:scale-110 active:scale-95"
          title="Shopping Cart"
        >
          <ShoppingCart size={24} strokeWidth={2} />
          {noOfItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#3E4A3D] text-[#D9E9CF] rounded-full text-[10px] font-bold w-5 h-5 flex items-center justify-center shadow-lg border-2 border-[#B6CEB4]">
              {noOfItems}
            </span>
          )}
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;