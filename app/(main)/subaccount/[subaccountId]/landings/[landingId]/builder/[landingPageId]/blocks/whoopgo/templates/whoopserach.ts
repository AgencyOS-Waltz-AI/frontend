import { WhoopGoTemplate } from '../types'

export const searchTemplate: WhoopGoTemplate = {
  id: 'whoopgo-search',
  label: 'WhoopGo Search Page',
  category: 'Templates',
  metadata: {
    name: 'WhoopGo Search Page',
    description:
      'A full-featured search page template with all necessary sections',
    version: '1.0.0'
  },
  content: `
<!-- Hero Section -->
<section class="relative w-full min-h-screen overflow-hidden" style="height: 800px;">
    <div class="flex flex-col lg:flex-row h-full">
        <!-- Text Column -->
        <div class="w-full lg:w-1/2 order-1 lg:h-full flex items-center relative" style="height: 800px;">
            <div class="w-full px-5 md:px-14 lg:pl-20 lg:pr-12">
                <h1 class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6">
                    <span class="font-montserrat" style="color: #E16D38">Pics</span> or it didn't happen.
                </h1>
                <p class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8">
                    Post. Share. Text. every vacay pic with<br>
                    <span class="font-montserrat" style="color: #E16D38">Worldwide eSIM.</span>.
                </p>
                <div class="relative">                                    
                    <form action="#" method="GET" class="relative flex items-center mb-4 md:mb-14 lg:mb-0">
                            <!-- Location Icon -->
                            <div class="
                                absolute left-0
                                py-2.5 px-1.5 
                                md:py-5 md:pl-4 md:pr-1.5
                                lg:py-5 lg:pl-4 lg:pr-1.5
                            ">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
                                     alt="Location icon"
                                     class="flex-shrink-0 w-6 h-6 template-image">
                            </div>

                            <!-- Search Input -->
                            <input type="text" 
                                   name="destination"
                                    data-gjs-type="search-with-dropdown"
                                   placeholder="Where can Whoop take data you?" 
                                    class="w-full pl-10 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">                            
                            <!-- Dropdown List -->
                              <div id="dropdown-list" class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
                                    <ul id="suggestions" class="py-2"></ul>
                                </div>
                            <!-- Search Button -->
                            <div class="absolute right-1 md:right-2 lg:right-1 py-1 md:py-2 lg:py-2 pr-1 md:pr-2 lg:pr-1">
                                <button type="submit" 
                                        class="flex items-center justify-center w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12 rounded-full" 
                                        style="background-color: #E16D38;">
                                    <svg xmlns="http://www.w3.org/2000/svg" 
                                         width="24" 
                                         height="24" 
                                         viewBox="0 0 24 24" 
                                         fill="none"
                                         class="w-6 h-6 flex-shrink-0">
                                        <path fill-rule="evenodd" 
                                              clip-rule="evenodd" 
                                              d="M15.8453 17.3663C14.5006 18.3913 12.8214 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11C19 13.0713 18.2128 14.9587 16.9214 16.3794C16.9479 16.3975 16.9736 16.4175 16.9983 16.4394L21.4983 20.4394C21.8079 20.7146 21.8357 21.1887 21.5606 21.4983C21.2854 21.8079 20.8113 21.8357 20.5017 21.5606L16.0017 17.5606C15.9373 17.5033 15.8851 17.4375 15.8453 17.3663ZM17.5 11C17.5 14.5899 14.5899 17.5 11 17.5C7.41015 17.5 4.5 14.5899 4.5 11C4.5 7.41015 7.41015 4.5 11 4.5C14.5899 4.5 17.5 7.41015 17.5 11Z" 
                                              fill="white"/>
                                    </svg>
                                </button>
                            </div>
                        </form>
                </div>

                <!-- Slider Navigation Buttons -->
                <div class="absolute left-8 lg:left-16 bottom-20 lg:bottom-26 flex items-center gap-x-4">
                    <div class="swiper-button-next !static !w-12 !h-12 lg:!w-14 lg:!h-14 !m-0 rounded-full bg-black/50 hover:bg-[#E16D38]/80 transition-colors bottom-8 left-20" style="color: #E16D38;"></div>
                    <div class="swiper-button-prev !static !w-12 !h-12 lg:!w-14 lg:!h-14 !m-0 after:!text-lg rounded-full bg-black/50 hover:bg-[#E16D38]/80 transition-colors bottom-8 md:left-6" style="color: #E16D38; width: 24px; height: 24px;"></div>
                </div>
            </div>
        </div>

        <!-- Slider Column -->
        <div class="w-full lg:w-1/2 order-2 lg:h-full relative overflow-hidden" style="height: 800px;">
            <div class="absolute inset-0">
                <div data-gjs-type="swiper-container" class="!w-full h-full">            
                    <div class="swiper-wrapper h-full">
                        <!-- Spain Slide -->
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-spain.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-spain.jpg" 
                                     alt="Spain" 
                                     class="w-full h-full object-cover">
                            </picture>
                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagSpain.svg" 
                                             alt="Ibiza flag" 
                                             class="h-[60px] w-auto template-image">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">Spain</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- France Slide -->
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-france.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-france.jpg" 
                                     alt="France" 
                                     class="w-full h-full object-cover">
                            </picture>
                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagFrance.svg" 
                                             alt="France flag" 
                                             class="h-[60px] w-auto template-image">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">France</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Thailand Slide -->
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-thailland.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-thailand.jpg" 
                                     alt="Thailand" 
                                     class="w-full h-full object-cover">
                            </picture>
                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagThailand.svg" 
                                             alt="Thailand flag" 
                                             class="h-[60px] w-auto template-image">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">Thailand</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Taiwan Slide -->
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-taiwan.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-taiwan.jpg" 
                                     alt="Taiwan" 
                                     class="w-full h-full object-cover">
                            </picture>
                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagTaiwan.svg" 
                                             alt="Taiwan flag" 
                                             class="h-[60px] w-auto template-image">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">Taiwan</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Mexico Slide -->
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-mexico.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-mexico.jpg" 
                                     alt="Mexico" 
                                     class="w-full h-full object-cover">
                            </picture>
                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagMexico.svg" 
                                             alt="Mexico flag" 
                                             class="h-[60px] w-auto template-image">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat text-white">Mexico</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap text-white">From <span class="font-bold text-white">$5.49</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
`
}
// <!-- HERO SLIDER-->
// <section class="bg-white">
//     <div class="mx-auto">
//         <div class="flex flex-col lg:flex-row items-center gap-12">
//             <!-- Text Content -->
//             <div class="w-full lg:w-1/2 self-center px-5 pr-5 md:px-14 lg:pl-20 lg:pr-12">
//                 <h1 class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6">
//                     What's the point of <span style="color: #E16D38;">going to Ibiza</span> if noody knows?
//                 </h1>
//                 <p class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8">Post. DM. Share. Text.<br>Do it all with <span class="font-semibold">Whoop <span style="color: #E16D38;">e</span>Sim Data</span>.</p>
//                 <div class="relative">
//                     <form action="#" method="GET" class="relative flex items-center">
//                         <!-- Location Icon -->
//                         <div class="
//                             absolute left-0
//                             py-2.5 px-1.5
//                             md:py-5 md:pl-4] md:pr-1.5
//                             lg:py-5 lg:pl-4 lg:pr-1.5
//                         ">
//                             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
//                                  alt="Location icon"
//                                  class="flex-shrink-0 w-6 h-6 template-image">
//                         </div>

//                         <!-- Search Input -->
//                         <input type="text"
//                                name="destination"
//                                 data-gjs-type="search-with-dropdown"
//                                placeholder="Where can Whoop take data you?"
//                                 class="w-full pl-10 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
//                         <!-- Dropdown List -->
//                           <div id="dropdown-list" class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
//                                 <ul id="suggestions" class="py-2"></ul>
//                             </div>
//                         <!-- Search Button -->
//                         <div class="
//                             absolute right-1 md:right-2 lg:right-1
//                             py-1 md:py-2 lg:py-2
//                             pr-1 md:pr-2 lg:pr-1
//                         ">
//                             <button type="submit"
//                                     class="
//                                         flex items-center justify-center
//                                         w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12
//                                         rounded-full"
//                                         style="background-color: #E16D38;">
//                                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-search.svg"
//                                      alt="Search icon"
//                                      class="w-5 h-5 md:w-6 lg:w-6 md:h-6 lg:h-6 flex-shrink-0 template-image">
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>

//             <!-- Image Section -->
//             <div class="w-full lg:w-1/2 pl-16 md:pl-40 lg:pl-0">
//                 <div class="relative w-full overflow-visible">

//                     <!-- Image Container -->
//                     <div class="relative" style="z-index: 2;">

//                         <div data-gjs-type="swiper-container">

//  <div class="swiper-wrapper">

//     <!-- slide 1 content -->
//     <div class="swiper-slide relative">
//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
//       <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
//         <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
//         <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
//         <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
//           <div class="mr-4">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
//           </div>
//           <div class="flex flex-col justify-center items-start">
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//           </div>
//         </div>
//       </div>
//     </div>

//     <!-- slide 2 content -->
//    <div class="swiper-slide relative">
//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//      <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
//         <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
//         <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
//        <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//          <div class="mr-4">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
//           </div>
//          <div class="flex flex-col justify-center items-start">
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//           </div>
//         </div>
//       </div>
//     </div>

//     <!-- Slide 3 Content -->
//    <div class="swiper-slide relative">
//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
//      <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
//         <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
//         <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
//        <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//          <div class="mr-4">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
//           </div>
//          <div class="flex flex-col justify-center items-start">
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//           </div>
//         </div>
//       </div>
//     </div>

//     <!-- Slide 4 Content -->
//    <div class="swiper-slide relative">
//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
//      <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//         <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
//         <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
//        <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//          <div class="mr-4">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
//           </div>
//          <div class="flex flex-col justify-center items-start">
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//           </div>
//         </div>
//       </div>
//     </div>

//     <!-- Slide 5 Content -->
//    <div class="swiper-slide relative">
//       <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
//      <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
//         <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
//         <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
//        <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
//          <div class="mr-4">
//             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
//           </div>
//          <div class="flex flex-col justify-center items-start">
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
//             <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
//           </div>
//         </div>
//       </div>
//     </div>

//   </div>
// <!-- Custom Navigation -->
// <div class="swiper-button-prev !text-white after:content-['prev'] hover:text-[#E16D38] transition-colors"></div>
// <div class="swiper-button-next !text-white after:content-['next'] hover:text-[#E16D38] transition-colors"></div>
// </div>

//                         <!-- Blurred Overlay with Flag -->
//                         <div class="absolute bottom-14 left-8 md:bottom-24 md:left-14 right-0 md:right-5 lg:inset-x-16 lg:bottom-28 bg-white/40 backdrop-blur-md">
//                             <div class="flex items-center justify-between h-10 md:h-20 lg:h-24 pe-2 md:pe-3 lg:pe-4 py-2 md:py-3 lg:py-4">
//                                 <div class="flex items-center gap-x-4">
//                                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg"
//                                          alt="Ibiza flag"
//                                          class="w-14 md:w-28 lg:w-32 template-image">
//                                     <div>
//                                         <p class="font-extrabold text-xs md:text-xl lg:text-2xl mb-1 md:mb-2 lg:mb-2">IBIZA</p>
//                                         <p class="text-xs md:text-base lg:text-lg font-medium">20 GB / Data Only <span class="font-bold">$39</span></p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
// </section>

// <!-- Hero Section -->
// <section class="bg-white">
//     <div class="mx-auto">
//         <div class="flex flex-col lg:flex-row items-center gap-12">
//             <!-- Text Content -->
//             <div class="w-full lg:w-1/2 self-center px-5 pr-5 md:px-14 lg:pl-20 lg:pr-12">
//                 <h1 class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6">
//                     What's the point of <span style="color: #E16D38;">going to Ibiza</span> if noody knows?
//                 </h1>
//                 <p class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8">Post. DM. Share. Text.<br>Do it all with <span class="font-semibold">Whoop <span style="color: #E16D38;">e</span>Sim Data</span>.</p>
//                 <div class="relative">
//                     <form action="#" method="GET" class="relative flex items-center">
//                         <!-- Location Icon -->
//                         <div class="
//                             absolute left-0
//                             py-2.5 px-1.5
//                             md:py-5 md:pl-4] md:pr-1.5
//                             lg:py-5 lg:pl-4 lg:pr-1.5
//                         ">
//                             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
//                                  alt="Location icon"
//                                  class="flex-shrink-0 w-6 h-6 template-image">
//                         </div>

//                         <!-- Search Input -->
//                         <input type="text"
//                                name="destination"
//                                 data-gjs-type="search-with-dropdown"
//                                placeholder="Where can Whoop take data you?"
//                                 class="w-full pl-10 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
//                         <!-- Dropdown List -->
//                           <div id="dropdown-list" class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
//                                 <ul id="suggestions" class="py-2"></ul>
//                             </div>
//                         <!-- Search Button -->
//                         <div class="
//                             absolute right-1 md:right-2 lg:right-1
//                             py-1 md:py-2 lg:py-2
//                             pr-1 md:pr-2 lg:pr-1
//                         ">
//                             <button type="submit"
//                                     class="
//                                         flex items-center justify-center
//                                         w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12
//                                         rounded-full"
//                                         style="background-color: #E16D38;">
//                                 <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-search.svg"
//                                      alt="Search icon"
//                                      class="w-5 h-5 md:w-6 lg:w-6 md:h-6 lg:h-6 flex-shrink-0 template-image">
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>

//             <!-- Image Section -->
//             <div class="w-full lg:w-1/2 pl-16 md:pl-40 lg:pl-0">
//                 <div class="relative w-full overflow-visible">
//                     <!-- Image Container -->
//                     <div class="relative" style="z-index: 2;">
//                         <picture>
//                             <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-IbizaFull-webp.webp"
//                                     type="image/webp">
//                             <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero_jpg_IbizaFull.jpg"
//                                  alt="Person in Ibiza"
//                                  class="w-full h-96 md:h-4/5 lg:h-5/6 object-cover"
//                                  width="720"
//                                  height="800"
//                                  loading="lazy">
//                         </picture>
//                         <!-- Blurred Overlay with Flag -->
//                         <div class="absolute bottom-14 left-8 md:bottom-24 md:left-14 right-0 md:right-5 lg:inset-x-16 lg:bottom-28 bg-white/40 backdrop-blur-md">
//                             <div class="flex items-center justify-between h-10 md:h-20 lg:h-24 pe-2 md:pe-3 lg:pe-4 py-2 md:py-3 lg:py-4">
//                                 <div class="flex items-center gap-x-4">
//                                     <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg"
//                                          alt="Ibiza flag"
//                                          class="w-14 md:w-28 lg:w-32 template-image">
//                                     <div>
//                                         <p class="font-extrabold text-xs md:text-xl lg:text-2xl mb-1 md:mb-2 lg:mb-2">IBIZA</p>
//                                         <p class="text-xs md:text-base lg:text-lg font-medium">20 GB / Data Only <span class="font-bold">$39</span></p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
// </section>
