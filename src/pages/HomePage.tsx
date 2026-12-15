import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import AboutRingStatement from "@/components/sections/about/AboutRingStatement";
import ProductCardTiers from "@/components/sections/product/ProductCardTiers";
import GalleryGlassCarousel from "@/components/sections/gallery/GalleryGlassCarousel";
import FaqRippleAccordion from "@/components/sections/faq/FaqRippleAccordion";
import PricingRingPlans from "@/components/sections/pricing/PricingRingPlans";
import TiltedQuoteDrift from "@/components/showcase/TiltedQuoteDrift";
import ContactRingForm from "@/components/sections/contact/ContactRingForm";
import LoaderRingCounter from "@/components/loaders/LoaderRingCounter";

export default function HomePage() {
  return (
    <>
      <LoaderRingCounter
        brand="Fitko Eden"
      />

      <div id="home" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="home">
        <ScreenWellHero
          tag="Fitko Eden"
          title="Najděte svou rovnováhu a energii"
          description="Prostor pro pohyb, zdraví i odpočinek. Objevte Fitko Eden."
          primaryButton={{
            text: "Objevte aktivity",
            href: "#highlights"
          }}
          secondaryButton={{
            text: "Rezervovat lekci",
            href: "#contact"
          }}
          screens={[
            "https://img.b2bpic.net/free-photo/front-view-young-female-white-shirt-black-trousers-doing-yoga_140725-23368.jpg",
            "https://img.b2bpic.net/free-photo/side-view-young-woman-sitting-wooden-bench-relaxing-sauna_23-2147867894.jpg",
            "https://img.b2bpic.net/free-photo/brunette-meditating-home_23-2147802465.jpg",
            "https://img.b2bpic.net/free-photo/women-practicing-yoga-studio_23-2151986694.jpg",
            "https://img.b2bpic.net/free-photo/full-shot-smiley-woman-doing-splits_23-2148877090.jpg",
            "https://img.b2bpic.net/free-photo/group-women-posing-after-fitness-class_23-2148387815.jpg",
            "https://img.b2bpic.net/free-photo/pregnant-woman-doing-exercises-with-special-equipment-fit-blonde-woman-working-out-gym-woman-wearing-grey-sportive-leggins-top_1157-51520.jpg",
            "https://img.b2bpic.net/free-photo/modern-wooden-sauna-with-panoramic-windows-design-harmony_169016-70065.jpg",
            "https://img.b2bpic.net/free-photo/girl-gym-doing-yoga_1303-5828.jpg"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutRingStatement" data-webild-section-id="AboutRingStatement-1" data-section="about">
        <AboutRingStatement
          tag="O nás"
          title="Fitko Eden je místo, kde na Vás záleží. Spojujeme vášeň pro pohyb s prostředím, které vybízí k relaxaci."
          items={[
            {
              title: "20+ lekcí týdně",
              description: "Pestrá nabídka cvičení od pilates a jógy až po dynamický jumping.",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-smiley-woman-doing-splits_23-2148877090.jpg",
              imageAlt: "Full shot smiley woman doing the splits"
            },
            {
              title: "10+ instruktorů",
              description: "Zkušený tým certifikovaných lektorů pro bezpečný a efektivní trénink.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-sports-people-training-morning-gym_1157-32132.jpg",
              imageAlt: "Young sports people training in a morning gym"
            },
            {
              title: "500+ klientů",
              description: "Komunita lidí, kteří společně objevují radost z pohybu a odpočinku.",
              imageSrc: "https://img.b2bpic.net/free-photo/women-practicing-yoga-studio_23-2151986694.jpg",
              imageAlt: "Women practicing yoga in a studio"
            }
          ]}
        />
      </div>

      <div id="highlights" data-webild-section="ProductCardTiers" data-webild-section-id="ProductCardTiers-1" data-section="highlights">
        <ProductCardTiers
          tag="Nabídka"
          title="Naše aktivity"
          titleDim="pro vaše zdraví"
          items={[
            {
              label: "Střed těla",
              title: "Pilates",
              description: "Zpevnění hlubokého stabilizačního systému a zad.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-white-shirt-black-trousers-doing-yoga_140725-23368.jpg",
              imageAlt: "A front view young female in white shirt and black trousers doing yoga"
            },
            {
              label: "Harmonie",
              title: "Jóga",
              description: "Protažení, dechová cvičení a celkové zklidnění mysli.",
              imageSrc: "https://img.b2bpic.net/free-photo/brunette-meditating-home_23-2147802465.jpg",
              imageAlt: "Brunette meditating at home"
            },
            {
              label: "Kardio",
              title: "Jumping",
              description: "Intenzivní a zábavné cvičení na trampolínkách.",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-blur-gym_74190-3643.jpg",
              imageAlt: "blurred view of gym equipment"
            },
            {
              label: "Pro nejmenší",
              title: "Dětské lekce",
              description: "Zábavný pohyb pro rozvoj koordinace a zdravé držení.",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-woman-kid-working-out-floor_23-2148973622.jpg",
              imageAlt: "Full shot woman and kid working out on floor"
            },
            {
              label: "Regenerace",
              title: "Wellness zóna",
              description: "Finská sauna, odpočívárna a prostor pro regeneraci.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-young-woman-sitting-wooden-bench-relaxing-sauna_23-2147867894.jpg",
              imageAlt: "Side view of young woman sitting on wooden bench relaxing in sauna"
            },
            {
              label: "Komunita",
              title: "Skupinové lekce",
              description: "Skvělá atmosféra, společná energie a zkušení letoři.",
              imageSrc: "https://img.b2bpic.net/free-photo/group-women-posing-after-fitness-class_23-2148387815.jpg",
              imageAlt: "Group of women posing after fitness class"
            },
            {
              label: "Darujte radost",
              title: "Dárkové poukazy",
              description: "Věnujte svým blízkým zážitek plný pohybu a relaxace.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-christmas-home-concept-with-copy-space_23-2148730760.jpg",
              imageAlt: "Beautiful christmas at home concept with copy space"
            }
          ]}
        />
      </div>

      <div id="galerie" data-webild-section="GalleryGlassCarousel" data-webild-section-id="GalleryGlassCarousel-1" data-section="galerie">
        <GalleryGlassCarousel />
      </div>

      <div id="faq" data-webild-section="FaqRippleAccordion" data-webild-section-id="FaqRippleAccordion-1" data-section="faq">
        <FaqRippleAccordion
          tag="Relaxace"
          title="Wellness"
          titleDim="zóna a odpočinek"
          description="Zasloužený odpočinek po tréninku. Vše o sauně, relaxaci a individuálních rezervacích."
          primaryButton={{
            text: "Kontaktujte nás",
            href: "#contact"
          }}
          items={[
            {
              title: "Co nabízíme ve wellness zóně?",
              description: "V naší wellness zóně najdete finskou saunu, odpočinkovou místnost s lehátky a masážní koutky pro vaši kompletní regeneraci po tréninku."
            },
            {
              title: "Je nutná rezervace předem?",
              description: "Doporučujeme rezervaci v našem rezervačním systému nebo na recepci, abyste měli jistotu volné kapacity."
            },
            {
              title: "Jaká je otevírací doba wellness?",
              description: "Wellness zóna je otevřena dle rozvrhu lekcí a na základě individuální domluvy na recepci Fitka Eden."
            },
            {
              title: "Jsou k dispozici prostěradla a ručníky?",
              description: "Ano, prostěradlo do sauny vám rádi zapůjčíme přímo na recepci při vstupu do wellness."
            },
            {
              title: "Lze si pronajmout wellness privátně?",
              description: "Ano, nabízíme i soukromý pronájem celé wellness zóny pro uzavřenou skupinu po předchozí domluvě."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingRingPlans" data-webild-section-id="PricingRingPlans-1" data-section="pricing">
        <PricingRingPlans
          tag="Ceník"
          title="Ceny aktivit"
          titleDim="pro vaše zdraví"
          description="Vyberte si ideální tarif pro vaše cvičení a relaxaci ve Fitku Eden."
          items={[
            {
              title: "Jednorázový",
              price: "150 CZK",
              period: "/ lekce",
              description: "Ideální pro občasné návštěvy a vyzkoušení našich lekcí.",
              features: [
                "Jedna skupinová lekce",
                "Vstup do wellness zóny"
              ],
              button: {
                text: "Rezervovat lekci",
                href: "#contact"
              }
            },
            {
              title: "Permanentka",
              price: "1 200 CZK",
              period: "/ 10 vstupů",
              description: "Zvýhodněný balíček pro pravidelný pohyb a relaxaci.",
              features: [
                "10 skupinových lekcí",
                "Vstup do wellness zóny",
                "Prioritní rezervace termínů"
              ],
              button: {
                text: "Rezervovat lekci",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TiltedQuoteDrift" data-webild-section-id="TiltedQuoteDrift-1" data-section="testimonial">
        <TiltedQuoteDrift
          tag="Zkušenosti"
          title="Co o nás říkají"
          titleAccent="naši spokojení návštěvníci"
          items={[
            {
              quote: "Fitko Eden je moje druhá rodina. Vždy odcházím nabitá energií a s úsměvem na tváři po každé lekci pilates.",
              name: "Barbora Nováková",
              role: "Členka fitka",
              imageSrc: "https://img.b2bpic.net/free-photo/female-athlete-sportsbra-grey-leggings-sit-near-battle-ropes_197531-22640.jpg"
            },
            {
              quote: "Jumping ve Fitku Eden mě úplně pohltil. Skvělá atmosféra, výborné instruktorky a čisté prostředí wellness.",
              name: "Veronika Procházková",
              role: "Návštěvnice lekcí",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-fit-brunette-woman-fitness-instructor-doing-exercises-home-stretches-her-legs-warmsup_1258-182392.jpg"
            },
            {
              quote: "Chodím sem pravidelně na jógu i do wellness zóny. Je to dokonalé místo pro regeneraci těla i mysli po práci.",
              name: "Lukáš Marek",
              role: "Pravidelný klient",
              imageSrc: "https://img.b2bpic.net/free-photo/young-fitness-man-with-headband-holding-skipping-looking-confident-standing-white-background_141793-54457.jpg"
            },
            {
              quote: "Cvičení pro děti je naprosto úžasné. Moje dcera si lekce zamilovala a já si v mezičase užívám skvělou kávu.",
              name: "Lucie Dvořáková",
              role: "Maminka",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-smiling-happy-attractive-woman-positive-confident-elegant-casual-style-green-sweater-model-posing-white-studio-background-isolated-looking-camera_285396-2694.jpg"
            },
            {
              quote: "Skupinové lekce mají skvělé tempo a osobní přístup trenérů je na jedničku. Určitě doporučuji každému.",
              name: "Filip Kučera",
              role: "Člen fitka",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-exercise-bike-home_23-2150280651.jpg"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactRingForm" data-webild-section-id="ContactRingForm-1" data-section="contact">
        <ContactRingForm
          title="Napište nám"
          titleDim="rádi vám poradíme s výběrem"
          fields={[
            {
              name: "name",
              label: "Jméno a příjmení",
              type: "text",
              placeholder: "Vaše jméno"
            },
            {
              name: "email",
              label: "E-mail",
              type: "email",
              placeholder: "vas@email.cz"
            },
            {
              name: "message",
              label: "Zpráva",
              type: "textarea",
              placeholder: "Jak vám můžeme pomoci?"
            }
          ]}
          buttonText="Odeslat zprávu"
          imageSrc="https://img.b2bpic.net/free-photo/beautiful-smiling-fitness-girl-make-sport-exercises_176420-6052.jpg"
          imageAlt="Beautiful smiling fitness girl make sport exercises"
          successText="Zpráva byla odeslána, brzy se ozveme."
          sendingText="Odesílání..."
          errorText="Odeslání se nepodařilo, zkuste to znovu."
        />
      </div>
    </>
  );
}
