import { memo } from "react";
import type { Movie } from "../types";

interface Props extends Movie {
    editMovie: (id: number, title: string) => void;
    deleteMovie: (id: number) => void;
}

const MovieItem = memo(({ id, title, editMovie, deleteMovie }: Props) => {
    return (
        <div>
            <input
                value={title}
                onChange={e => editMovie(id, e.target.value)}
            />
            <button onClick={() => deleteMovie(id)}>
                Delete
            </button>
        </div>
    );
});

export default MovieItem;