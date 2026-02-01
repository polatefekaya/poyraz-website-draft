import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Poyraz | Rising Star',
  description: 'Pro Football Player Portfolio',
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-black text-white selection:bg-primary selection:text-black">
      <h1 className="text-6xl md:text-9xl font-heading font-black tracking-tighter text-center uppercase">
        Poyraz
        <span className="block text-primary text-2xl md:text-4xl mt-4 font-sans font-bold tracking-normal">
          The Future of Football
        </span>
      </h1>
    </main>
  );
}
