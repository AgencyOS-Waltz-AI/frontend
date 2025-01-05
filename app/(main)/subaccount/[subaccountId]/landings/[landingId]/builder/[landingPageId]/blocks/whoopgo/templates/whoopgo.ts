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
  <div class="whoopgo-website font-montserrat">
    <!-- Navigation with Modal Menu -->
    <nav class="w-full bg-white border-b border-gray-100">
        <div class="mx-auto px-4 md:px-12 lg:px-14">
            <!-- Hidden checkbox for toggle -->
            <input type="checkbox" id="nav-toggle" class="hidden peer">
            
            <div class="flex items-center h-16 md:h-20">
                <!-- Mobile Menu Button - Label for checkbox -->
                <label for="nav-toggle" class="lg:hidden cursor-pointer">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-hamburger-menu.svg"
                         alt="Menu"
                         class="w-8 h-8 template-image">
                </label>

                <!-- Logo -->     
                <a href="https://portal.whoopgo.com/" class="flex-shrink-0 lg:flex-shrink mx-auto lg:mx-0">
                    <picture>
                        <!-- Desktop version -->
                        <source 
                            srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/footer-logo-whoop.svg"
                            media="(min-width: 1024px)"
                            class="w-44 h-14 template-image"
                        >
                        <!-- Tablet and Mobile version -->
                        <source 
                            srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/home-logo.svg"
                            media="(min-width: 0px)"
                            class="w-28 h-8 template-image"
                        >
                        <img 
                            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/home-logo.svg"
                            alt="Whoop Go"
                            class="w-28 h-8 md:w-44 md:h-14 template-image"
                        >
                    </picture>
                </a>

                <!-- Desktop Navigation -->
                <div class="hidden lg:flex flex-1 items-center justify-center">
                    <div class="inline-flex items-center gap-x-8">
                        <a href="https://portal.whoopgo.com/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">Destinations</a>
                        <a href="https://portal.whoopgo.com/esim/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">How to Use</a>
                        <a href="https://portal.whoopgo.com/faq/first-use/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">FAQ</a>
                            <a href="https://portal.whoopgo.com/contact/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">Contact Us</a>
                        <a href="https://portal.whoopgo.com/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">Destinations</a>
                        <a href="https://portal.whoopgo.com/esim/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">How to Use</a>
                        <a href="https://portal.whoopgo.com/faq/first-use/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">FAQ</a>
                            <a href="https://portal.whoopgo.com/contact/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">Contact Us</a>
                    </div>
                </div>

                <!-- Right Side Actions -->
                <div class="hidden lg:flex items-center gap-x-8">
                    <!-- CTA Button -->
                    <a href="https://portal.whoopgo.com/" 
                       class="inline-flex items-center justify-center px-6 py-3 hover:bg-[#2472D1] text-white text-sm rounded-full transition-colors font-montserrat" style="background-color: #3276B6;">
                       class="inline-flex items-center justify-center px-6 py-3 hover:bg-[#2472D1] text-white text-sm rounded-full transition-colors font-montserrat" style="background-color: #3276B6;">
                        Whoop Partners
                    </a>
                </div>

                <!-- Empty div for mobile layout balance -->
                <div class="w-8 lg:hidden"></div>
            </div>

            <!-- Modal Menu - Hidden by default, shown when checkbox is checked -->
            <div class="fixed inset-y-0 left-0 lg:hidden bg-white w-full md:max-w-md -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 z-50">
                <div class="h-screen overflow-y-auto px-4 py-4 md:px-6 md:py-6">
                    <!-- Modal Header -->
                    <div class="flex items-center justify-between mb-4 md:mb-6">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/home-logo.svg" 
                             alt="Whoop Go" 
                             class="h-12 w-40 template-image">
                        <label for="nav-toggle" class="cursor-pointer">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-close.svg" 
                                 alt="Close menu" 
                                 class="w-6 h-6 template-image">
                        </label>
                    </div>

                    <!-- Modal Content -->
                    <div class="flex flex-col gap-y-6">
                        <p class="text-xs md:text-sm text-slate-600 font-montserrat">
                            eSIM solutions offering seamless digital cellular connectivity for international travelers. Instantly access local networks across multiple countries without the hassle of physical SIM cards or high roaming fees. Simplify cross-border communication with flexible, cost-efficient connectivity.
                        </p>
                        
                        <!-- First Divider -->
                        <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>
                        
                        <nav class="flex flex-col gap-y-6 mb-11 md:mb-12">
                            <a href="https://portal.whoopgo.com/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">Destinations</a>
                            <a href="https://portal.whoopgo.com/esim/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">How to Use</a>
                            <a href="https://portal.whoopgo.com/faq/first-use/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">FAQ</a>
                            <a href="https://portal.whoopgo.com/contact/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">Contact Us</a>
                        </nav>

                        <!-- Second Divider -->
                        <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>

                        <a href="#" 
                           class="inline-flex items-center justify-center py-3 text-white text-sm rounded-full hover:bg-[#2472D1] transition-colors font-montserrat" style="background-color: #3276B6;">
                            Whoop Partners
                        </a>
                    </div>
                </div>
            </div>

            <!-- Overlay -->
            <div class="fixed inset-0 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity duration-300 lg:hidden" style="background-color: rgba(15, 23, 42, 0.60);">
            </div>
        </div>
    </nav>

    <!-- HERO SLIDER-->
    <section class="bg-white">
        <div class="mx-auto">
            <div class="flex flex-col lg:flex-row items-center gap-12">
                <!-- Text Content -->
                <div class="w-full lg:w-1/2 self-center px-5 pr-5 md:px-14 lg:pl-20 lg:pr-12">
                    <h1 class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6">
                        What's the point of <span style="color: #E16D38;">going to Ibiza</span> if noody knows?
                    </h1>
                    <p class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8">Post. DM. Share. Text.<br>Do it all with <span class="font-semibold">Whoop <span style="color: #E16D38;">e</span>Sim Data</span>.</p>
                    <div class="relative">                                    
                        <form action="#" method="GET" class="relative flex items-center">
                            <!-- Location Icon -->
                            <div class="
                                absolute left-0
                                py-2.5 px-1.5 
                                md:py-5 md:pl-4] md:pr-1.5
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
                            <div class="
                                absolute right-1 md:right-2 lg:right-1
                                py-1 md:py-2 lg:py-2
                                pr-1 md:pr-2 lg:pr-1
                            ">
                                <button type="submit" 
                                        class="
                                            flex items-center justify-center
                                            w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12
                                            rounded-full"
                                            style="background-color: #E16D38;">
                                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-search.svg"
                                         alt="Search icon"
                                         class="w-5 h-5 md:w-6 lg:w-6 md:h-6 lg:h-6 flex-shrink-0 template-image">
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Image Section -->
                <div class="w-full lg:w-1/2 pl-16 md:pl-40 lg:pl-0">
                    <div class="relative w-full overflow-visible">
            
                        <!-- Image Container -->
                        <div class="relative" style="z-index: 2;">

                            <div data-gjs-type="swiper-container">
                            
     <div class="swiper-wrapper">

        <!-- slide 1 content -->
        <div class="swiper-slide relative">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" alt="WhoopGo Slide 1" style="width: 100%; height: 100%; object-fit: cover;">
          <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
            <p class="text-white font-montserrat font-normal text-center text-6xl" style="font-family: montserrat; -webkit-text-stroke: 1px black; text-stroke: 1px black;">What's the point of going to Ibiza if nobody knows?</p>
            <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6 self-end">Post. DM. Share. Text. Do it all with Whoop eSim Data.</p>
            <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat ;margin-right: 100px;">
              <div class="mr-4">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" alt="Ibiza Flag" class="w-16 h-12 template-image" />
              </div>
              <div class="flex flex-col justify-center items-start">
                <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Ibiza</p>
                <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
              </div>
            </div>
          </div>
        </div>

        <!-- slide 2 content -->
       <div class="swiper-slide relative">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
         <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
            <p style="font-family: montserrat;" class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">FACETIME from FRANCE?</p>
            <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Go ahead! You're on the Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM from Whoop Go!</p>
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo small" class="flex-shrink-0 mt-6" style="font-family: montserrat;width: 258px; height: 76px;" />
           <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
             <div class="mr-4">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" alt="France Flag" class="w-16 h-12 template-image" />
              </div>
             <div class="flex flex-col justify-center items-start">
                <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">France</p>
                <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Slide 3 Content -->
       <div class="swiper-slide relative">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg" alt="WhoopGo Slide 2" width: 100%; height: 100%; object-fit: cover;">
         <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-36">
            <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl">Pics or it didn't happen. </p>
            <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Post. Share. Text. every vacay pic with Worldwide <span style="font-family: montserrat;" class="text-orange-500">e</span>SIM.</p>
           <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
             <div class="mr-4">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide3Thailand.svg" alt="Thailand Flag" class="w-16 h-12 template-image" />
              </div>
             <div class="flex flex-col justify-center items-start">
                <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Thailand</p>
                <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Slide 4 Content -->
       <div class="swiper-slide relative">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg" alt="WhoopGo Slide 2" style="font-family: montserrat;width: 100%; height: 100%; object-fit: cover;">
         <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
            <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-10">Tell your Taiwan Tales. In real time.</p>
            <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl font-normal mt-6">Post. Share. Text. Affordable Data. Any Device. Anywhere You Travel.</p>
           <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
             <div class="mr-4">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide4Taiwan.svg" alt="Taiwan Flag" class="w-16 h-12 template-image" />
              </div>
             <div class="flex flex-col justify-center items-start">
                <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Taiwan</p>
                <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Slide 5 Content -->
       <div class="swiper-slide relative">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" alt="WhoopGo Slide 2" style="font-family: montserrat; width: 100%; height: 100%; object-fit: cover;">
         <div class="absolute inset-0 flex flex-col justify-center items-start px-14 -mt-32">
            <p style="font-family: montserrat;" class="text-white font-montserrat font-normal text-right text-5xl pt-56">Show your followers there's more to Mexico than just tacos.</p>
            <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl font-normal mt-6">Whoop Go! Affordable Data. Any Device. Anywhere You Travel.</p>
           <div class="fixed bottom-12 right-5 flex items-center justify-end" style="font-family: montserrat; margin-right: 100px;">
             <div class="mr-4">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide5Mexico.svg" alt="France Flag" style="font-family: montserrat;" class="w-16 h-12 template-image" />
              </div>
             <div class="flex flex-col justify-center items-start">
                <p style="font-family: montserrat;" class="text-white font-montserrat text-3xl">Mexico</p>
                <p style="font-family: montserrat;" class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    <!-- Custom Navigation -->
    <div class="swiper-button-prev !text-white after:content-['prev'] hover:text-[#E16D38] transition-colors"></div>
    <div class="swiper-button-next !text-white after:content-['next'] hover:text-[#E16D38] transition-colors"></div>
    </div>

                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute bottom-14 left-8 md:bottom-24 md:left-14 right-0 md:right-5 lg:inset-x-16 lg:bottom-28 bg-white/40 backdrop-blur-md">
                                <div class="flex items-center justify-between h-10 md:h-20 lg:h-24 pe-2 md:pe-3 lg:pe-4 py-2 md:py-3 lg:py-4">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" 
                                             alt="Ibiza flag" 
                                             class="w-14 md:w-28 lg:w-32 template-image">
                                        <div>
                                            <p class="font-extrabold text-xs md:text-xl lg:text-2xl mb-1 md:mb-2 lg:mb-2">IBIZA</p>
                                            <p class="text-xs md:text-base lg:text-lg font-medium">20 GB / Data Only <span class="font-bold">$39</span></p>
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




    <!-- Hero Section -->
    <section class="bg-white">
        <div class="mx-auto">
            <div class="flex flex-col lg:flex-row items-center gap-12">
                <!-- Text Content -->
                <div class="w-full lg:w-1/2 self-center px-5 pr-5 md:px-14 lg:pl-20 lg:pr-12">
                    <h1 class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6">
                        What's the point of <span style="color: #E16D38;">going to Ibiza</span> if noody knows?
                    </h1>
                    <p class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8">Post. DM. Share. Text.<br>Do it all with <span class="font-semibold">Whoop <span style="color: #E16D38;">e</span>Sim Data</span>.</p>
                    <div class="relative">                                    
                        <form action="#" method="GET" class="relative flex items-center">
                            <!-- Location Icon -->
                            <div class="
                                absolute left-0
                                py-2.5 px-1.5 
                                md:py-5 md:pl-4] md:pr-1.5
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
                            <div class="
                                absolute right-1 md:right-2 lg:right-1
                                py-1 md:py-2 lg:py-2
                                pr-1 md:pr-2 lg:pr-1
                            ">
                                <button type="submit" 
                                        class="
                                            flex items-center justify-center
                                            w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12
                                            rounded-full"
                                            style="background-color: #E16D38;">
                                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-search.svg"
                                         alt="Search icon"
                                         class="w-5 h-5 md:w-6 lg:w-6 md:h-6 lg:h-6 flex-shrink-0 template-image">
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Image Section -->
                <div class="w-full lg:w-1/2 pl-16 md:pl-40 lg:pl-0">
                    <div class="relative w-full overflow-visible">
                        <!-- Image Container -->
                        <div class="relative" style="z-index: 2;">
                            <picture>
                                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-IbizaFull-webp.webp" 
                                        type="image/webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero_jpg_IbizaFull.jpg" 
                                     alt="Person in Ibiza" 
                                     class="w-full h-96 md:h-4/5 lg:h-5/6 object-cover"
                                     width="720"
                                     height="800"
                                     loading="lazy">
                            </picture>
                            <!-- Blurred Overlay with Flag -->
                            <div class="absolute bottom-14 left-8 md:bottom-24 md:left-14 right-0 md:right-5 lg:inset-x-16 lg:bottom-28 bg-white/40 backdrop-blur-md">
                                <div class="flex items-center justify-between h-10 md:h-20 lg:h-24 pe-2 md:pe-3 lg:pe-4 py-2 md:py-3 lg:py-4">
                                    <div class="flex items-center gap-x-4">
                                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" 
                                             alt="Ibiza flag" 
                                             class="w-14 md:w-28 lg:w-32 template-image">
                                        <div>
                                            <p class="font-extrabold text-xs md:text-xl lg:text-2xl mb-1 md:mb-2 lg:mb-2">IBIZA</p>
                                            <p class="text-xs md:text-base lg:text-lg font-medium">20 GB / Data Only <span class="font-bold">$39</span></p>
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

    <!-- Destinations Section -->
    <section class="py-16 md:py-20" style="background-color: #E47543;">
        <!-- Top Text --> 
        <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">Data for every destination!</h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Check out data plans for 174+ countries</p>
        </div>

        <!-- Cards Grid -->
        <div class="container mx-auto px-4 md:px-8 lg:px-16">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <!-- United States -->
            <a href="https://portal.whoopgo.com/?country=us" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-usa.svg" 
                            alt="US Flag" 
                            class="w-7 h-14 mr-3">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">United States</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>

            <!-- France -->
            <a href="https://portal.whoopgo.com/?country=fr" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-fr.svg" 
                            alt="France Flag" 
                            class="w-7 h-14 mr-3">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">France</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>
                
            <!-- Japan -->
            <a href="https://portal.whoopgo.com/?country=jp" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-fr.svg" 
                            alt="Japan Flag" 
                            class="w-7 h-14 mr-3">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">Japan</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>

            <!-- Canada -->
            <a href="https://portal.whoopgo.com/?country=ca" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-ca.svg" 
                             alt="Canada Flag" 
                             class="w-7 h-14 mr-3">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">Canada</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>

            <!-- Mexico -->
            <a href="https://portal.whoopgo.com/?country=mx" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-mx.svg" 
                             alt="Mexico Flag" 
                             class="w-7 h-14 mr-3">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">Mexico</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 5.49</span>
                        </div>
                    </div>
                </div>
            </a>
        
            <!-- United Kingdom -->
            <a href="https://portal.whoopgo.com/?country=uk" target="_blank" class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-uk.svg" 
                             alt="UK Flag" 
                             class="w-7 h-14 mr-3">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-center mb-4 w-full">
                            <span class="font-extrabold text-lg md:text-2xl text-nowrap font-montserrat">United Kingdom</span>
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-arrowRight.svg" 
                                alt="Arrow Right" 
                                class="w-6 h-6 ml-auto">
                        </div>
                        <div class="text-base md:text-lg">
                            from <span class="font-extrabold font-montserrat">$ 3.99</span>
                        </div>
                    </div>
                </div>
            </a>
        </div>

            <!-- CTA Button -->
            <div class="text-center mt-10">
                <a href="https://portal.whoopgo.com/" class="inline-block px-6 py-4 md:px-12 md:py-3 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat bg-white" style="color:#AA4D23;">
                    More destinations
                </a>
            </div>
        </div>
    </section>

    <!-- eSIMple Section -->
    <section class="w-full">
        <!-- Row 1 -->
        <div class="flex flex-col md:flex-row">
            <!-- Image Column -->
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
                         style="min-height: 375px; max-height: 676px;">
                </picture>

                <!-- eSIMple Logo -->
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/eSIMple.svg"
                    alt="eSIMple"
                    class="absolute top-4 left-4 md:top-10 md:left-10 w-auto h-8 template-image">

                <!-- Text Overlay -->
                <div class="absolute bottom-0 right-0 backdrop-blur-[2px] text-white">
                    <p class="p-4 md:p-10 text-base md:text-lg lg:text-2xl font-semibold text-center font-montserrat" style="background-color: #E47543;">
                        Affordable Data.<br>
                        Any Device.<br>
                        Anywhere You Travel.
                    </p>
                </div>
            </div>

            <!-- Text Column -->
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
                    <a href="#" class="inline-flex items-center justify-center px-6 py-4 md:px-12 md:py-4 text-white font-bold text-base lg:text-lg rounded-full hover:bg-blue-700 transition font-montserrat" style="background-color: #3276B6;">
                        Where can Whoop take you?
                    </a>
                </div>
            </div>
        </div>

        <!-- Row 2 -->
        <div class="flex flex-col md:flex-row">
            <!-- Text Column -->
            <div class="w-full md:w-1/2 flex items-center justify-center order-4 md:order-1" style="max-height: 676px;">
                <div class="w-full max-w-xl mt-8 mb-16 mx-4 md:my-9 md:mx-8 lg:mx-16 lg:my-36">
                    <h2 class="text-4xl lg:text-5xl font-extrabold mb-6 font-montserrat">
                        <span style="color: #E16D38">Talk, Text, Chat, Post –</span> Whoop Go makes it all possible!
                    </h2>
                    <ul class="space-y-4 text-base lg:text-lg mb-10 font-montserrat">
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image">
                            <span class="text-base md:text-2xl text-slate-700 font-semibold font-montserrat">Affordable data for <span class="font-semibold font-montserrat">anywhere you travel</span>;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat"><span class="font-semibold font-montserrat" style="color: #E16D38;">e</span>SIM for instant data that works with <span class="font-semibold font-montserrat">any device & home plan</span>;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat"><span class="font-semibold font-montserrat">Easy to install</span>, user-friendly website;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat">Access in <span class="font-semibold font-montserrat">174+ Countries</span>;</span>
                        </li>
                        <li class="flex items-start gap-4">
                            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg" 
                                alt="Check mark" 
                                class="w-6 h-6 mt-1 template-image">
                            <span class="text-base md:text-lg text-slate-700 font-montserrat"><span class="font-semibold font-montserrat">Talk, Text, Chat, Post</span> – Whoop Go makes it all possible!</span>
                        </li>
                    </ul>
                    <a href="#" class="inline-flex items-center justify-center px-6 py-4 md:px-12 md:py-4 text-white font-bold text-base lg:text-lg rounded-full hover:bg-blue-700 transition font-montserrat" style="background-color: #E16D38;">
                        Get Started
                    </a>
                </div>
            </div>

            <!-- Image Column -->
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
                         style="min-height: 375px; max-height: 676px;">
                </picture>

                <!-- Logo Overlay -->
                <div class="absolute left-0 top-0 bg-white/40 backdrop-blur-md p-4 md:pt-11 md:px-3 md:pb-8 rounded">
                    <!-- First Row -->
                    <div class="mb-2 md:mb-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/The%20Worldwide%20eSIM.svg"
                            alt="The Worldwide eSIM"
                            class="h-4 md:h-6 template-image">
                    </div>
                    <!-- Second Row -->
                    <div class="flex items-center justify-end gap-2">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/by.svg"
                            alt="by"
                            class="h-5 md:h-11 template-image">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhoopGo_small%202.svg"
                            alt="WhoopGo"
                            class="h-9 md:h-14 template-image">
                    </div>
                </div>
            </div>
        </div>
    </section>


    <!-- How does this work Section -->
    <section class="py-16 md:py-20" style="background-color: #3376B7;">
        <!-- Top Text --> 
        <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">How does this work? How To <span style="color:#FF864F;">Get Connected</span></h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Whoop Go makes data easy with our inexpensive online <span style="color:#FF864F;">e</span>SIMs</p>
    <!-- How does this work Section -->
    <section class="py-16 md:py-20" style="background-color: #3376B7;">
        <!-- Top Text --> 
        <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">How does this work? How To <span style="color:#FF864F;">Get Connected</span></h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Whoop Go makes data easy with our inexpensive online <span style="color:#FF864F;">e</span>SIMs</p>
        </div>

        <!-- Cards Grid -->
        <div class="container mx-auto px-4 md:px-8 lg:px-16">
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mx-auto md:justify-items-center">
                <!-- Pick Your Country / Data Plan Card -->
                <div class="flex flex-col w-full">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-plan.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-plan.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-plan.jpg" 
                            alt="Pick your plan" 
                            class="w-full h-72 object-cover rounded-t-lg">
                    </picture>
                    
                    <!-- Text Content -->
                    <div class="py-6 rounded-b-lg w-full text-center">
                        <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Pick Your Country / Data Plan</h3>
                        <p class="text-base md:text-lg text-white font-medium font-montserrat">Munich for Oktoberfest? Family in Oaxaca? Street Food in Saigon? Whoop has you covered!</p>
                    </div>
                </div>

                <!-- Install Your eSIM Card -->
                <div class="flex flex-col w-full">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-esim.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-esim.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-esim.jpg" 
                            alt="Install your eSIM" 
                            class="w-full h-72 object-cover rounded-t-lg">
                    </picture>
                    
                    <!-- Text Content -->
                    <div class="py-6 rounded-b-lg w-full text-center">
                        <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Install your <span style="color:#FF864F;">e</span>SIM</h3>
                        <p class="text-base md:text-lg text-white font-medium font-montserrat">Just get online, follow the easy steps and we'll keep you connected for the rest of your trip</p>
                    </div>
                </div>

                <!-- Activate Your Plan Card -->
                <div class="flex flex-col w-full text-center">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-activate.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-activate.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howitworks-activate.jpg" 
                            alt="Install your eSIM" 
                            class="w-full h-72 object-cover rounded-t-lg">
                    </picture>
                            
                    <!-- Text Content -->
                    <div class="py-6 rounded-b-lg w-full text-center">
                        <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Activate Your Plan</h3>
                        <p class="text-base md:text-lg text-white font-medium font-montserrat">Upon arrival just flip the switch to turn on instant, stress-free connectivity!</p>
                    </div>
                </div>
            </div>

            <!-- Bottom Text -->
            <div class="text-center mt-10">
                <a href="https://portal.whoopgo.com/" class="inline-block px-6 py-4 md:px-12 md:py-4 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat" style="background-color:#E16D38;">
                    Ready to Take Off?
                </a>
            </div>
        </div>
    </section>
    
    <footer class="px-4 pt-9 pb-7 md:px-8 md:pt-9 md:pb-11 lg:py-10 lg:ps-14 lg:pe-0">
        <div class="flex flex-row justify-start gap-x-4 md:gap-x-5 lg:gap-x-6">
            <!-- Left Column: Logo and Payment Methods -->
            <div class="flex flex-col h-full justify-between gap-y-16">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/footer-logo-whoop.svg" 
                     alt="Whoop Go!" 
                     class="h-4 md:h-14 lg:max-h-14 w-14 md:w-44 lg:max-w-44 template-image">
    
                <!-- Payment Methods (Visible only on large screens) -->
                <div class="hidden lg:flex gap-x-2 w-64 md:w-72 lg:w-80">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p1-apple_Pay.svg" alt="Apple Pay" class="h-6 w-auto template-image">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p2-google-pay.svg" alt="Google Pay" class="h-6 w-auto template-image">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p3-maestro.svg" alt="Maestro" class="h-6 w-auto template-image">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p4-mastercard.svg" alt="Mastercard" class="h-6 w-auto template-image">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p5-amEx.svg" alt="American Express" class="h-6 w-auto template-image">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p6-visa.svg" alt="Visa" class="h-6 w-auto template-image">
                </div>
            </div>
    
            <!-- Right Column: Navigation Links -->
            <div class="grid grid-cols-3 gap-x-3 md:gap-x-5 lg:gap-x-44 lg:mt-4 max-w-full">
                <!-- Popular Destinations -->
                <div class="min-w-0">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                        Popular Destinations
                    </h3>
                    <nav class="flex flex-col gap-y-2">
                        <a href="https://portal.whoopgo.com/plan/mexico/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Mexico</a>
                        <a href="https://portal.whoopgo.com/plan/canada/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Canada</a>
                        <a href="https://portal.whoopgo.com/plan/honduras/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Honduras</a>
                    </nav>
                </div>
    
                <!-- Getting Started -->
                <div class="min-w-0">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                        Getting Started
                    </h3>
                    <nav class="flex flex-col gap-y-2">
                        <a href="https://portal.whoopgo.com/faq/first-use/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">First Use</a>
                        <a href="https://portal.whoopgo.com/esim/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">About eSim</a>
                        <a href="https://portal.whoopgo.com/compatible-devices/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Supported Devices</a>
                    </nav>
                </div>
    
                <!-- About Us -->
                <div class="min-w-0">
                    <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                        About Us
                    </h3>
                    <nav class="flex flex-col gap-y-2">
                        <a href="https://portal.whoopgo.com/contact/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Get in touch</a>
                        <a href="https://portal.whoopgo.com/terms-and-conditions/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Terms and Conditions</a>
                        <a href="https://portal.whoopgo.com/privacy-policy/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Privacy Policy</a>
                        <a href="https://portal.whoopgo.com/cookie-policy/" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat">Cookie Policy</a>
                    </nav>
                </div>
            </div>
        </div>
    
        <!-- Payment Methods (Visible only on small and medium screens) -->
        <div class="flex lg:hidden gap-x-2 mt-6">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p1-apple_Pay.svg" alt="Apple Pay" class="h-6 w-auto template-image">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p2-google-pay.svg" alt="Google Pay" class="h-6 w-auto template-image">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p3-maestro.svg" alt="Maestro" class="h-6 w-auto template-image">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p4-mastercard.svg" alt="Mastercard" class="h-6 w-auto template-image">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p5-amEx.svg" alt="American Express" class="h-6 w-auto template-image">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p6-visa.svg" alt="Visa" class="h-6 w-auto template-image">
        </div>
    </footer>

    <style>
  /* Hide all country names by default */
  .country-name span {
    display: none;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  /* Show country name based on active slide */
  .swiper-slide-active:nth-child(1) ~ .absolute .slide-1-text,
  .swiper-slide-active:nth-child(2) ~ .absolute .slide-2-text,
  .swiper-slide-active:nth-child(3) ~ .absolute .slide-3-text,
  .swiper-slide-active:nth-child(4) ~ .absolute .slide-4-text,
  .swiper-slide-active:nth-child(5) ~ .absolute .slide-5-text {
    display: inline-block;
    opacity: 1;
  }

  /* Animation for text transition */
  .country-name span {
    animation: fadeInOut 0.5s ease;
  }

  @keyframes fadeInOut {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>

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

//   <!-- Hero Section -->

//   <section style="font-family: montserrat;" class="hero-section relative">
// <div data-gjs-type="swiper-container">
//  <div class="swiper-wrapper">

//     <!-- slide 1 content -->
//     <div class="swiper-slide relative">
//       <div class="absolute top-4 left-0 right-0 z-10 px-14">
//         <div class="flex items-center bg-white rounded-lg overflow-hidden">
//           <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//           <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//         </div>
//       </div>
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
//      <div class="absolute top-4 left-0 right-0 z-10 px-14">
//        <div class="flex items-center bg-white rounded-lg overflow-hidden">
//           <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//           <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat;height: 40px;" />
//         </div>
//       </div>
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
//      <div class="absolute top-4 left-0 right-0 z-10 px-14">
//        <div class="flex items-center bg-white rounded-lg overflow-hidden">
//           <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//           <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//         </div>
//       </div>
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
//      <div class="absolute top-4 left-0 right-0 z-10 px-14">
//        <div class="flex items-center bg-white rounded-lg overflow-hidden">
//           <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//           <input type="text" placeholder="Where can Whoop take you?" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//         </div>
//       </div>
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
//      <div class="absolute top-4 left-0 right-0 z-10 px-14">
//        <div class="flex items-center bg-white rounded-lg overflow-hidden">
//           <span style="font-family: montserrat;" class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
//           <input type="text" placeholder="Where can Whoop take you?" style="font-family: montserrat;" class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none" style="font-family: montserrat; height: 40px;" />
//         </div>
//       </div>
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
//  <div class="swiper-pagination"></div>
// </div>
//   </section>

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
