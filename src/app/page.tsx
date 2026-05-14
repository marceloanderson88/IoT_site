import Header from "./components/Header";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import LearningCards from "./components/LearningCards";
import Curriculum from "./components/Curriculum";
import CourseFormat from "./components/CourseFormat";
import ForWhom from "./components/ForWhom";
import Materials from "./components/Materials";
import Differentiators from "./components/Differentiators";
import Instructor from "./components/Instructor";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Guarantee from "./components/Guarantee";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <LearningCards />
      <Curriculum />
      <CourseFormat />
      <ForWhom />
      <Materials />
      <Differentiators />
      <Instructor />
      <Testimonials />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Footer />
    </main>
  );
}
