import Hero from "./partials/home/hero";
import References from "./partials/home/references";
import Audiences from "./partials/home/audiences";
import Services from "./partials/home/services";
import Why from "./partials/home/why";
import Process from "./partials/home/process";
import Realisations from "./partials/home/realisations";
import About from "./partials/home/about";
import Faq from "./partials/home/faq";
import Quote from "./partials/home/quote";

/* L'ordre suit le raisonnement du client : ce que je fais, pour qui, pourquoi moi,
   comment, la preuve, qui je suis, ses dernières questions, puis le devis. */
export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Hero />
      <References />
      <Audiences />
      <Services />
      <Why />
      <Process />
      <Realisations />
      <About />
      <Faq />
      <Quote />
    </main>
  );
}
