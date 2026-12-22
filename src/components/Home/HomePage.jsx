import { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './Home.css';
import ProductList from '../BlogList/ProductList'
function Home() {
    const [note, setNote] = useState([
        { note: 'THE NOTEBOOK', title: 'Developer Notes', desc: 'Short read on code, tool, and  everyday development.' }
    ]);
    const [blogs, setBlogs] = useState(null);
    useEffect(() => {
        fetch('http://localhost:8000/blogs')
            .then(res => {
                if (!res.ok) {
                    throw Error('could not fetch the data')
                }
                return res.json();
            })
            .then(data => {
                setBlogs(data);
                console.log(data);
            })
    }, [])
    return (
        <div className='Home'>
            <Navbar />
            <div className="notebook">
                <p className='text-gray-500'>{note[0].note}</p>
                <h1>{note[0].title}</h1>
                <p>{note[0].desc}</p>
            </div>
            {blogs && <ProductList blogs={blogs} title="All Blogs" />}
        </div>
    )
}
export default Home;