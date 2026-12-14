import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import FooterRingHorizon from "@/components/sections/footer/FooterRingHorizon";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="Fitko Eden"
          navItems={[
            {
              name: "O nás",
              href: "#about"
            },
            {
              name: "Aktivity",
              href: "#highlights"
            },
            {
              name: "Galerie",
              href: "#galerie"
            },
            {
              name: "Wellness",
              href: "#faq"
            },
            {
              name: "Ceník",
              href: "#pricing"
            }
          ]}
          primaryButton={{
            text: "Rezervovat lekci",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Kontakt",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRingHorizon
          brand="Fitko Eden"
          titleMuted="Prostor pro pohyb,"
          title="zdraví a odpočinek"
          note="Přijďte se za námi podívat do Fitka Eden. Těšíme se na vás v přátelském a inspirativním prostředí!"
          primaryButton={{
            text: "Rezervovat lekci",
            href: "#contact"
          }}
          columns={[
            {
              title: "Aktivity",
              links: [
                {
                  text: "Skupinové lekce",
                  href: "#highlights"
                },
                {
                  text: "Pilates a jóga",
                  href: "#highlights"
                },
                {
                  text: "Wellness zóna",
                  href: "#faq"
                }
              ]
            },
            {
              title: "O studiu",
              links: [
                {
                  text: "O nás",
                  href: "#about"
                },
                {
                  text: "Fotogalerie",
                  href: "#galerie"
                },
                {
                  text: "Hodnocení klientů",
                  href: "#testimonial"
                },
                {
                  text: "Ceník",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Informace",
              links: [
                {
                  text: "Časté dotazy",
                  href: "#faq"
                },
                {
                  text: "Rezervace lekcí",
                  href: "#contact"
                },
                {
                  text: "Kontakt",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Fitko Eden. Všechna práva vyhrazena."
          legal={[
            {
              text: "Ochrana osobních údajů",
              href: "#"
            },
            {
              text: "Obchodní podmínky",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
