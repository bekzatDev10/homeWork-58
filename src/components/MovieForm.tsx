import { useState } from "react";

interface Props {
    onAdd: (title: string) => void;
}
const MovieForm = ({ onAdd }: Props) => {
    const [title, setTitle] = useState("");

    const addMovie = () => {
        if (!title.trim()) {
            return;
        }
        onAdd(title.trim());
        setTitle("");
    };

    return (
        <div>
            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <button onClick={addMovie}>Add movie</button>
        </div>
    );
};

export default MovieForm;
