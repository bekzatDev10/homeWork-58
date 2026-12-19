import { useState } from "react";

interface Movie {
  id: number;
  title: string;
}
const App = () => {
  const [title, setTitle] = useState<Movie[]>([]);

  return (
      <div>
        <h1>Список фильмов</h1>
        <input/>
      </div>
  );
};

export default App;