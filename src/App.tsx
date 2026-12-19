import { useState } from "react";

interface Movie {
    id: number;
    title: string;
}

const App = () => {
    const [title, setTitle] = useState("");
    const [movies, setMovies] = useState<Movie[]>([]);

    const addMovie = () => {
        setMovies(prev => [
            ...prev,
            { id: Math.random(), title }
        ]);

        setTitle("");
    };

    const deleteMovie = (id: number) => {
        setMovies(prev => prev.filter(movie => movie.id !== id));
    };

    const editMovie = (id: number, newTitle: string) => {
        setMovies(prev => prev.map(movie => {
            if (movie.id === id) {
                return { ...movie, title: newTitle };
            }

            return movie;
        }));
    };

    return (
        <div>
            <h1>Список фильмов</h1>

            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
            />

            <button onClick={addMovie}>Add movie</button>

            {movies.map(movie => (
                <div key={movie.id}>
                    <input
                        value={movie.title}
                        onChange={e => editMovie(movie.id, e.target.value)}
                    />

                    <button onClick={() => deleteMovie(movie.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default App;