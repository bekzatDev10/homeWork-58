import { useState, useEffect } from "react";

const getJoke = () => {
    return fetch("https://api.chucknorris.io/jokes/random")
        .then(res => res.json())
        .then(data => data.value)
        .catch(() => "Шутка не загрузилась");
};

const Jokes = () => {
    const [joke, setJoke] = useState("");

    useEffect(() => {
        getJoke().then(setJoke);
    }, []);

    const loadJoke = () => {
        getJoke().then(setJoke);
    };

    return (
        <div>
            <h2>Шутки от Чака</h2>

            <p>{joke}</p>
            <button onClick={loadJoke}>
                Ещё одну шуточку
            </button>
        </div>
    );
};

export default Jokes;