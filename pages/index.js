import Link from "next/link";
import movies from "../data/movies";

export async function getServerSideProps() {
  return {
    props: {
      movies,
    },
  };
}

export default function Home({ movies }) {
  return (
    <main style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Popular Movies</h1>

      <ul>
        {movies.map((movie) => (
          <li key={movie.id} style={{ marginBottom: "8px" }}>
            <Link href={`/movies/${movie.id}`}>
              {movie.title} ({movie.year})
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
