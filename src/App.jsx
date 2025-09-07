import './App.css'
import BranchesContact from './Components/BranchesContact'
import HalfSplitSlider from './Components/HalfSplitSlider'
import MarqueeRibbon from './Components/MarqueeRibbon'
import Product from './Components/Product'
import ProductLand from './Components/ProductLand'
import Testimonials from './Components/Testimonials'
import TrustedBy from './Components/TrustedBy'
import WhyUs from './Components/WhyUs'
import Footer from './Footer/Footer'
import Navber from './Navber/Navber'

function App() {


  return (
    <>

<nav>
<Navber></Navber>
</nav>


     <section className='mb-15'>
      <HalfSplitSlider></HalfSplitSlider>
     </section>
 
 <section className='mb-5'>
  <Product></Product>
 </section>
 <section>
<ProductLand></ProductLand>
 </section>

<section>
  <TrustedBy></TrustedBy>
</section>
<section className='mb-10'>
  <WhyUs></WhyUs>
</section>

<section>
  <MarqueeRibbon></MarqueeRibbon>
</section>

<section>
  <Testimonials></Testimonials>
</section>

<section>
  <BranchesContact></BranchesContact>
</section>

<footer>
  <Footer></Footer>
</footer>

    </>
  )
}

export default App
