import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createMovie, getErrorMessage } from "../api/movies";
import MovieForm from "../components/MovieForm";
import { useToast } from "../components/ToastContext";
import usePageTitle from "../hooks/usePageTitle";

export default function AddMoviePage() {
  usePageTitle("Add movie");
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (data) => {
    setSaving(true);

    try {
      const movie = await createMovie(data);
      showToast(`${movie.title} added`);
      navigate("/movies");
    } catch (err) {
      showToast(getErrorMessage(err), "error");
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
      />
    </div>
  );
}
