'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types';

interface MovieRowProps {
  movies: Movie[];
  categoryTitle: string;
}

const MovieRow = ({ movies, categoryTitle }: MovieRowProps) => {
  return (
    <div className="mb-8">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4">{categoryTitle}</h2>
      <div className="flex overflow-x-auto space-x-4 pb-4">
        {movies.map((movie) => {
          const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
          return (
            <Link href={`/movie/${movie.id}`} key={movie.id} className="flex-shrink-0">
              <div className="w-40 md:w-48 transform transition-transform duration-200 hover:scale-105">
                <Image
                  src={posterUrl}
                  alt={movie.title}
                  width={200}
                  height={300}
                  className="rounded-lg object-cover"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MovieRow;