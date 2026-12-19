import { useState, useCallback } from "react";
import MovieItem from "./components/MovieItem";
import Jokes from "./components/Jokes";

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

    const deleteMovie = useCallback((id: number) => {
        setMovies(prev => prev.filter(movie => movie.id !== id));
    }, []);

    const editMovie = useCallback((id: number, newTitle: string) => {
        setMovies(prev => prev.map(movie => {
            if (movie.id === id) {
                return { ...movie, title: newTitle };
            }

            return movie;
        }));
    }, []);

    return (
        <div>
            <h1>Список фильмов</h1>

            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
            />

            <button onClick={addMovie}>Add movie</button>

            {movies.map(movie => (
                <MovieItem
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    editMovie={editMovie}
                    deleteMovie={deleteMovie}
                />
            ))}

            <Jokes />
        </div>
    );
};

export default App;