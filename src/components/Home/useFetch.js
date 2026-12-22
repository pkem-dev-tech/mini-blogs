import { useEffect, useState } from "react"

const useFetch = () => {
    const [blogs, setBlogs] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setTimeout(() => {
            fetch()
                .then(res => {
                    if (!res.ok) {
                        throw Error('could not fetch the data')
                    }
                    return res.json();
                })
                .then(data => {
                    setBlogs(data);
                    setLoading(false);
                    setError(null)
                })

        }, 1000)
    }, [])
    return { blogs, loading, error };
}
export default useFetch;