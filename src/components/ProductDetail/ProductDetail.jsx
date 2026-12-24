import { Link, useParams } from "react-router-dom";
import useFetch from '../Home/useFetch';
import './ProductDetail.css';

function ProductDetail() {
    const { id } = useParams();
    const { data: blog, isPending, error } = useFetch('http://localhost:8000/blogs/' + id);

    return (
        <div className="product-detail">
            {isPending && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {blog && (
                <article>
                    <h1>{blog.title}</h1>
                    <h3>by: {blog.author}</h3>
                    <p>{blog.description}</p>
                    <Link to="/">
                        Back
                    </Link>
                </article>
                
            )}
            
        </div>
    )
}

export default ProductDetail;
