import { SculptureFallback } from './_CurrentStage';
import './_group.css';

export function Current() {
  return <main className="cab-studio dark-band">
    <header className="cab-studio-head"><span className="mono">Cabiclair · Référence actuelle</span><span className="mono cab-accent">Original</span></header>
    <div className="cab-studio-title"><h1>Cinq plans</h1><p>Version statique finale de la sculpture existante, extraite du site.</p></div>
    <div className="cab-stage"><SculptureFallback /></div>
    <p className="cab-studio-note">Référence conservée. Les quatre propositions animées sont dans les cadres voisins.</p>
  </main>;
}
