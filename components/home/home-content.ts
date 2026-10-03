import { BookOpen, CalendarDays, Compass, FileText, GraduationCap, Lightbulb, MessageCircle, Sparkles } from "lucide-react";
import type { Feature } from "./feature-card";

export const learningSteps: Feature[] = [
  {
    label: "01 / Ritm",
    title: "Întâlniri săptămânale",
    description:
      "Clubul se întâlnește săptămânal, în incinta Colegiului Național „Gheorghe Lazăr”. Programul este comunicat după etapa de înscriere.",
    icon: CalendarDays,
  },
  {
    label: "02 / Metodă",
    title: "Jocuri & activități interactive",
    description:
      "Regulile nu rămân pe tablă. Le descoperim prin jocuri, exemple și activități care pun limba în mișcare.",
    icon: Sparkles,
  },
  {
    label: "03 / Transfer",
    title: "Analizăm texte reale",
    description:
      "Lucrăm cu materiale autentice și urmărim cum o regulă devine claritate în exprimare, la școală și dincolo de ea.",
    icon: FileText,
  },
];

export const reasons: Feature[] = [
  {
    label: "01",
    title: "Cultură generală",
    description: "O limbă înțeleasă bine deschide mai mult decât o listă de excepții.",
    icon: BookOpen,
  },
  {
    label: "02",
    title: "Gândire logică",
    description: "Când vezi relația dintre cuvinte, începi să vezi mai clar și relația dintre idei.",
    icon: Lightbulb,
  },
  {
    label: "03",
    title: "Exprimare coerentă",
    description: "Regula devine utilă atunci când te ajută să construiești un mesaj precis.",
    icon: MessageCircle,
  },
];

export const audiences: Feature[] = [
  {
    label: "Gimnaziu",
    title: "Clasele V–VIII",
    description: "Pentru elevii care vor să își consolideze baza și să se pregătească pentru Evaluarea Națională.",
    icon: BookOpen,
  },
  {
    label: "Liceu",
    title: "Clasele IX–XII",
    description: "Pentru cei care vor să își rafineze exprimarea și să fie mai siguri pe ei la examene.",
    icon: GraduationCap,
  },
  {
    label: "Mai departe",
    title: "Drept · Poliție · Jurnalism",
    description: "Pentru elevii care privesc gramatica drept o bază pentru domenii în care cuvântul contează.",
    icon: Compass,
  },
];
