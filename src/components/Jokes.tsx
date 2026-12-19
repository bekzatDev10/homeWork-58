import { useState, useEffect } from "react";

const Jokes = () => {
    const [joke, setJoke] = useState("");

    useEffect(() => {
        fetch("https://api.chucknorris.io/jokes/random")
            .then(response => response.json())
            .then(data => setJoke(data.value));
    }, []);

    return (
        <div>
            <h2>Joke</h2>
            <p>{joke}</p>
        </div>
    );
};

export default Jokes;