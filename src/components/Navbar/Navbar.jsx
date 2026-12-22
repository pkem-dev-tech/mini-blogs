import { Plus } from 'lucide-react';
import './Navbar.css';
import { Link } from 'react-router-dom';
function Navbar() {
    return (
        <nav className='navbar'>
            <h2>Mini Dev Blog</h2>
            <button>
                <Link to='/AddProduct'>
                    <Plus /> <span>New POST</span>
                </Link>

            </button>
        </nav>
    )
}

export default Navbar;