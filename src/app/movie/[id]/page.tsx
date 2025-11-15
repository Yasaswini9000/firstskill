import Image from 'next/image';
import { Movie } from '@/types';

interface MovieDetailPageProps {
  params: {
    id: string;
  };
}

async function getMovieDetails(id: string): Promise<Movie> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error('TMDB_API_KEY is not defined in .env.local');
  }

  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch movie details');
  }

  const data: Movie = await res.json();
  return data;
}

export default async function MovieDetailPage({ params }: MovieDetailPageProps) {
  const movie = await getMovieDetails(params.id);
  const posterUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div className="pt-16">
      <div className="relative h-[56.25vw] min-h-[400px] max-h-[800px] w-full">
        <Image
          src={posterUrl}
          alt={movie.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>
      <div className="container mx-auto p-8 md:p-12">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{movie.title}</h1>
        <p className="text-white text-sm md:text-base mb-8">{movie.release_date}</p>
        <p className="text-white text-lg max-w-4xl">{movie.overview}</p>
      </div>
    </div>
  );
}