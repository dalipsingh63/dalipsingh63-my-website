import { useState } from "react";
import { Link } from "react-router-dom";


export function Navbar() {
const [open, setOpen] = useState(false);


return (
<nav className="w-full bg-gray-900 text-white px-6 py-4 shadow-lg">
<div className="flex justify-between items-center">
<h1 className="text-2xl font-bold">MyWebsite</h1>


{/* Desktop Menu */}
<ul className="hidden md:flex gap-6 text-lg">
<li><Link to="/" className="hover:text-blue-400">Home</Link></li>
<li><Link to="/about" className="hover:text-blue-400">About</Link></li>
<li><Link to="/login" className="hover:text-blue-400">Login</Link></li>
<li><Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link></li>
</ul>


{/* Mobile Menu Button */}
<button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
☰
</button>
</div>


{/* Mobile Menu */}
{open && (
<ul className="mt-4 flex flex-col gap-4 md:hidden bg-gray-800 p-4 rounded-lg">
<li><Link to="/" className="hover:text-blue-400">Home</Link></li>
<li><Link to="/about" className="hover:text-blue-400">About</Link></li>
<li><Link to="/login" className="hover:text-blue-400">Login</Link></li>
<li><Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link></li>
</ul>
)}
</nav>
);
}