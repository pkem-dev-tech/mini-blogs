import { useState } from 'react';
import Navbar from '../Navbar/Navbar';
import './Home.css';
import ProductList from '../BlogList/ProductList'
import useFetch from './useFetch';
function Home() {
    const [note] = useState([
        { note: 'THE NOTEBOOK', title: 'Developer Notes', desc: 'Short read on code, tool, and  everyday development.' }
    ]);

    const { data: blogs, isPending, error, setData: setBlogs } = useFetch('http://localhost:8000/blogs');

    const handleDelete = (id) => {
        fetch(`http://localhost:8000/blogs/${id}`, {
            method: 'DELETE'
        }).then((res) => {
            if(!res.ok) {
                throw new Error('Could not delete the data')
            }
            setBlogs(blogs.filter(blog => blog.id !== id));
        }).catch(err => console.log(err.message));
    }
    return (
        <div className='Home'>
            <Navbar />
            <div className="notebook">
                <p className='text-gray-500'>{note[0].note}</p>
                <h1>{note[0].title}</h1>
                <p>{note[0].desc}</p>
            </div>
            {isPending && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {blogs && <ProductList blogs={blogs} title="All Blogs" handleDelete={handleDelete} />}
        </div>
    )
}
export default Home;
