
function ProductList(props) {

    const blogs = props.blogs;


    console.log(props.blogs)
    return (
        <div>
            <div className="product-list">
                {blogs.map(blog => {
                    <div>
                        <div className="blog-preview" key={blog.id}>
                            <h2>{blog.title}</h2>
                            <p>by: {blog.author}</p>
                        </div>

                    </div>
                }
                )}
            </div>
        </div>
    )
}

export default ProductList;