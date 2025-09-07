import Footer from "../components/Footer"; 
import Header from "../components/Header"; 
import Main from "../components/Main";
import TestimonialsPage from "../components/Testimonial";
import SuggestionBox from "../components/SuggestionBox"; 
import ShopByCollection from "../components/Product";
import FAQSection from "../components/Faq";
import Category from "../components/Category";
import ProfessionalSections from "../components/Professional";
export default function Home() {
  return (
   <>
    <Header/>
    <Main/>
      <ShopByCollection />
    <Category/>
    <ProfessionalSections/>
    <SuggestionBox/>
    <TestimonialsPage/>
     <FAQSection/>
   <Footer/>
   </>
  );
}


