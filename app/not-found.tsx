import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🌙</div>
        <h1 className="text-6xl font-serif text-gold-400 glow-text mb-4">404</h1>
        <p className="text-2xl text-cosmic-200 mb-8">
          This celestial page has drifted into the void
        </p>
        <Link href="/" className="cosmic-button px-8 py-3 rounded-full text-white font-semibold inline-block">
          Return Home
        </Link>
      </div>
    </div>
  );
}