import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getErrorMessage, getMovie, updateMovie } from "../api/movies";
import MovieForm from "../components/MovieForm";
import { ErrorState, LoadingState } from "../components/PageStates";

export default function EditMoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    let active = true;

    getMovie(id)
      .then((data) => {
        if (active) setMovie(data);
      })
      .catch((err) => {
        if (active) setLoadError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, retryToken]);

  const handleRetry = () => {
    setLoading(true);
    setLoadError(null);
    setRetryToken((current) => current + 1);
  };

  const handleSubmit = async (data) => {
    setSaving(true);
    setServerError(null);

    try {
      await updateMovie(id, data);
      navigate("/movies");
    } catch (err) {
      setServerError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Edit movie</h1>
      {loading ? (
        <LoadingState />
      ) : loadError ? (
        <div className="mt-6">
          <ErrorState message={loadError} onRetry={handleRetry} />
        </div>
      ) : (
        <MovieForm
          initialValues={movie}
          onSubmit={handleSubmit}
          submitLabel="Save changes"
          saving={saving}
          serverError={serverError}
        />
      )}
    </div>
  );
}
