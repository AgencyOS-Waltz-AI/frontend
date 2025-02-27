import { WhoopGoTemplate } from '../types'

export const websiteTemplate: WhoopGoTemplate = {
  id: 'whoopgo-home',
  label: 'WhoopGo Home Page',
  category: 'WhoopGo',
  metadata: {
    name: 'WhoopGo Complete Website',
    description: 'A full-featured website template with all necessary sections',
    version: '1.0.0'
  },
  content: `
  
 <style>
      @media (max-width: 680px) {
              .input-search-left-icon{
                left: 10px !important;
              }
              .input-search-text{
                padding-left: 2.5rem !important;
                font-size:16px !important;
              }
          }
  </style

   <head>
    <title attribute-for-section="true" >Whoop Go</title>
    <meta attribute-for-section="true" name="description" content="Stay connected worldwide with Whoop Go's international SIM service. Enjoy seamless mobile data in multiple countries with affordable plans and reliable coverage. Travel smarter with Whoop Go!">
   <link attribute-for-section="true" rel="icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FAv%20180.png?v=1" type="image/png">
<link attribute-for-section="true" rel="apple-touch-icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FAv%20180.png?v=1">

  </head>



   
    <nav class="w-full bg-white border-b border-gray-100" data-section-name="whoopgo-home-nav"  data-is-section="true"
data-section-type="whoopgo" role="navigation" aria-label="Main navigation">
        <div class="mx-auto px-4 md:px-12 lg:px-14">
            <!-- Hidden checkbox for toggle -->
            <input type="checkbox" id="nav-toggle" class="hidden peer">
            
            <div class="flex items-center h-16 md:h-20">
                <!-- Mobile Menu Button - Label for checkbox -->
                <label for="nav-toggle" class="lg:hidden cursor-pointer" aria-label="Toggle navigation menu">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-hamburger-menu.svg"
                         alt="Menu"
                         class="w-8 h-8 template-image"
                         aria-hidden="true">
                </label>

                 
                <a href="https://www.whoopgo.com/" class="flex-shrink-0 lg:flex-shrink mx-auto lg:mx-0">
                    <picture>
                       
                        <source 
                            srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                            media="(min-width: 1024px)"
                            class="w-44 h-14 template-image"
                        >
                     
                        <source 
                            srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                            media="(min-width: 0px)"
                            class="w-28 h-8 template-image"
                        >
                        <img 
                            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                            alt="Whoop Go"
                            class="w-28 h-8 md:w-44 md:h-14 template-image"
                        >
                    </picture>
                </a>

             
                <div class="hidden lg:flex flex-1 items-center justify-center">
                    <div class="inline-flex items-center gap-x-8">
                        <a href="https://portal.whoopgo.com/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View destinations">Destinations</a>
                        <a href="https://www.whoopgo.com/how-to/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View how to use">How to Use</a>
                        <a href="https://portal.whoopgo.com/esim/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View FAQ">FAQ</a>
                        <a href="https://portal.whoopgo.com/contact/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="Contact us">Contact Us</a>
                    </div>
                </div>

            
                <div class="flex gap-4">
                    <div class="hidden lg:flex items-center gap-x-8">
                      
                        <a href="https://www.whoopgo.com/partners/" 
                        class="inline-flex items-center justify-center px-6 py-3 hover:bg-[#2472D1] text-white text-sm rounded-full transition-colors font-montserrat" style="background-color: #3276B6;" aria-label="View Whoop Partners">
                            Whoop Partners
                        </a>
                    </div>
                    <div class="hidden lg:flex items-center gap-x-8 ">
                   
                        <a href="https://portal.whoopgo.com/login" target="_self" aria-label="Login">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M2.73595 22.392C2.71195 22.392 2.71195 22.392 2.68795 22.392C2.37595 22.368 2.15995 22.104 2.18395 21.816C2.49595 17.232 6.81595 13.656 11.9999 13.656C17.1839 13.656 21.5039 17.232 21.8159 21.792C21.8399 22.104 21.5999 22.344 21.3119 22.368C20.9999 22.392 20.7599 22.152 20.7359 21.864C20.4479 17.856 16.6079 14.736 11.9999 14.736C7.36795 14.736 3.52795 17.88 3.26395 21.888C3.23995 22.176 2.99995 22.392 2.73595 22.392Z" fill="black"/>
                        <path d="M11.9998 12.552C8.97583 12.552 6.52783 10.104 6.52783 7.08003C6.52783 4.05603 8.97583 1.60803 11.9998 1.60803C15.0238 1.60803 17.4718 4.05603 17.4718 7.08003C17.4718 10.104 15.0238 12.552 11.9998 12.552ZM11.9998 2.71203C9.59983 2.71203 7.63183 4.68003 7.63183 7.08003C7.63183 9.48003 9.59983 11.448 11.9998 11.448C14.3998 11.448 16.3678 9.48003 16.3678 7.08003C16.3678 4.68003 14.3998 2.71203 11.9998 2.71203Z" fill="black"/>
                        </svg>
                        </a>
                    </div>
                </div>

            
                <div class="w-8 lg:hidden"></div>
                <div class="lg:flex lg:hidden items-center gap-x-8 ">
                 
                    <a href="https://portal.whoopgo.com/login" target="_self" aria-label="Login">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M2.73595 22.392C2.71195 22.392 2.71195 22.392 2.68795 22.392C2.37595 22.368 2.15995 22.104 2.18395 21.816C2.49595 17.232 6.81595 13.656 11.9999 13.656C17.1839 13.656 21.5039 17.232 21.8159 21.792C21.8399 22.104 21.5999 22.344 21.3119 22.368C20.9999 22.392 20.7599 22.152 20.7359 21.864C20.4479 17.856 16.6079 14.736 11.9999 14.736C7.36795 14.736 3.52795 17.88 3.26395 21.888C3.23995 22.176 2.99995 22.392 2.73595 22.392Z" fill="black"/>
                    <path d="M11.9998 12.552C8.97583 12.552 6.52783 10.104 6.52783 7.08003C6.52783 4.05603 8.97583 1.60803 11.9998 1.60803C15.0238 1.60803 17.4718 4.05603 17.4718 7.08003C17.4718 10.104 15.0238 12.552 11.9998 12.552ZM11.9998 2.71203C9.59983 2.71203 7.63183 4.68003 7.63183 7.08003C7.63183 9.48003 9.59983 11.448 11.9998 11.448C14.3998 11.448 16.3678 9.48003 16.3678 7.08003C16.3678 4.68003 14.3998 2.71203 11.9998 2.71203Z" fill="black"/>
                    </svg>
                    </a>
                </div>
            </div>

        
            <div class="fixed inset-y-0 left-0 lg:hidden bg-white w-full md:max-w-md -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 z-50">
                <div class="h-screen overflow-y-auto px-4 py-4 md:px-6 md:py-6">
               
                    <div class="flex items-center justify-between mb-4 md:mb-6">
                        <a href="https://www.whoopgo.com/">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg" 
                                 alt="Whoop Go" 
                                 class="h-12 w-40 template-image">
                        </a>
                        <label for="nav-toggle" class="cursor-pointer">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-close.svg" 
                                 alt="Close menu" 
                                 class="w-6 h-6 template-image">
                        </label>
                    </div>

                   
                    <div class="flex flex-col gap-y-6">
                        <p class="text-xs md:text-sm text-slate-600 font-montserrat text-pretty">
                            eSIM solutions offering seamless digital cellular connectivity for international travelers. Instantly access local networks across multiple countries without the hassle of physical SIM cards or high roaming fees. Simplify cross-border communication with flexible, cost-efficient connectivity.
                        </p>
                        
                      
                        <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>
                        
                        <nav class="flex flex-col gap-y-6 mb-11 md:mb-12">
                            <a href="https://portal.whoopgo.com/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View destinations">Destinations</a>
                            <a href="https://www.whoopgo.com/how-to/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View how to use">How to Use</a>
                            <a href="https://portal.whoopgo.com/esim/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View FAQ">FAQ</a>
                            <a href="https://portal.whoopgo.com/contact/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="Contact us">Contact Us</a>
                        </nav>

                       
                        <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>

                        <a href="https://www.whoopgo.com/partners/" 
                           class="inline-flex items-center justify-center py-3 text-white text-sm rounded-full hover:bg-[#2472D1] transition-colors font-montserrat" style="background-color: #3276B6;" aria-label="View Whoop Partners">
                            Whoop Partners
                        </a>
                    </div>
                </div>
            </div>

           
            <div class="fixed inset-0 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity duration-300 lg:hidden" style="background-color: rgba(15, 23, 42, 0.60);">
            </div>
        </div>
    </nav>


<section class="relative w-full min-h-screen overflow-hidden" style="height: 800px;" data-section-name="whoopgo-home-hero"  data-is-section="true"
      data-section-type="whoopgo" >
    <div class="flex flex-col lg:flex-row h-full">
    
        <div class="w-full lg:w-1/2 order-1 lg:h-full flex items-center relative" style="height: 800px;">
            <div class="w-full px-5 md:px-14 lg:pl-20 lg:pr-12">
                   
                <h1 id="dynamic-title" class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6" style="width: 104%">
                <span class="font-montserrat" style="color: #E16D38">Pics</span> or it didn't happen.
                </h1>
                <p id="dynamic-subtitle" class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8">
                Post. Share. Text. Every vacay pic with<br>
                <span class="font-montserrat" style="color: #E16D38">Worldwide eSIM.</span>
                </p>
                <div class="relative">                                    
                    <form action="#" method="GET" class="relative flex items-center mb-20 md:mb-20 lg:mb-0" role="search" aria-label="Search destinations">
                            <!-- Location Icon -->
                            <div class="
                                absolute left-0
                                py-2.5 px-1.5 
                                md:py-5 md:pl-4 md:pr-1.5
                                lg:py-5 lg:pl-4 lg:pr-1.5
                                input-search-left-icon
                            ">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
                                     alt="Location icon"
                                     class="flex-shrink-0 w-6 h-6 template-image"
                                     aria-hidden="true">
                            </div>

                          
                            <input type="text" 
                                   name="destination"
                                    data-gjs-type="search-with-dropdown"
                                   placeholder="Where can Whoop take you?" 
                                    aria-label="Search destinations"
                                    class="w-full pl-6 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 input-search-text text-sm md:text-base lg:text-base placeholder:text-sm md:placeholder:text-base">                         
                     
                              <div id="dropdown-list" class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
                                    <ul id="suggestions" class="py-2"></ul>
                                </div>
                         
                            <div class="absolute right-1 md:right-2 lg:right-1 py-1 md:py-2 lg:py-2 pr-1 md:pr-2 lg:pr-1">
                            <div
                                    class="flex items-center justify-center w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12 rounded-full" 
                                    style="background-color: #E16D38;">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M15.8453 17.3663C14.5006 18.3913 12.8214 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11C19 13.0713 18.2128 14.9587 16.9214 16.3794C16.9479 16.3975 16.9736 16.4175 16.9983 16.4394L21.4983 20.4394C21.8079 20.7146 21.8357 21.1887 21.5606 21.4983C21.2854 21.8079 20.8113 21.8357 20.5017 21.5606L16.0017 17.5606C15.9373 17.5033 15.8851 17.4375 15.8453 17.3663ZM17.5 11C17.5 14.5899 14.5899 17.5 11 17.5C7.41015 17.5 4.5 14.5899 4.5 11C4.5 7.41015 7.41015 4.5 11 4.5C14.5899 4.5 17.5 7.41015 17.5 11Z" fill="white"/>
                                    </svg>
                                
                                </div>
                            </div>
                        </form>
            </div>

              
            <div class="absolute left-8 lg:left-16 bottom-20 lg:bottom-26 flex items-center gap-x-4 swipper-tab-wrapper">
            <div class="swiper-button-next !static !w-12 !h-12 lg:!w-14 lg:!h-14 !m-0 rounded-full bg-black/50 hover:bg-[#E16D38]/80 transition-colors bottom-8 left-20" style="color: #E16D38;"></div>
            <div class="swiper-button-prev !static !w-12 !h-12 lg:!w-14 lg:!h-14 !m-0 after:!text-lg rounded-full bg-black/50 hover:bg-[#E16D38]/80 transition-colors bottom-8 md:left-6" style="color: #E16D38; width: 24px; height: 24px;"></div>
            </div>
            </div>
        </div>


      
        <div class="w-full lg:w-1/2 order-2 lg:h-full relative overflow-hidden" style="height: 800px;">
            <div class="absolute inset-0">
                <div data-gjs-type="swiper-container" class="!w-full h-full">            
                    <div class="swiper-wrapper h-full">
                 
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-spain.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-spain.jpg" 
                                     alt="Spain" 
                                     class="w-full h-full object-cover">
                            </picture>
                         
                            <a href="https://portal.whoopgo.com/plan/spain" target="_blank" rel="noopener noreferrer" class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50 hover:bg-white/50 transition-colors" aria-label="View Spain plan">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagSpain.svg" 
                                             alt="Spain flag" 
                                             class="h-[60px] w-auto template-image"
                                             aria-hidden="true">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">Spain</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>

                   
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-france.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-france.jpg" 
                                     alt="France" 
                                     class="w-full h-full object-cover">
                            </picture>
                      
                            <a href="https://portal.whoopgo.com/plan/france" target="_blank" rel="noopener noreferrer" class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50 hover:bg-white/50 transition-colors" aria-label="View France plan">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagFrance.svg" 
                                             alt="France flag" 
                                             class="h-[60px] w-auto template-image"
                                             aria-hidden="true">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">France</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>

                   
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-thailland.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-thailand.jpg" 
                                     alt="Thailand" 
                                     class="w-full h-full object-cover">
                            </picture>
                        
                            <a href="https://portal.whoopgo.com/plan/thailand" target="_blank" rel="noopener noreferrer" class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50 hover:bg-white/50 transition-colors" aria-label="View Thailand plan">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagThailand.svg" 
                                             alt="Thailand flag" 
                                             class="h-[60px] w-auto template-image"
                                             aria-hidden="true">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">Thailand</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>

                      
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-taiwan.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-taiwan.jpg" 
                                     alt="Taiwan" 
                                     class="w-full h-full object-cover">
                            </picture>
                      
                            <a href="https://portal.whoopgo.com/plan/asia" target="_blank" rel="noopener noreferrer" class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50 hover:bg-white/50 transition-colors" aria-label="View Taiwan plan">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagTaiwan.svg" 
                                             alt="Taiwan flag" 
                                             class="h-[60px] w-auto template-image"
                                             aria-hidden="true">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat">Taiwan</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap">From <span class="font-bold">$3.99</span></p>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>

                      
                        <div class="swiper-slide relative">
                            <picture class="w-full h-full">
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-mexico.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-mexico.jpg" 
                                     alt="Mexico" 
                                     class="w-full h-full object-cover">
                            </picture>
                          
                             <a href="https://portal.whoopgo.com/plan/mexico" target="_blank" rel="noopener noreferrer" class="absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-14 bg-white/40 backdrop-blur-md z-50 hover:bg-white/50 transition-colors" aria-label="View Mexico plan">
                                <div class="flex items-center h-[88px]">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/heroslider-FlagMexico.svg" 
                                             alt="Mexico flag" 
                                             class="h-[60px] w-auto template-image"
                                             aria-hidden="true">
                                        <div>
                                            <p class="font-extrabold text-2xl mb-1 md:mb-2 lg:mb-2 font-montserrat text-white">Mexico</p>
                                            <p class="text-lg font-medium font-montserrat whitespace-nowrap text-white">From <span class="font-bold text-white">$5.49</span></p>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

   
    <section class="py-16 md:py-20" style="background-color: #E47543;" data-section-name="whoopgo-home-destinations"  data-is-section="true"
      data-section-type="whoopgo">
        <!-- Top Text --> 
        <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">Data for every destination!</h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Check out data plans for 174+ countries</p>
        </div>

      
        <div class="container mx-auto px-4 md:px-8 lg:px-16">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          
            <a href="https://portal.whoopgo.com/?country=us" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-usa.svg" 
                            alt="US Flag" 
                            class="w-7 h-14 mr-3 template-image"
                            aria-hidden="true">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">United States</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto template-image"
                                aria-hidden="true">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>

          
            <a href="https://portal.whoopgo.com/?country=fr" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-fr.svg" 
                            alt="France Flag" 
                            class="w-7 h-14 mr-3 template-image"
                            aria-hidden="true">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">France</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto template-image"
                                aria-hidden="true">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>
                
        
            <a href="https://portal.whoopgo.com/?country=jp" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-jp.svg" 
                            alt="Japan Flag" 
                           class="w-7 h-14 mr-3 template-image"
                           aria-hidden="true">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">Japan</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto template-image"
                                aria-hidden="true">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>

           
            <a href="https://portal.whoopgo.com/?country=ca" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-ca.svg" 
                             alt="Canada Flag" 
                             class="w-7 h-14 mr-3 template-image"
                             aria-hidden="true">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">Canada</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto template-image"
                                aria-hidden="true">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>

        
            <a href="https://portal.whoopgo.com/?country=mx" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-mx.svg" 
                             alt="Mexico Flag" 
                             class="w-7 h-14 mr-3 template-image"
                             aria-hidden="true">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">Mexico</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto template-image"
                                aria-hidden="true">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 5.49</span>
                        </div>
                    </div>
                </div>
            </a>
        
     
            <a href="https://portal.whoopgo.com/?country=uk" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-uk.svg" 
                             alt="UK Flag" 
                             class="w-7 h-14 mr-3 template-image"
                             aria-hidden="true">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">United Kingdom</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto template-image"
                                aria-hidden="true">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>
        </div>

           
            <div class="text-center mt-10">
                <a href="https://portal.whoopgo.com/" class="inline-block px-6 py-4 md:px-12 md:py-3 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat bg-white" style="color:#AA4D23;" aria-label="View more destinations">
                    More destinations
                </a>
            </div>
        </div>
    </section>

   
    <section class="w-full" data-section-name="whoopgo-home-esimple"  data-is-section="true"
      data-section-type="whoopgo">
     
        <div class="flex flex-col md:flex-row">
          
            <div class="w-full md:w-1/2 order-1 relative">
                <picture class="block w-full h-full">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-plane.webp" type="image/webp">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/eSimple-plane.jpg" type="image/jpeg">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/eSimple-plane.jpg"
                         alt="Airplane window view"
                         class="w-full h-full object-cover template-image"
                         width="720"
                         height="676"
                         loading="lazy"
                         style="min-height: 375px; max-height: 676px;"
                         aria-hidden="true">
                </picture>

          
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/eSIMple.svg"
                    alt="eSIMple"
                    class="absolute top-4 left-4 md:top-10 md:left-10 w-auto h-8 template-image"
                    aria-hidden="true">

              
                <div class="absolute bottom-0 right-0 backdrop-blur-[2px] text-white">
                    <p class="p-4 md:p-10 text-base md:text-lg lg:text-2xl font-semibold text-center font-montserrat" style="background-color: #E47543;">
                        Affordable Data.<br>
                        Any Device.<br>
                        Anywhere You Travel.
                    </p>
                </div>
            </div>

         
            <div class="w-full md:w-1/2 flex items-center justify-center order-4 md:order-1" style="max-height: 676px;">
                <div class="w-full max-w-xl mt-8 mb-16 mx-4 md:my-9 md:mx-8 lg:mx-16 lg:my-36">
                    <h2 class="text-4xl lg:text-5xl font-extrabold mb-2 font-montserrat">
                        Never heard of an <span style="color:#E16D38">e</span>SIM?
                    </h2>
                    <p class="text-lg md:text-2xl font-semibold mb-6 font-montserrat" style="color: #3276B6;">
                        You and everyone else.
                    </p>
                    <p class="text-base lg:text-lg mb-10 font-montserrat">
                        eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep you connected, but they are <span class="font-semibold">100% digital</span> for <span class="font-semibold">online access anytime and anywhere</span>. <br><br>
                        Simple & easy. Plus, Whoop Go works with your home cell plan and offers access to <span class="font-semibold">networks in 174+ countries</span> to keep you connected around the globe.
                    </p>
                    <a href="https://portal.whoopgo.com/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-6 py-4 md:px-12 md:py-4 text-white font-bold text-base lg:text-lg rounded-full hover:bg-blue-700 transition font-montserrat" style="background-color: #3276B6;" aria-label="View destinations">
                        Where can Whoop take you?
                    </a>
                </div>
            </div>
        </div>

      
        <div class="flex flex-col md:flex-row">
          
            <div class="w-full md:w-1/2 flex items-center justify-center order-4 md:order-1" style="max-height: 676px;">
                <div class="w-full max-w-xl mt-8 mb-16 mx-4 md:my-9 md:mx-8 lg:mx-16 lg:my-36">
                    <h2 class="text-4xl lg:text-5xl font-extrabold mb-6 font-montserrat">
                        <span style="color: #E16D38">Talk, Text, Chat, Post –</span> Whoop Go makes it all possible!
                    </h2>
                    <ul class="space-y-4 text-base lg:text-lg mb-10 font-montserrat">
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image"
                                aria-hidden="true">
                            <span class="text-base md:text-2xl text-slate-700 font-semibold font-montserrat">Affordable data for <span class="font-semibold font-montserrat">anywhere you travel</span>;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image"
                                aria-hidden="true">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat"><span class="font-semibold font-montserrat" style="color: #E16D38;">e</span>SIM for instant data that works with <span class="font-semibold font-montserrat">any device & home plan</span>;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image"
                                aria-hidden="true">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat"><span class="font-semibold font-montserrat">Easy to install</span>, user-friendly website;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image"
                                aria-hidden="true">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat">Access in <span class="font-semibold font-montserrat">174+ Countries</span>;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image"
                                aria-hidden="true">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat"><span class="font-semibold font-montserrat">Talk, Text, Chat, Post</span> – Whoop Go makes it all possible!</span>
                        </li>
                    </ul>
                    <a href="https://portal.whoopgo.com/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-6 py-4 md:px-12 md:py-4 text-white font-bold text-base lg:text-lg rounded-full hover:bg-blue-700 transition font-montserrat" style="background-color: #E16D38;" aria-label="Get started">
                        Get Started
                    </a>
                </div>
            </div>

          
            <div class="w-full md:w-1/2 order-3 md:order-2 relative">
                <picture class="block w-full h-full">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-girls.webp" type="image/webp">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/eSimple-girls.jpg" type="image/jpeg">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/eSimple-girls.jpg"
                         alt="Girls taking selfie"
                         class="w-full h-full object-cover template-image"
                         width="720"
                         height="676"
                         loading="lazy"
                         style="min-height: 375px; max-height: 676px;"
                         aria-hidden="true">
                </picture>

              
                <div class="absolute left-0 top-0 bg-white/40 backdrop-blur-md p-4 md:pt-11 md:px-3 md:pb-8 rounded">
                  
                    <div class="mb-2 md:mb-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/The%20Worldwide%20eSIM.svg"
                            alt="The Worldwide eSIM"
                            class="h-4 md:h-6 template-image"
                            aria-hidden="true">
                    </div>
                  
                    <div class="flex items-center justify-end gap-2">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/by.svg"
                            alt="by"
                            class="h-5 md:h-11 template-image"
                            aria-hidden="true">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhoopGo_small%202.svg"
                            alt="WhoopGo"
                            class="h-9 md:h-14 template-image"
                            aria-hidden="true">
                    </div>
                </div>
            </div>
        </div>
    </section>


    
    <section class="py-16 md:py-20" style="background-color: #3376B7;" data-section-name="whoopgo-home-howdoesitwork"  data-is-section="true"
      data-section-type="whoopgo" >
       
        <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">How does this work? How To <span style="color:#FF864F;">Get Connected</span></h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Whoop Go makes data easy with our inexpensive online <span style="color:#FF864F;">e</span>SIMs</p>
        </div>

    
        <div class="container mx-auto px-4 md:px-8 lg:px-16">
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mx-auto md:justify-items-center">
               
                <div class="flex flex-col w-full">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-plan.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-plan.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-plan.jpg" 
                            alt="Pick your plan" 
                            class="w-full h-72 object-cover rounded-t-lg"
                            aria-hidden="true">
                    </picture>
                    
                
                    <div class="py-6 rounded-b-lg w-full text-center">
                        <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Pick Your Country / Data Plan</h3>
                        <p class="text-base md:text-lg text-white font-medium font-montserrat">Munich for Oktoberfest? Family in Oaxaca? Street Food in Saigon? Whoop has you covered!</p>
                    </div>
                </div>

             
                <div class="flex flex-col w-full">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-esim.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-esim.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-esim.jpg" 
                            alt="Install your eSIM" 
                            class="w-full h-72 object-cover rounded-t-lg"
                            aria-hidden="true">
                    </picture>
                    
                    
                    <div class="py-6 rounded-b-lg w-full text-center">
                        <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Install your <span style="color:#FF864F;">e</span>SIM</h3>
                        <p class="text-base md:text-lg text-white font-medium font-montserrat">Just get online, follow the easy steps and we'll keep you connected for the rest of your trip</p>
                    </div>
                </div>

             
                <div class="flex flex-col w-full text-center">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-activate.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-activate.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-activate.jpg" 
                            alt="Install your eSIM" 
                            class="w-full h-72 object-cover rounded-t-lg"
                            aria-hidden="true">
                    </picture>
                            
                 
                    <div class="py-6 rounded-b-lg w-full text-center">
                        <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Activate Your Plan</h3>
                        <p class="text-base md:text-lg text-white font-medium font-montserrat">Upon arrival just flip the switch to turn on instant, stress-free connectivity!</p>
                    </div>
                </div>
            </div>

        
            <div class="text-center mt-10">
                <a href="https://portal.whoopgo.com/" target="_blank" rel="noopener noreferrer" class="inline-block px-6 py-4 md:px-12 md:py-4 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat" style="background-color:#E16D38;" aria-label="Ready to take off">
                    Ready to Take Off?
                </a>
            </div>
        </div>
    </section>



    
    <footer class="px-4 pt-9 pb-7 md:px-8 md:pt-9 md:pb-11 lg:py-10 lg:ps-14 lg:pe-0" data-section-name="whoopgo-home-footer"  data-is-section="true"
      data-section-type="whoopgo" >
        <div class="flex flex-row justify-start gap-x-4 md:gap-x-5 lg:gap-x-6">
          
            <div class="flex flex-col h-full justify-between gap-y-16">
                <a href="https://www.whoopgo.com/">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg" 
                         alt="Whoop Go!" 
                         class="h-4 md:h-14 lg:max-h-14 w-14 md:w-44 lg:max-w-44 template-image"
                         aria-hidden="true">
                </a>
    
           
                <div class="hidden lg:flex gap-x-2 w-64 md:w-72 lg:w-80">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p1-apple_Pay.svg" alt="Apple Pay" class="h-6 w-auto template-image" aria-hidden="true">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p2-google-pay.svg" alt="Google Pay" class="h-6 w-auto template-image" aria-hidden="true">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p3-maestro.svg" alt="Maestro" class="h-6 w-auto template-image" aria-hidden="true">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p4-mastercard.svg" alt="Mastercard" class="h-6 w-auto template-image" aria-hidden="true">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p5-amEx.svg" alt="American Express" class="h-6 w-auto template-image" aria-hidden="true">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p6-visa.svg" alt="Visa" class="h-6 w-auto template-image" aria-hidden="true">
                </div>
            </div>
    
          
            <div class="grid grid-cols-3 gap-x-3 md:gap-x-5 lg:gap-x-44 lg:mt-4 max-w-full">
             
                <div class="min-w-0">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                        Popular Destinations
                    </h3>
                    <nav class="flex flex-col gap-y-2">
                        <a href="https://portal.whoopgo.com/plan/mexico/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View Mexico plan">Mexico</a>
                        <a href="https://portal.whoopgo.com/plan/canada/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View Canada plan">Canada</a>
                        <a href="https://portal.whoopgo.com/plan/honduras/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View Honduras plan">Honduras</a>
                    </nav>
                </div>
    
             
                <div class="min-w-0">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                        Getting Started
                    </h3>
                    <nav class="flex flex-col gap-y-2">
                        <a href="https://portal.whoopgo.com/faq/first-use/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View first use FAQ">First Use</a>
                        <a href="https://portal.whoopgo.com/esim/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View eSIM information">About eSim</a>
                        <a href="https://portal.whoopgo.com/compatible-devices/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View supported devices">Supported Devices</a>
                    </nav>
                </div>
    
              
                <div class="min-w-0">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                        About Us
                    </h3>
                    <nav class="flex flex-col gap-y-2">
                        <a href="https://portal.whoopgo.com/contact/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="Contact us">Get in touch</a>
                        <a href="https://portal.whoopgo.com/terms-and-conditions/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View terms and conditions">Terms and Conditions</a>
                        <a href="https://portal.whoopgo.com/privacy-policy/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View privacy policy">Privacy Policy</a>
                        <a href="https://portal.whoopgo.com/cookie-policy/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat" aria-label="View cookie policy">Cookie Policy</a>
                    </nav>
                </div>
            </div>
        </div>
    
       
        <div class="flex lg:hidden gap-x-2 mt-6">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p1-apple_Pay.svg" alt="Apple Pay" class="h-6 w-auto template-image" aria-hidden="true">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p2-google-pay.svg" alt="Google Pay" class="h-6 w-auto template-image" aria-hidden="true">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p3-maestro.svg" alt="Maestro" class="h-6 w-auto template-image" aria-hidden="true">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p4-mastercard.svg" alt="Mastercard" class="h-6 w-auto template-image" aria-hidden="true">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p5-amEx.svg" alt="American Express" class="h-6 w-auto template-image" aria-hidden="true">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p6-visa.svg" alt="Visa" class="h-6 w-auto template-image" aria-hidden="true">
        </div>
    </footer>
  `,
  attributes: { class: 'fa fa-file-o' }
}
