import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="p-6 text-center">
        <h2 className="text-2xl font-semibold mb-2">Section d’accueil</h2>
        <p>Bienvenue dans la page d’accueil de notre site simple.</p>
      </div>
    </>
  );
}
