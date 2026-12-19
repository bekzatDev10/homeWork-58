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
      </div>
  );
};

export default App;