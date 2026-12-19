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
    { id: Math.random() , title:title },
  ]);


  const deleteMovie = (id: number) => {
           setMovies((prev) => prev.filter((movie) => movie.id !== id));
       };

  setTitle("");
   }
  return (
      <div>
        <h1>Список фильмов</h1>

        <input
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        />
        <button onClick={ addMovie }>Add movie</button>
          {movies.map(movie => (
              <div
                  key={ movie.id }>
                  { movie.title }</div>
          ))}
      </div>
  );
};

export default App;