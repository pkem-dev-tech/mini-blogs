import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../Home/useFetch";
import "../AddProduct/FormProduct.css";

function FormUpdate() {
    const { id } = useParams();
    const { data: blog, isPending, error } = useFetch('http://localhost:8000/blogs/' + id);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [author, setAuthor] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (blog) {
            setTitle(blog.title);
            setDescription(blog.description);
            setAuthor(blog.author);
        }
    }, [blog]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsUpdating(true);
        const updatedBlog = { title, description, author };
        fetch(`http://localhost:8000/blogs/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedBlog),
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Could not update the blog");
                }
                return res.json();
            })
            .then(() => {
                setIsUpdating(false);
                navigate('/');
            })
            .catch((err) => {
                console.error(err);
                setIsUpdating(false);
            });
    }

    return (
        <div className="Create-Products">
            {isPending && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {blog && (
                <>
                    <h2>Update Note</h2>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="">Enter Title:</label>
                        <input type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter Title"
                        />
                        <label htmlFor="">Enter Description:</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                        <label htmlFor="">Enter Author:</label>
                        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
                        <button type="submit" disabled={isUpdating}>
                            {isUpdating ? "Updating..." : "Update Note"}
                        </button>
                    </form>
                </>
            )}
        </div>
    )
}

export default FormUpdate;
