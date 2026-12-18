import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createMovie, getErrorMessage } from "../api/movies";
import MovieForm from "../components/MovieForm";

export default function AddMoviePage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleSubmit = async (data) => {
    setSaving(true);
    setServerError(null);

    try {
      await createMovie(data);
      navigate("/movies");
    } catch (err) {
      setServerError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Add movie</h1>
      <MovieForm
        onSubmit={handleSubmit}
        submitLabel="Add movie"
        saving={saving}
        serverError={serverError}
      />
    </div>
  );
}
