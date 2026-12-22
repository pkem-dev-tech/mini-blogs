
import './ProductList.css';

function ProductList(props) {

    const blogs = props.blogs;
    return (
        <div className="product-list">
            {blogs.map(blog => (
                <div className="blog-preview" key={blog.id}>
                    <h2>{blog.title}</h2>
                    {blog.description && <p className="blog-description">{blog.description}</p>}
                    <p className="blog-author">by: {blog.author}</p>
                </div>
            ))}
        </div>
    )
}

export default ProductList;