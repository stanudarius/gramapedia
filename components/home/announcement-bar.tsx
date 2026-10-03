import { Sparkles } from "lucide-react";

export function AnnouncementBar() {
  return (
    <aside className="announcement-bar" aria-label="Anunț important">
      <div className="shell announcement-bar__inner">
        <span className="announcement-bar__badge">
          <Sparkles size={13} aria-hidden="true" />
          <span>Ce e nou în Gramapedia?</span>
        </span>
        <p className="announcement-bar__text">
          Echipa Clubului lucrează intens la dezvoltarea unei platforme de pregătire pentru examenele naționale și admiterile în universitățile de profil. Mai multe detalii vor fi comunicate curând. <em>Rămâi aproape!</em>
        </p>
      </div>
    </aside>
  );
}
