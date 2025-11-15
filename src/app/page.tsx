import { Movie, MovieApiResponse } from '@/types';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';

async function getPopularMovies(): Promise<Movie[]> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error('TMDB_API_KEY is not defined in .env.local');
  }

  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      const errorDetails = await res.text();
      throw new Error(
        `Failed to fetch popular movies: ${res.status} ${res.statusText}. Details: ${errorDetails}`
      );
    }

    const data: MovieApiResponse = await res.json();
    return data.results;
  } catch (error) {
    if (error instanceof Error) {
      // Log the full error for debugging on the server
      console.error('Fetch failed:', error);
      // Throw a more user-friendly error to be caught by the component
      throw new Error(
        `Network error when fetching popular movies. Please check your internet connection or firewall settings. Details: ${error.message}`
      );
    }
    throw new Error(
      `An unknown network error occurred when fetching popular movies.`
    );
  }
}

export default async function HomePage() {
  try {
    const movies = await getPopularMovies();

    if (movies.length === 0) {
      return (
        <div className="flex items-center justify-center h-screen">
          <p>No movies found. Please check your TMDB API key.</p>
        </div>
      );
    }

    const heroMovie = movies[0];
    const trendingMovies = movies.slice(1, 11);
    const topRatedMovies = movies.slice(11, 21);

    return (
      <div>
        <HeroBanner movie={heroMovie} />
        <div className="p-8 md:p-12">
          <MovieRow movies={trendingMovies} categoryTitle="Trending Now" />
          <MovieRow movies={topRatedMovies} categoryTitle="Top Rated" />
        </div>
      </div>
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">
            Error Fetching Data
          </h1>
          <p className="text-gray-400">{errorMessage}</p>
        </div>
      </div>
    );
  }
}
