import Image from 'next/image';
import { Movie } from '@/types';

interface HeroBannerProps {
  movie: Movie;
}

const HeroBanner = ({ movie }: HeroBannerProps) => {
  const posterUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div className="relative h-[56.25vw] min-h-[400px] max-h-[800px] w-full">
      <Image
        src={posterUrl}
        alt={movie.title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-8 md:p-12">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{movie.title}</h1>
        <p className="text-white text-sm md:text-base max-w-2xl line-clamp-3">{movie.overview}</p>
      </div>
    </div>
  );
};

export default HeroBanner;