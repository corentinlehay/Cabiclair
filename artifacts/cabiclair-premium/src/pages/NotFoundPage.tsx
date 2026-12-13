import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="dark-band pt-36 pb-24" aria-labelledby="not-found-title">
      <div className="wrap">
        <p className="eyebrow">Erreur 404</p>
        <h1 id="not-found-title" className="display mt-6 text-[clamp(2.6rem,7vw,5.4rem)]">
          Page introuvable.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[hsl(42_20%_80%)]">
          Cette adresse ne correspond à aucune page du site Cabiclair.
        </p>
        <div className="mt-9">
          <Link href="/" className="btn btn-lueur" data-testid="link-back-home">
            Retour à l'accueil <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
