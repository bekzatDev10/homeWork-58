import { useState, useCallback } from "react";
import type { Movie } from "./types";
import MovieForm from "./components/MovieForm";
import MovieItem from "./components/MovieItem";
import Jokes from "./components/Jokes";

const App = () => {
    const [movies, setMovies] = useState<Movie[]>([]);

    const addMovie = (title: string) => {
        setMovies(prev => [
            ...prev,
            { id: Math.random(), title }
        ]);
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
            <MovieForm onAdd={addMovie} />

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