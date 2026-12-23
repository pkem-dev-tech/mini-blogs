import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FormProduct.css";

function AddFormProduct() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [author, setAuthor] = useState('');
    const [isPending, setIsPending] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsPending(true);
        const blog = { title, description, author };
        console.log(blog);
        fetch('http://localhost:8000/blogs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(blog),
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Could not fetch the data for that resource");
                }
                return res.json();
            })
            .then((data) => {
                console.log("New blog added", data);
                setIsPending(false);
                navigate(`/blogs/${data.id}`);
            })
            .catch((err) => {
                console.error(err);
                setIsPending(false);
            });


    }


    return (
        <div className="Create-Products">
            <h2>Create A New Note</h2>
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
                <button type="submit" disabled={isPending}>
                    {isPending ? "Adding..." : "Add Note"}
                </button>
            </form>
            <h2>{title}</h2>
            <h2>{description}</h2>
            <h2>{author}</h2>
        </div>
    )
}

export default AddFormProduct;