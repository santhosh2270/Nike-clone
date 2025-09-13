import React from 'react'
import Nav from './components/Nav';
import{Hero, PopularProducts, SuperQuality, Services, SpecialOffers, CustomerReview, Subscribe, Footer} from './Section';


const Home = () => {
  return (
     <main className=' relative bg-gray-50'>
     
        <Nav/>
        <section className='x1:padding-1 wide:padding-r padding-b animate-on-scroll'>
          <Hero/>
        </section>
        <section className='padding animate-on-scroll'>
          <PopularProducts/>
        </section>
        <section className='padding animate-on-scroll'>
          <SuperQuality/>
        </section>
        <section className='padding-x py-10 animate-on-scroll'>
          <Services/>
        </section>
        <section className='padding animate-on-scroll'>
          <SpecialOffers/>
        </section>
         <section className='bg-pale-blue padding animate-on-scroll'>
          <CustomerReview/>
        </section>
         <section className='padding-x sm:py-32 py-16 w-full animate-on-scroll'>
          <Subscribe/>
        </section>
         <section className='bg-black padding-x padding-t pb-8 animate-on-scroll'>
          <Footer/>
        </section>
      </main>
  )
}

export default Home