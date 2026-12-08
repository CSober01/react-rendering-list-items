import movies from "../data/movies";

export default function MoviesList() {
  return (
    <div className="flex flex-col items-center gap-10">
      {movies.map((movie) => (
        <article
          key={movie.title}
          className="flex w-full max-w-md gap-4 rounded-lg bg-white p-4 text-sm text-gray-900 shadow-lg"
        >
          <img
            src={movie.image}
            alt={movie.title}
            className="h-16 w-16 shrink-0 rounded-md object-cover"
          />

          <div className="space-y-2">
            <p>Title: {movie.title}</p>
            <p>Year: {movie.year}</p>
            <p>Runtime: {movie.runtime}</p>

            <div className="flex flex-wrap items-center gap-2">
              <span>Genres:</span>

              {movie.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full bg-rose-200 px-3 py-1 text-xs"
                >
                  {genre}
                </span>
              ))}
            </div>

            <p>IMDB Ratings: {movie.imdbRating}</p>
            <p>IMDB Votes: {movie.imdbVotes}</p>
          </div>
        </article>
      ))}
    </div>
  );
}