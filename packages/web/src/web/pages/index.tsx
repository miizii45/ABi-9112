import {
  CheckCircle2,
  Sparkles,
  Compass,
  Rocket,
  BrainCircuit,
  ListChecks,
  Heart,
  ShieldCheck,
  Zap,
  Target,
  Smile,
  Wand2,
  CalendarDays,
  MessageCircle,
  Quote,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "../components/reveal";
import { FaqItem } from "../components/faq-item";

const WHATSAPP_LINK = "https://wa.me/1234567890?text=Bonjour%2C%20je%20souhaite%20commander%20l'eBook%20Ose%20Te%20Lancer";
const CONTACT_LINK = "mailto:contact@osetelancer.com";

export default function Index() {
  return (
    <div className="min-h-screen bg-white text-[#333333] overflow-x-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#F0EAE0]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          <span className="font-display font-bold text-lg tracking-tight">
            Ose Te Lancer
          </span>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#E8A89A] text-white px-5 py-2.5 text-sm font-medium hover:brightness-95 hover:scale-[1.02] transition-all duration-300 shadow-sm"
          >
            Acheter maintenant
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-gradient-to-b from-[#FBF7F1] to-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#B98A7A] bg-[#F5EFE6] px-4 py-1.5 rounded-full mb-6">
              <Sparkles size={14} /> Guide digital premium
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
              Ose Te Lancer
            </h1>
            <p className="text-lg sm:text-xl text-[#555555] leading-relaxed mb-10 max-w-lg">
              Le guide qui t'aide à dépasser tes peurs, trouver ta clarté et
              enfin lancer ton business en ligne — avec méthode et confiance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E8A89A] text-white px-8 py-4 font-medium hover:brightness-95 hover:scale-[1.02] transition-all duration-300 shadow-md"
              >
                Acheter maintenant <ArrowRight size={18} />
              </a>
              <a
                href="#contenu"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9CFC0] px-8 py-4 font-medium text-[#333333] hover:bg-[#F5EFE6] transition-all duration-300"
              >
                Découvrir le contenu
              </a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative flex justify-center">
              <div className="absolute -inset-8 bg-gradient-to-tr from-[#E8A89A]/20 via-[#9FC7B5]/20 to-transparent rounded-[3rem] blur-2xl" />
              <img
                src="/book-cover-v2_1783299005016.png"
                alt="Couverture eBook Ose Te Lancer par Abiba"
                className="relative w-64 sm:w-80 rounded-2xl shadow-2xl shadow-[#E8A89A]/20"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* POURQUOI CE GUIDE */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
              Pourquoi ce guide ?
            </h2>
            <p className="text-lg text-[#555555] mb-10">
              Tu veux créer ton business en ligne mais…
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-10">
            {[
              "Tu as peur de commencer",
              "Tu ne sais pas quoi vendre",
              "Tu manques de confiance",
              "Tu repousses toujours au lendemain",
            ].map((t, i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="flex items-center gap-3 bg-[#F7F7F7] rounded-2xl px-5 py-4">
                  <CheckCircle2 className="text-[#9FC7B5] shrink-0" size={22} />
                  <span className="font-medium">{t}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="text-lg text-[#555555] leading-relaxed">
              <strong className="text-[#333333]">Ose Te Lancer</strong> a été
              créé pour répondre à ces blocages — étape par étape, avec
              douceur et méthode.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CE QUE TU DECOUVRIRAS */}
      <section id="contenu" className="bg-[#F5EFE6] py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-14">
              Ce que tu découvriras
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Compass, title: "Trouver ta direction", text: "Clarifie ton idée et ta cible avec des exercices simples." },
              { icon: BrainCircuit, title: "Dépasser tes peurs", text: "Des méthodes concrètes pour calmer le syndrome de l'imposteur." },
              { icon: Rocket, title: "Passer à l'action", text: "Un plan pas-à-pas pour lancer sans te sentir dépassée." },
              { icon: ListChecks, title: "Structurer ton offre", text: "Construire une offre claire qui donne envie d'acheter." },
              { icon: Wand2, title: "Créer ta méthode", text: "Une routine simple pour avancer chaque jour, sans t'épuiser." },
              { icon: Target, title: "Rester motivée", text: "Des outils pour tenir sur la durée et ne rien lâcher." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 100}>
                <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5EFE6] flex items-center justify-center mb-5">
                    <c.icon className="text-[#E8A89A]" size={22} />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{c.title}</h3>
                  <p className="text-[#555555] leading-relaxed text-sm">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* A PROPOS */}
      <section className="bg-[#F7F7F7] py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="rounded-3xl overflow-hidden shadow-lg max-w-sm mx-auto md:mx-0">
              <img src="/author/author-1.jpg" alt="Abiba" className="w-full h-[420px] object-cover object-top" />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
              À propos de Abiba
            </h2>
            <p className="text-[#555555] leading-relaxed mb-4">
              Entrepreneure passionnée, Abiba accompagne depuis plusieurs
              années des femmes et hommes qui souhaitent se lancer dans
              l'entrepreneuriat en ligne. Son parcours, marqué par les doutes
              et les recommencements, l'a poussée à créer une méthode simple
              et humaine pour aider chacun à dépasser ses peurs.
            </p>
            <p className="text-[#555555] leading-relaxed">
              Sa mission : donner à chacun les clés pour oser, avancer et
              construire un projet qui lui ressemble — sans pression, avec
              méthode et bienveillance.
            </p>
          </Reveal>
        </div>
      </section>

      {/* POURQUOI ACHETER */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-14">
              Pourquoi acheter ce guide ?
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "Plus de confiance" },
              { icon: Zap, title: "Passage à l'action" },
              { icon: Compass, title: "Clarté" },
              { icon: Heart, title: "Motivation" },
              { icon: ListChecks, title: "Méthode simple" },
              { icon: Smile, title: "Conseils pratiques" },
            ].map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 100}>
                <div className="flex items-center gap-4 bg-[#F5EFE6] rounded-2xl px-6 py-5">
                  <c.icon className="text-[#9FC7B5] shrink-0" size={24} />
                  <span className="font-display font-medium">{c.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEMOIGNAGES */}
      <section className="bg-[#F5EFE6] py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-14">
              Elles ont osé se lancer
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: "Aïcha D.", text: "Ce guide m'a redonné confiance. J'ai enfin lancé ma boutique en ligne après des mois d'hésitation." },
              { name: "Fatou B.", text: "Simple, clair et rassurant. Exactement ce dont j'avais besoin pour passer à l'action." },
              { name: "Mariam K.", text: "Une méthode humaine qui m'a aidée à structurer mon idée et à oser enfin me lancer." },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <div className="bg-white rounded-3xl p-8 shadow-sm h-full">
                  <Quote className="text-[#E8A89A] mb-4" size={26} />
                  <p className="text-[#555555] leading-relaxed mb-5 text-sm">{t.text}</p>
                  <p className="font-display font-semibold text-sm">{t.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRIX */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-2xl mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="bg-gradient-to-br from-[#F5EFE6] to-white rounded-[2.5rem] shadow-lg p-10 sm:p-14 text-center border border-[#F0E8DA]">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B98A7A] mb-4">
                Offre unique
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
                Ose Te Lancer — eBook
              </h2>
              <p className="font-display text-5xl font-bold mb-6">
                5 000 <span className="text-2xl font-medium">FCFA</span>
              </p>
              <p className="text-[#555555] mb-8">
                Accès immédiat au guide complet, à vie, sur tous tes appareils.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9FC7B5] text-white px-10 py-4 font-medium hover:brightness-95 hover:scale-[1.02] transition-all duration-300 shadow-md w-full sm:w-auto"
              >
                Je télécharge mon eBook <ArrowRight size={18} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RESERVER ACCOMPAGNEMENT */}
      <section className="bg-[#F7F7F7] py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <CalendarDays className="mx-auto text-[#E8A89A] mb-6" size={36} />
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-5">
              Besoin d'un accompagnement personnalisé ?
            </h2>
            <p className="text-[#555555] leading-relaxed mb-8 max-w-xl mx-auto">
              Réserve un rendez-vous individuel avec Abiba pour bénéficier de
              conseils adaptés à ton projet entrepreneurial. Un échange
              bienveillant pour t'aider à avancer avec clarté.
            </p>
            <a
              href={CONTACT_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#333333] px-8 py-4 font-medium hover:bg-[#333333] hover:text-white transition-all duration-300"
            >
              <MessageCircle size={18} /> Réserver un rendez-vous
            </a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-6 sm:px-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-12">
              Questions fréquentes
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <FaqItem
                question="Sous quel format est livré l'eBook ?"
                answer="Le guide est livré en format PDF, lisible sur smartphone, tablette et ordinateur."
              />
              <FaqItem
                question="Ai-je besoin d'expérience en entrepreneuriat ?"
                answer="Non, ce guide est pensé pour les débutantes comme pour celles qui veulent structurer un projet déjà en cours."
              />
              <FaqItem
                question="Combien de temps pour recevoir l'eBook ?"
                answer="Après ta commande via WhatsApp, tu reçois ton eBook sous 24h par email ou WhatsApp."
              />
              <FaqItem
                question="Puis-je réserver un accompagnement sans acheter l'eBook ?"
                answer="Oui, tu peux réserver un rendez-vous personnalisé indépendamment de l'achat du guide."
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-[#F5EFE6] py-24 sm:py-32">
        <div className="max-w-2xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mb-6 leading-tight">
              Il est temps d'oser te lancer.
            </h2>
            <p className="text-lg text-[#555555] mb-10">
              Ton projet t'attend. Fais le premier pas dès aujourd'hui.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E8A89A] text-white px-10 py-4 font-medium hover:brightness-95 hover:scale-[1.02] transition-all duration-300 shadow-md"
            >
              Acheter maintenant <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#F5EFE6] py-8 border-t border-[#EDE3D3]">
        <p className="text-center text-sm text-[#666666]">
          Développé par HouseTech — Tous droits réservés © 2026
        </p>
      </footer>
    </div>
  );
}
