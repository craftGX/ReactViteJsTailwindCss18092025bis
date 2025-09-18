export default function Hero() {
  return (
    <section className="bg-gray-100 py-16 px-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Bienvenue sur mon site</h1>
      <p className="text-lg mb-6 text-gray-700">Un site moderne avec React, Vite et Tailwind CSS</p>
      <img
        src="https://picsum.photos/800/500"
        alt="hero"
        className="mx-auto rounded-lg shadow-lg"
      />
    </section>
  );
}
