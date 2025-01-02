import { WhoopGoTemplate } from '../types'

export const websiteTemplate: WhoopGoTemplate = {
  id: 'whoopgo-website',
  label: 'whoopGo ',
  category: 'WhoopGo',
  metadata: {
    name: 'WhoopGo Complete Website',
    description: 'A full-featured website template with all necessary sections',
    version: '1.0.0'
  },
  content: `
  <div class="whoopgo-website min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div class="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto text-center">
        <!-- Logo Container -->
        <div class="mb-6 sm:mb-8 md:mb-10">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/footer-whoop-logo.svg" 
                 alt="WhoopGo Logo" 
                 class="h-12 sm:h-16 md:h-20 lg:h-24 mx-auto w-auto"
                 style="max-width: 90vw;">
        </div>

        <!-- Content -->
        <div class="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-6 sm:p-8 md:p-10 lg:p-12">
            <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Under Construction
            </h1>
            <p class="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8">
                We're working hard to bring you something amazing. Please check back soon!
            </p>

            <!-- Contact Information -->
            <div class="text-gray-600">
                <p class="text-sm sm:text-base mb-3 sm:mb-4">
                    Have questions? Contact us at:
                </p>
                <a href="mailto:customersupport@whoopconnect.com" 
                   class="text-xs sm:text-sm md:text-base text-blue-600 hover:text-blue-700 transition-colors duration-200 whitespace-nowrap">
                    customersupport@whoopconnect.com
                </a>
            </div>
        </div>

        <!-- Footer -->
        <p class="mt-6 sm:mt-8 text-xs sm:text-sm text-gray-500">
            &copy; 2024 WhoopGo. All rights reserved.
        </p>
    </div>
  </div>
  `,
  attributes: { class: 'fa fa-file-o' }
}
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo ',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//   <!-- navbar -->

//    <div class="relative">
//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white h-14 md:h-20" style="font-family: montserrat;">
//           <div  class="container mx-auto px-4 md:px-8 lg:px-16 h-full">
//             <!-- Three-column grid layout -->
//             <div  class="grid grid-cols-12 items-center h-full">
//               <!-- Logo - positioned absolutely to maintain overlap -->
//               <div class="absolute left-0 md:left-16 top-0 w-52 sm:w-full max-w-96" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" class="template-image" style="font-family: montserrat;" style="font-family: montserrat; width: auto; height: auto;" />
//               </div>

//               <!-- Middle Navigation - centered in grid -->
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>

//               <!-- Right Side Elements - aligned to end -->
//               <div class="col-span-2 col-start-11 items-center justify-end gap-4 flex">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat hidden items-center justify-center lg:flex" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>

//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="hidden md:flex w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm hidden md:flex">

//                   </select>
//                   <div
//                     data-gjs-type="toggle-menu"
//                     role="button"
//                     class="p-2 cursor-pointer block lg:hidden"
//                     aria-label="Toggle Menu" >
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="24"
//                         height="24"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         stroke-width="2"
//                         stroke-linecap="round"
//                         stroke-linejoin="round"
//                         class="w-6 h-6"
//                       >
//                       <line x1="4" x2="20" y1="12" y2="12"/>
//                       <line x1="4" x2="20" y1="6" y2="6"/>
//                       <line x1="4" x2="20" y1="18" y2="18"/>
//                     </svg>
//                   </div>
//                 </div>

//                <div class="hidden lg:flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>

//         <!-- Banner -->
//         <div class="w-full py-2 h-3 md:h-12" style="font-family: montserrat; background-color: #E5C1AA;"></div>
//         <!-- Mobile Menu (Initially Hidden) -->
//         <div class="hidden lg:hidden w-full bg-white border-t" id="mobile-menu">
//           <div class="container mx-auto px-4 py-4">
//             <nav class="flex flex-col space-y-4">
//               <a href="#features" class="text-sm text-orange-600">Destinations</a>
//               <a href="#pricing" class="text-sm text-orange-600">How to Use</a>
//               <a href="#careers" class="text-sm text-orange-600">FAQ</a>
//               <a href="#help" class="text-sm text-orange-600">About Us</a>
//               <a href="#help" class="text-sm text-orange-600">Contact Us</a>
//             </nav>
//           </div>
//         </div>
//       </div>

//       <!-- Hero Section -->

//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//         <div class="container mx-auto px-3 lg:px-16">
//           <!-- Top Banner -->
//           <div class="px-3 py-6 text-white relative bottom-4 z-50" style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;">
//             <!-- <div class="text-center text-white mx-14" style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);"> -->
//             <p style="font-family: montserrat;" class=" text-base md:text-2xl leading-relaxed pt-16">
//               Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//               It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//               to talk through your apps, text, chat & post anywhere you travel.
//             </p>
//             <!-- Let's Talk Button -->
//             <div class="flex items-center justify-center mt-5">
//               <!-- Mobile Phone Icon -->
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />
//                 <div class="text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//                   <span style="font-family: montserrat;" class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
//                 </div>
//             </div>
//            <!-- </div> -->
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center -mt-4">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//               <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="font-family: montserrat; color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//              <!-- Where can Whoop take you Button -->
//               <div class="flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//                 <!-- Mobile Phone Icon -->
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat; margin-right: -3px;" class="w-12 h-12 template-image" />
//                 <div class="text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//                   <span style="font-family: montserrat;" class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
//                 </div>
//               </div>
//             </div>
//          </div>
//          <div class="w-full flex items-center justify-center py-3">
//              <div class="mx-auto hidden items-center py-3 md:py-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//        </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px; background-position: 65%;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto py-4 md:py-14 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-3xl md:text-5xl text-center mb-0 md:mb-2 mt-6 md:mt-0 font-montserrat">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-4 md:py-14 mt-80" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-3 md:px-16">
//               <p  class="text-4xl md:text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//         <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//             <span style="font-family: montserrat;" class="text-sm sm:text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat; background-color: #3376B7;">
//        <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//           <!-- Left side - Question Mark Image (spans 1 column) -->
//           <div class="max-w-80 min-w-52 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//           </div>

//           <!-- Right side - Text Content (spans 2 columns) -->
//           <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//             <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//             <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//             <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//               Whoop Go makes data easy with our inexpensive online eSims:
//             </p>
//             <ul class="space-y-4">
//               <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//               <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//               <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//             </ul>
//             <div class="flex items-center mt-4">
//               <!-- Mobile Phone Icon -->
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//               <!-- Ready to Take Off? Button -->
//               <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//                 <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden lg:block">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat; margin-top: 80px;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//       <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-4 hidden md:block lg:hidden">

//         <!-- Left Column -->
//         <div class="flex justify-between items-center">
//         <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>
//         <!-- lables Section - Social Icons Grid -->
//         <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>

//         <div class="flex flex-col items-center space-y-6 my-12">
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
//         </div>
//         <div class="flex justify-center items-center gap-2 my-3">
//           <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//       <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//         <div class="flex flex-col items-center space-y-6 my-12">
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
//         </div>

//         <!-- Left Column -->
//         <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//             <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//             <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//           </div>
//           <div class="flex flex-wrap justify-between items-center">
//             <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//             <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//           </div>
//         </div>
//         <!-- lables Section - Social Icons Grid -->
//         <div class="flex flex-wrap items-center justify-center">
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//           </a>

//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//         </div>
//         <div class="flex justify-between my-3">
//           <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////Harris's code://////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo ',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//     <div class="whoopgo-website">

//   <!-- navbar -->

// <div class="relative">
//   <!-- Navbar -->
//   <nav class="bg-white h-14 md:h-20">
//     <div class="container mx-auto px-4 md:px-8 lg:px-16 h-full">
//       <!-- Three-column grid layout -->
//       <div class="grid grid-cols-12 items-center h-full">
//         <!-- Logo - positioned absolutely to maintain overlap -->
//         <div class="absolute left-0 md:left-16 top-0 w-52 sm:w-full max-w-96" style="z-index: 10;">
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" class="template-image" style="width: auto; height: auto;" />
//         </div>

//         <!-- Middle Navigation - centered in grid -->
//        <div class="col-span-8 col-start-3 items-center justify-center flex" style="padding: 4px 8px; gap: 10px;">
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">Destinations</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">How to Use</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">FAQ</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">About Us</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">Contact Us</button>
// </div>

//         <!-- Right Side Elements - aligned to end -->
//         <div class="col-span-2 col-start-11 items-center justify-end gap-4 flex">

//           <button class="text-sm text-white whitespace-nowrap hidden items-center justify-center lg:flex" style="padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>

//           <div class="flex items-center">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="hidden md:flex w-4 h-4 template-image" />
//             <select class="border-none bg-transparent text-sm hidden md:flex">

//             </select>
//             <div
//      data-gjs-type="toggle-menu"
//     role="button"
//     class="p-2 cursor-pointer block lg:hidden"
//       aria-label="Toggle Menu" >
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       stroke-width="2"
//       stroke-linecap="round"
//       stroke-linejoin="round"
//       class="w-6 h-6"
//     >
//       <line x1="4" x2="20" y1="12" y2="12"/>
//       <line x1="4" x2="20" y1="6" y2="6"/>
//       <line x1="4" x2="20" y1="18" y2="18"/>
//     </svg>
//   </div>
//           </div>

//           <div class="hidden lg:flex items-center gap-2">
//   <div class="flex flex-col items-center">
//     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//     <span class="text-[10px]">Compatible</span>

//   </div>

//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image"  />
// </div>

//         </div>
//       </div>

//     </div>
//   </nav>
//   <!-- Mobile Menu (Initially Hidden) -->
//   <div class="hidden lg:hidden w-full bg-white border-t" id="mobile-menu">
//     <div class="container mx-auto px-4 py-4">
//       <nav class="flex flex-col space-y-4">
//         <a href="#features" class="text-sm text-orange-600">Destinations</a>
//         <a href="#pricing" class="text-sm text-orange-600">How to Use</a>
//         <a href="#careers" class="text-sm text-orange-600">FAQ</a>
//         <a href="#help" class="text-sm text-orange-600">About Us</a>
//         <a href="#help" class="text-sm text-orange-600">Contact Us</a>
//    </nav>
//    </div>
//    </div>

//   <!-- Banner -->
//   <div class="w-full py-2 h-12" style="background-color: #E5C1AA;">
//   </div>
// </div>

//   <!-- Hero Section -->

// <!-- Info Section -->
// import { WhoopGoTemplate } from '../types'
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo ',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//   <!-- navbar -->

//    <div class="relative">
//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white h-14 md:h-20" style="font-family: montserrat;">
//           <div  class="container mx-auto px-4 md:px-8 lg:px-16 h-full">
//             <!-- Three-column grid layout -->
//             <div  class="grid grid-cols-12 items-center h-full">
//               <!-- Logo - positioned absolutely to maintain overlap -->
//               <div class="absolute left-0 md:left-16 top-0 w-52 sm:w-full max-w-96" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" class="template-image" style="font-family: montserrat;" style="font-family: montserrat; width: auto; height: auto;" />
//               </div>

//               <!-- Middle Navigation - centered in grid -->
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex font-montserrat" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>

//               <!-- Right Side Elements - aligned to end -->
//               <div class="col-span-2 col-start-11 items-center justify-end gap-4 flex">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat hidden items-center justify-center lg:flex" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>

//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="hidden md:flex w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm hidden md:flex">

//                   </select>
//                   <div
//                     data-gjs-type="toggle-menu"
//                     role="button"
//                     class="p-2 cursor-pointer block lg:hidden"
//                     aria-label="Toggle Menu" >
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="24"
//                         height="24"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         stroke-width="2"
//                         stroke-linecap="round"
//                         stroke-linejoin="round"
//                         class="w-6 h-6"
//                       >
//                       <line x1="4" x2="20" y1="12" y2="12"/>
//                       <line x1="4" x2="20" y1="6" y2="6"/>
//                       <line x1="4" x2="20" y1="18" y2="18"/>
//                     </svg>
//                   </div>
//                 </div>

//                <div class="hidden lg:flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>

//         <!-- Banner -->
//         <div class="w-full py-2 h-3 md:h-12" style="font-family: montserrat; background-color: #E5C1AA;"></div>
//         <!-- Mobile Menu (Initially Hidden) -->
//         <div class="hidden lg:hidden w-full bg-white border-t" id="mobile-menu">
//           <div class="container mx-auto px-4 py-4">
//             <nav class="flex flex-col space-y-4">
//               <a href="#features" class="text-sm text-orange-600">Destinations</a>
//               <a href="#pricing" class="text-sm text-orange-600">How to Use</a>
//               <a href="#careers" class="text-sm text-orange-600">FAQ</a>
//               <a href="#help" class="text-sm text-orange-600">About Us</a>
//               <a href="#help" class="text-sm text-orange-600">Contact Us</a>
//             </nav>
//           </div>
//         </div>
//       </div>

//       <!-- Hero Section -->

//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//         <div class="container mx-auto px-3 lg:px-16">
//           <!-- Top Banner -->
//           <div class="px-3 py-6 text-white relative bottom-4 z-50" style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;">
//             <!-- <div class="text-center text-white mx-14" style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);"> -->
//             <p style="font-family: montserrat;" class=" text-base md:text-2xl leading-relaxed pt-16">
//               Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//               It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//               to talk through your apps, text, chat & post anywhere you travel.
//             </p>
//             <!-- Let's Talk Button -->
//             <div class="flex items-center justify-center mt-5">
//               <!-- Mobile Phone Icon -->
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />
//                 <div class="text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//                   <span style="font-family: montserrat;" class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
//                 </div>
//             </div>
//            <!-- </div> -->
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center -mt-4">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//               <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="font-family: montserrat; color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//              <!-- Where can Whoop take you Button -->
//               <div class="flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//                 <!-- Mobile Phone Icon -->
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat; margin-right: -3px;" class="w-12 h-12 template-image" />
//                 <div class="text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//                   <span style="font-family: montserrat;" class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
//                 </div>
//               </div>
//             </div>
//          </div>
//          <div class="w-full flex items-center justify-center py-3">
//              <div class="mx-auto hidden items-center py-3 md:py-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//        </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px; background-position: 65%;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto py-4 md:py-14 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-3xl md:text-5xl text-center mb-0 md:mb-2 mt-6 md:mt-0 font-montserrat">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-4 md:py-14 mt-80" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-3 md:px-16">
//               <p  class="text-4xl md:text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-base md:text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//         <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//             <span style="font-family: montserrat;" class="text-sm sm:text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat; background-color: #3376B7;">
//        <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//           <!-- Left side - Question Mark Image (spans 1 column) -->
//           <div class="max-w-80 min-w-52 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//           </div>

//           <!-- Right side - Text Content (spans 2 columns) -->
//           <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//             <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//             <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//             <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//               Whoop Go makes data easy with our inexpensive online eSims:
//             </p>
//             <ul class="space-y-4">
//               <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//               <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//               <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//             </ul>
//             <div class="flex items-center mt-4">
//               <!-- Mobile Phone Icon -->
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//               <!-- Ready to Take Off? Button -->
//               <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//                 <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden lg:block">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat; margin-top: 80px;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//       <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-4 hidden md:block lg:hidden">

//         <!-- Left Column -->
//         <div class="flex justify-between items-center">
//         <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>
//         <!-- lables Section - Social Icons Grid -->
//         <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>

//         <div class="flex flex-col items-center space-y-6 my-12">
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
//         </div>
//         <div class="flex justify-center items-center gap-2 my-3">
//           <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//       <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//         <div class="flex flex-col items-center space-y-6 my-12">
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
//         </div>

//         <!-- Left Column -->
//         <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//             <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//             <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//           </div>
//           <div class="flex flex-wrap justify-between items-center">
//             <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//             <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//           </div>
//         </div>
//         <!-- lables Section - Social Icons Grid -->
//         <div class="flex flex-wrap items-center justify-center">
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//           </a>

//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//           <a href="#" class=" p-2 rounded-lg">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//           </a>
//         </div>
//         <div class="flex justify-between my-3">
//           <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//           <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////Harris's code://////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo ',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//     <div class="whoopgo-website">

//   <!-- navbar -->

// <div class="relative">
//   <!-- Navbar -->
//   <nav class="bg-white h-14 md:h-20">
//     <div class="container mx-auto px-4 md:px-8 lg:px-16 h-full">
//       <!-- Three-column grid layout -->
//       <div class="grid grid-cols-12 items-center h-full">
//         <!-- Logo - positioned absolutely to maintain overlap -->
//         <div class="absolute left-0 md:left-16 top-0 w-52 sm:w-full max-w-96" style="z-index: 10;">
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" class="template-image" style="width: auto; height: auto;" />
//         </div>

//         <!-- Middle Navigation - centered in grid -->
//        <div class="col-span-8 col-start-3 items-center justify-center flex" style="padding: 4px 8px; gap: 10px;">
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">Destinations</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">How to Use</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">FAQ</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">About Us</button>
//   <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">Contact Us</button>
// </div>

//         <!-- Right Side Elements - aligned to end -->
//         <div class="col-span-2 col-start-11 items-center justify-end gap-4 flex">

//           <button class="text-sm text-white whitespace-nowrap hidden items-center justify-center lg:flex" style="padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>

//           <div class="flex items-center">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="hidden md:flex w-4 h-4 template-image" />
//             <select class="border-none bg-transparent text-sm hidden md:flex">

//             </select>
//             <div
//      data-gjs-type="toggle-menu"
//     role="button"
//     class="p-2 cursor-pointer block lg:hidden"
//       aria-label="Toggle Menu" >
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       stroke-width="2"
//       stroke-linecap="round"
//       stroke-linejoin="round"
//       class="w-6 h-6"
//     >
//       <line x1="4" x2="20" y1="12" y2="12"/>
//       <line x1="4" x2="20" y1="6" y2="6"/>
//       <line x1="4" x2="20" y1="18" y2="18"/>
//     </svg>
//   </div>
//           </div>

//           <div class="hidden lg:flex items-center gap-2">
//   <div class="flex flex-col items-center">
//     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//     <span class="text-[10px]">Compatible</span>

//   </div>

//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image"  />
// </div>

//         </div>
//       </div>

//     </div>
//   </nav>
//   <!-- Mobile Menu (Initially Hidden) -->
//   <div class="hidden lg:hidden w-full bg-white border-t" id="mobile-menu">
//     <div class="container mx-auto px-4 py-4">
//       <nav class="flex flex-col space-y-4">
//         <a href="#features" class="text-sm text-orange-600">Destinations</a>
//         <a href="#pricing" class="text-sm text-orange-600">How to Use</a>
//         <a href="#careers" class="text-sm text-orange-600">FAQ</a>
//         <a href="#help" class="text-sm text-orange-600">About Us</a>
//         <a href="#help" class="text-sm text-orange-600">Contact Us</a>
//    </nav>
//    </div>
//    </div>

//   <!-- Banner -->
//   <div class="w-full py-2 h-12" style="background-color: #E5C1AA;">
//   </div>
// </div>

//   <!-- Hero Section -->

// <!-- Info Section -->

// <section class="relative" style="background-color: #F1986F;">
//   <div class="container mx-auto px-3 lg:px-16">
//     <!-- Top Banner -->
//     <div
//       class="text-center  px-3 py-6 text-white"
//       style="background-color: rgba(225, 109, 56, 0.80); margin-top: -15px;"
//     >
//       <p class="text-base md:text-2xl leading-relaxed">
//         Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//         It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//         to talk through your apps, text, chat & post anywhere you travel.
//       </p>
//       <!-- Let's Talk Button -->
//      <div class=" flex items-center justify-center mt-5">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class=" text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Lets Talk</span>
// </div>
// </div>
//     </div>

//     <!-- Content Section -->
//     <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
//       <!-- Left Column - Image -->
//       <div class="relative">
//         <img
//           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//           alt="View from plane window"
//           class="w-full h-auto rounded-lg shadow-lg template-image"
//         />
//         <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//           <h2 class="text-4xl font-bold">eSIMple.</h2>
//           <div class="text-xl text-right">
//             <p>Affordable Data.</p>
//             <p>Any Device.</p>
//             <p>Anywhere You Travel.</p>
//           </div>
//         </div>
//       </div>

//       <!-- Right Column - Text Content -->
//       <div>
//         <h2 class="text-3xl lg:text-5xl font-bold mb-4 text-white text-center md:text-left">Never heard of an eSIM?</h2>
//         <h3 class="text-lg lg:text-3xl mb-6 text-white text-center md:text-left" style="color:#3276B6;">You and everyone else.</h3>
//         <p class="text-base lg:text-xl text-white leading-relaxed mb-8 text-center md:text-left">
//           eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//           you connected, but they are 100% digital for online access anytime and anywhere. Simple
//           & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//           190+ countries to keep you connected around the globe.
//         </p>

//         <!-- Where can Whoop take you Button -->

//         <div class=" flex items-center mb-3 md:mb-0 md:hidden lg:flex">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//     </div>
//       </div>
//      <div class="w-full flex items-center justify-center my-3">
//              <div class="mx-auto hidden items-center mb-3 md:mb-0 md:flex lg:hidden">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Where can Whoop take you</span>
// </div>
// </div>
//      </div>
//   </div>
// </section>

//     <!-- world wide esim by -->

//     <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//   <!-- Top Text and Logo -->
//   <div class="container mx-auto py-4 md:py-14 pt-16">
//     <div class="text-white">
//      <h1 class="text-3xl md:text-5xl text-center font-montserrat mb-0 md:mb-2 mt-6 md:mt-0 ">
//   The Worldwide <span class="text-orange-500">e</span>SIM<br />
//   by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 50%; height: auto;" />
// </h1>
//     </div>
//   </div>

//   <!-- Orange Banner with Text -->
//   <div class="absolute inset-0 flex items-center">
//     <div class="w-full  py-4 md:py-14 mt-32 md:mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
//       <div class="container mx-auto px-3 md:px-16">
//         <p class="text-4xl md:text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
//           Talk, Text, Chat, Post – Whoop Go makes it all possible!
//         </p>
//        <ul class="space-y-3">
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//   <li class="text-white text-base md:text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
// </ul>
//       </div>
//     </div>
//   </div>

//   <!-- Bottom Right Get Connected Button -->
//  <!-- Bottom Right Get Connected Button -->
// <div class="absolute bottom-4 right-16 flex items-center">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Get Connected Button -->
//   <div class="text-white px-6 py-2 flex items-center " style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #3376B7; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Get Connected</span>
// </div>
// </div>
// </section>

//     <!-- How it Works Section -->
//     <section class="flex-shrink-0" style="background-color: #3376B7">
//   <div class="container flex flex-wrap justify-center items-center gap-5 mx-auto px-3 lg:px-16 pb-6">
//       <!-- Left side - Question Mark Image (spans 1 column) -->
//       <div class="max-w-80 min-w-52 mt-12">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
//       </div>

//       <!-- Right side - Text Content (spans 2 columns) -->
//       <div class=" flex-grow mt-16 w-2/4" style="width: 50%;">
//         <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
//         <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
//         <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
//           Whoop Go makes data easy with our inexpensive online eSims:
//         </p>
//         <ul class="space-y-4">
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
//           <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
//         </ul>
//         <div class="flex items-center mt-4">
//   <!-- Mobile Phone Icon -->
//   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" style=" margin-right: -3px;" />

//   <!-- Ready to Take Off? Button -->
//   <div class=" text-white px-6 py-2 flex items-center" style="border-radius: 0 999px 999px 0; border: 1px solid #FFF; background: #E16D38; border-left-color: transparent;">
//     <span class="text-sm sm:text-lg font-montserrat">Ready to Take Off?</span>
// </div>
// </div>
//       </div>
//   </div>
// </section>

//     <!-- Footer Section -->

//     <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden md:block">
//         <div class="flex justify-between items-start">
//           <!-- Left Column -->
//           <div class="flex flex-col space-y-4 ">
//         <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>

//           <!-- Middle Section -->
//           <div class="flex flex-col items-center space-y-6 mt-18">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

//             <div class="flex space-x-4">
//          <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
//         </div>

//           </div>

//           <!-- Right Section - Social Icons Grid -->
//           <div class="grid grid-cols-4 gap-4">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>

//        <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
//        <div class="flex flex-col items-center space-y-6 my-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

//           </div>

//           <!-- Left Column -->
//           <div class="my-3">
//           <div class="flex flex-wrap justify-between items-center">
//         <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
//        <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
//        </div>
//        <div class="flex flex-wrap justify-between items-center">
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
//        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
//        </div>
//        </div>
//         <!-- lables Section - Social Icons Grid -->
//           <div class="flex flex-wrap items-center justify-center">
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//              <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
//             </a>

//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//             <a href="#" class=" p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
//             </a>
//           </div>
//          <div class="flex justify-between my-3">
//          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
//         <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
//         </div>
//       </footer>

//     </div>
//   `,
//   // attributes: {
//   //   class: 'whoopgo-template',
//   //   'data-gjs-type': 'whoopgo-website',
//   //   'data-template-version': '1.0.0'
//   // }
//   attributes: { class: 'fa fa-file-o' }
// }

//////////////////////////////////////////////////////AJ's CODE////////////////////////////////////////////////////////////////////////
// import { WhoopGoTemplate } from '../types'

// export const websiteTemplate: WhoopGoTemplate = {
//   id: 'whoopgo-website',
//   label: 'whoopGo',
//   category: 'WhoopGo',
//   metadata: {
//     name: 'WhoopGo Complete Website',
//     description: 'A full-featured website template with all necessary sections',
//     version: '1.0.0'
//   },
//   content: `
//    <div class="whoopgo-website">

//       <!-- Navbar -->
//      <div class="relative font-montserrat">
//         <nav  class="bg-white" style="font-family: montserrat;height: 80px;">
//           <div  class="container mx-auto px-16 h-full">
//             <div  class="grid grid-cols-12 items-center h-full">
//               <div  class="absolute left-16 top-0" style="font-family: montserrat;z-index: 10;">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" style="font-family: montserrat;" class="template-image" style="font-family: montserrat;width: auto; height: auto;" />
//               </div>
//               <div class="col-span-8 col-start-3 flex items-center justify-center" style="font-family: montserrat;padding: 4px 8px; gap: 10px;">
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat  justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Destinations</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">How to Use</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">FAQ</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">About Us</button>
//                 <button class="px-4 py-2 text-sm text-white flex items-center font-montserrat justify-center" style="font-family: montserrat; border-radius: 999px; background: #E16D38;">Contact Us</button>
//               </div>
//               <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
//                 <button style="font-family: montserrat;" class="text-sm text-white whitespace-nowrap font-montserrat flex items-center justify-center" style="font-family: montserrat; padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
//                 <div class="flex items-center">
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
//                   <select class="border-none bg-transparent text-sm"></select>
//                 </div>
//                <div class="flex items-center gap-2">
//                  <div class="flex flex-col items-center">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
//                     <span style="font-family: montserrat;" class="text-[10px] font-montserrat">Compatible</span>
//                   </div>
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </nav>
//         <div class="w-full py-2 h-12" style="font-family: montserrat;background-color: #E5C1AA;"></div>
//       </div>

//       <!-- Hero Section -->
//       <section style="font-family: montserrat;" class="hero-section relative">
//         <div data-gjs-type="swiper-container">
//          <div class="swiper-wrapper">

//             <!-- slide 1 content -->
//             <div class="swiper-slide relative">
//               <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                 <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//               <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//                 <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//                 <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//                   <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//                   </div>
//                   <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- slide 2 content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 3 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 4 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <!-- Slide 5 Content -->
//            <div class="swiper-slide relative">
//              <div class="absolute top-4 left-0 right-0 z-10 px-14">
//                <div class="flex items-center bg-white rounded-lg overflow-hidden">
//                   <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//                   <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//                 </div>
//               </div>
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//              <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//                 <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//                 <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//                  <div class="mr-4">
//                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//                   </div>
//                  <div class="flex flex-col justify-center items-start">
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//                     <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//          <div class="swiper-pagination"></div>
//         </div>
//       </section>

//       <!-- Info Section -->
//       <section class="relative" style="font-family: montserrat; background-color: #F1986F;">
//        <div class="container">
//           <!-- Top Banner -->
//          <div class="transform -translate-y-8 relative z-10">
//             <div
//               class="text-center text-white mx-14"
//               style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
//               <p style="font-family: montserrat;" class="text-2xl leading-relaxed pt-16">
//                 Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
//                 It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
//                 to talk through your apps, text, chat & post anywhere you travel.
//               </p>
//               <!-- Let's Talk Button -->
//              <div class="flex items-center justify-center pt-12 pb-16">
//                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Lets Talk</span>
//                   </div>
//               </div>
//             </div>
//           </div>

//           <!-- Content Section -->
//          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
//             <!-- Left Column - Image -->
//            <div class="relative">
//               <img
//                 src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
//                 alt="View from plane window"
//                 style="font-family: montserrat;" class="w-full h-auto rounded-lg shadow-lg template-image"
//               />
//              <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
//                 <h2 style="font-family: montserrat;" class="text-4xl font-bold">eSIMple.</h2>
//                <div class="text-xl text-right">
//                   <p>Affordable Data.</p>
//                   <p>Any Device.</p>
//                   <p>Anywhere You Travel.</p>
//                 </div>
//               </div>
//             </div>

//             <!-- Right Column - Text Content -->
//             <div>
//               <h2 style="font-family: montserrat;" class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
//               <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="font-family: montserrat;color:#3276B6;">You and everyone else.</h3>
//               <p style="font-family: montserrat;" class="text-lg lg:text-xl text-white leading-relaxed mb-8">
//                 eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
//                 you connected, but they are 100% digital for online access anytime and anywhere. Simple
//                 & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
//                 190+ countries to keep you connected around the globe.
//               </p>

//             <!-- Where can Whoop take you Button -->
//              <div class="flex items-center">
//                 <!-- Mobile Phone Icon -->
//                   <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//                  <div class="text-white px-6 py-2 flex items-center" style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//                     <span style="font-family: montserrat;" class="text-lg font-montserrat">Where can Whoop take you</span>
//                   </div>
//                 </div>
//               </div>
//           </div>
//         </div>
//       </section>

//       <!-- world wide esim by -->
//       <section
//         class="relative bg-cover"
//         style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
//         <!-- Top Text and Logo -->
//        <div class="container mx-auto px-16 pt-16">
//          <div class="text-white">
//             <h1 style="font-family: montserrat;" class="text-5xl font-montserrat mb-2">
//               The Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM<br />
//               by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
//             </h1>
//           </div>
//         </div>

//         <!-- Orange Banner with Text -->
//        <div class="absolute inset-0 flex items-center">
//          <div class="w-full py-14 mt-96" style="font-family: montserrat; background-color:rgba(225, 109, 56, 0.80); ">
//            <div class="container mx-auto px-10">
//               <p  class="text-5xl text-white mb-6" style="font-family: montserrat; font-style: normal;">
//                 Talk, Text, Chat, Post – Whoop Go makes it all possible!
//               </p>
//               <ul class="space-y-3">
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
//                 <li class="text-white text-2xl" style="font-family: montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <!-- Bottom Right Get Connected Button -->
//        <div class="absolute bottom-4 right-16 flex items-center">
//           <!-- Mobile Phone Icon -->
//           <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />

//           <!-- Get Connected Button -->
//          <div class="text-white px-6 py-2 flex items-center " style="font-family: montserrat; border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
//             <span style="font-family: montserrat;" class="text-lg font-montserrat">Get Connected</span>
//           </div>
//         </div>
//       </section>

//       <!-- How it Works Section -->
//       <section class="flex-shrink-0" style="font-family: montserrat;background-color: #3376B7; height: 444px;">
//        <div class="container mx-auto px-16">
//          <div class="grid grid-cols-3 gap-16 items-center">
//             <!-- Left side - Question Mark Image -->
//            <div class="col-span-1 mt-12">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" style="font-family: montserrat;" class="w-full h-auto template-image" />
//             </div>

//             <!-- Right side - Text Content -->
//            <div class="col-span-2 mt-16">
//               <h2 class="text-5xl font-normal text-white mb-2" style="font-family: montserrat;">How does this work?</h2>
//               <h2 class="text-5xl text-white mb-6" style="font-family: montserrat;">How To Get Connected</h3>
//               <p class="text-3xl text-white mb-8" style="font-family: montserrat;">
//                 Whoop Go makes data easy with our inexpensive online eSims:
//               </p>
//               <ul class="space-y-4">
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Pick Your Country / Data Plan</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Install your eSIM</li>
//                 <li class="text-2xl text-white" style="font-family: montserrat;">• Activate Your Plan!</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <!-- Footer Section -->
//       <footer style="font-family: montserrat;" class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
//        <div class="flex justify-between items-start">
//           <!-- Left Column -->
//          <div class="flex flex-col space-y-4">
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
//             <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
//           </div>

//           <!-- Middle Section -->
//          <div class="flex flex-col items-center space-y-6 mt-12">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" style="font-family: montserrat;" class="template-image w-68 h-20" />
//            <div class="flex space-x-4">
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Privacy Policy</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Terms & Conditions</a>
//               <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] text-gray-400">Cookie Policy</a>
//             </div>
//           </div>

//           <!-- Right Section - Social Icons Grid -->
//          <div class="grid grid-cols-4 gap-4">
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//             <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
//               <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   `,
//   attributes: { class: 'fa fa-file-o' }
// }
