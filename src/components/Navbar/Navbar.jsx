import { Plus } from 'lucide-react';
import './Navbar.css';
function Navbar() {
    return (
        <nav className='navbar'>
            <h2>Mini Dev Blog</h2>
            <button>
                <Plus /> <span>New POST</span>
            </button>
        </nav>
    )
}

export default Navbar;