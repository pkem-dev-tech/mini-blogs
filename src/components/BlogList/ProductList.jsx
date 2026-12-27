import { Link, useNavigate } from 'react-router-dom';
import './ProductList.css';

function ProductList(props) {

    const blogs = props.blogs;
    const navigate = useNavigate();
    return (
        <div className="product-list">
            {blogs.map(blog => (
                <div className="blog-preview" key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                        <h2>{blog.title}</h2>
                        {blog.description && <p className="blog-description">{blog.description}</p>}
                        <p className="blog-author">by: {blog.author}</p>
                    </Link>
                    <div className="blog-actions">
                        <button onClick={() => navigate(`/edit/${blog.id}`)}>update</button>
                        <button onClick={() => props.handleDelete(blog.id)}>delete</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ProductList;
