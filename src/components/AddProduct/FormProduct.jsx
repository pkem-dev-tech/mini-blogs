import { useState } from "react";
import "./FormProduct.css";

function AddFormProduct() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [author, setAuthor] = useState('');


    return (
        <div className="Create-Products">
            <h2>Create A New Note</h2>
            <form>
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
                {/* {!isPending && <button>Add Note</button>}
                {isPending && <button disabled>Adding Note...</button>} */}
            </form>
            <h2>{title}</h2>
            <h2>{description}</h2>
            <h2>{author}</h2>
        </div>
    )
}

export default AddFormProduct;