
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SuccessStories from "./components/SuccessStories";
import Footer from "./components/Footer";
import Services from "./components/Services";
import Message from "./components/Message";
import FAQ from "./components/FAQ";
import CustomerJourney from "./components/CustomerJourney";
import Testimonials from "./components/Testimonials";
import Execute from "./components/Execute";
import Industries from "./components/Industries";

function App() {
  return (
    <main className="">
      <Navbar />
      <Hero />
      <SuccessStories />
      <Services />
      <Execute />
      <Message />
      <Testimonials />
      <Industries />
      <CustomerJourney />
      <FAQ />
      <Footer />
      
    </main>
  );
}

export default App;
