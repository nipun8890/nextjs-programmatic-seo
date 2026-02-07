import Head from "next/head";
import movies from "../../data/movies";

export async function getServerSideProps({ params }) {
  const movie = movies.find(
    (m) => m.id === parseInt(params.id)
  );

  return {
    props: {
      movie,
    },
  };
}

export default function MoviePage({ movie }) {
  if (!movie) {
    return <p>Movie not found</p>;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Movie",
    "name": movie.title,
    "datePublished": movie.year,
    "description": movie.description,
  };

  return (
    <>
      <Head>
        <title>{movie.title} ({movie.year}) | Movie Details</title>
        <meta
          name="description"
          content={movie.description}
        />

        {/* OpenGraph */}
        <meta property="og:title" content={movie.title} />
        <meta
          property="og:description"
          content={movie.description}
        />

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </Head>

      <main style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>{movie.title}</h1>
        <p><strong>Year:</strong> {movie.year}</p>
        <p>{movie.description}</p>
      </main>
    </>
  );
}
