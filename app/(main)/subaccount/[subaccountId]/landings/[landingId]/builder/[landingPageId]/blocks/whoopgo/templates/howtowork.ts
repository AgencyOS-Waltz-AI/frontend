import { WhoopGoTemplate } from '../types'

export const howtoworkTemplate: WhoopGoTemplate = {
  id: 'whoopgo-howtowork',
  label: 'whoopGo How To Work Page ',
  category: 'WhoopGo',
  metadata: {
    name: 'WhoopGo Complete Website',
    description: 'A full-featured website template with all necessary sections',
    version: '1.0.0'
  },
  content: `

   <head>
    <title attribute-for-section="true">Whoop Go</title>
    <meta attribute-for-section="true" name="description" content="Stay connected worldwide with Whoop Go's international SIM service. Enjoy seamless mobile data in multiple countries with affordable plans and reliable coverage. Travel smarter with Whoop Go!">
    <link attribute-for-section="true" rel="icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FAv%20180.png?v=1" type="image/png">
<link attribute-for-section="true" rel="apple-touch-icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FAv%20180.png?v=1">

  </head>
    <!-- Navigation with Modal Menu -->
    <nav class="w-full bg-white border-b border-gray-100" data-section-name="whoopgo-howtowork-nav" role="navigation" aria-label="Main navigation">
        <div class="mx-auto px-4 md:px-12 lg:px-14">
            <!-- Hidden checkbox for toggle -->
            <input type="checkbox" id="nav-toggle" class="hidden peer" aria-label="Toggle navigation menu">
            
            <div class="flex items-center h-16 md:h-20">
                <!-- Mobile Menu Button - Label for checkbox -->
                <label for="nav-toggle" class="lg:hidden cursor-pointer" aria-label="Open navigation menu">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-hamburger-menu.svg"
                         alt="Menu"
                         class="w-8 h-8 template-image">
                </label>

                <!-- Logo -->     
                <a href="https://www.whoopgo.com/" class="flex-shrink-0 lg:flex-shrink mx-auto lg:mx-0" aria-label="Whoop Go home">
                    <picture>
                        <!-- Desktop version -->
                        <source 
                            srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                            media="(min-width: 1024px)"
                            class="w-44 h-14 template-image"
                        >
                        <!-- Tablet and Mobile version -->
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

                <!-- Desktop Navigation -->
                <div class="hidden lg:flex flex-1 items-center justify-center" role="navigation" aria-label="Desktop navigation">
                    <div class="inline-flex items-center gap-x-8">
                        <a href="https://portal.whoopgo.com/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" role="menuitem">Destinations</a>
                        <a href="https://www.whoopgo.com/how-to/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" role="menuitem">How to Use</a>
                        <a href="https://portal.whoopgo.com/esim/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" role="menuitem">FAQ</a>
                        <a href="https://portal.whoopgo.com/contact/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" role="menuitem">Contact Us</a>
                    </div>
                </div>

                <!-- Right Side Actions -->
                <div class="flex gap-4">
                    <div class="hidden lg:flex items-center gap-x-8">
                        <!-- CTA Button -->
                        <a href="https://www.whoopgo.com/partners/" 
                        class="inline-flex items-center justify-center px-6 py-3 hover:bg-[#2472D1] text-white text-sm rounded-full transition-colors font-montserrat" style="background-color: #3276B6;"
                        role="button"
                        aria-label="Visit Whoop Partners">
                            Whoop Partners
                        </a>
                    </div>
                    <div class="hidden lg:flex items-center gap-x-8 ">
                        <!-- CTA Button -->
                        <a href="https://portal.whoopgo.com/login" target="_self" 
                        aria-label="Login to your account">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M2.73595 22.392C2.71195 22.392 2.71195 22.392 2.68795 22.392C2.37595 22.368 2.15995 22.104 2.18395 21.816C2.49595 17.232 6.81595 13.656 11.9999 13.656C17.1839 13.656 21.5039 17.232 21.8159 21.792C21.8399 22.104 21.5999 22.344 21.3119 22.368C20.9999 22.392 20.7599 22.152 20.7359 21.864C20.4479 17.856 16.6079 14.736 11.9999 14.736C7.36795 14.736 3.52795 17.88 3.26395 21.888C3.23995 22.176 2.99995 22.392 2.73595 22.392Z" fill="black"/>
                        <path d="M11.9998 12.552C8.97583 12.552 6.52783 10.104 6.52783 7.08003C6.52783 4.05603 8.97583 1.60803 11.9998 1.60803C15.0238 1.60803 17.4718 4.05603 17.4718 7.08003C17.4718 10.104 15.0238 12.552 11.9998 12.552ZM11.9998 2.71203C9.59983 2.71203 7.63183 4.68003 7.63183 7.08003C7.63183 9.48003 9.59983 11.448 11.9998 11.448C14.3998 11.448 16.3678 9.48003 16.3678 7.08003C16.3678 4.68003 14.3998 2.71203 11.9998 2.71203Z" fill="black"/>
                        </svg>
                        </a>
                    </div>
                </div>

                <!-- Empty div for mobile layout balance -->
                <div class="w-8 lg:hidden"></div>
                <div class="lg:flex lg:hidden items-center gap-x-8 ">
                    <!-- CTA Button -->
                    <a href="https://portal.whoopgo.com/login" target="_self">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M2.73595 22.392C2.71195 22.392 2.71195 22.392 2.68795 22.392C2.37595 22.368 2.15995 22.104 2.18395 21.816C2.49595 17.232 6.81595 13.656 11.9999 13.656C17.1839 13.656 21.5039 17.232 21.8159 21.792C21.8399 22.104 21.5999 22.344 21.3119 22.368C20.9999 22.392 20.7599 22.152 20.7359 21.864C20.4479 17.856 16.6079 14.736 11.9999 14.736C7.36795 14.736 3.52795 17.88 3.26395 21.888C3.23995 22.176 2.99995 22.392 2.73595 22.392Z" fill="black"/>
                    <path d="M11.9998 12.552C8.97583 12.552 6.52783 10.104 6.52783 7.08003C6.52783 4.05603 8.97583 1.60803 11.9998 1.60803C15.0238 1.60803 17.4718 4.05603 17.4718 7.08003C17.4718 10.104 15.0238 12.552 11.9998 12.552ZM11.9998 2.71203C9.59983 2.71203 7.63183 4.68003 7.63183 7.08003C7.63183 9.48003 9.59983 11.448 11.9998 11.448C14.3998 11.448 16.3678 9.48003 16.3678 7.08003C16.3678 4.68003 14.3998 2.71203 11.9998 2.71203Z" fill="black"/>
                    </svg>
                    </a>
                </div>
            </div>

            <!-- Modal Menu - Hidden by default, shown when checkbox is checked -->
            <div class="fixed inset-y-0 left-0 lg:hidden bg-white w-full md:max-w-md -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 z-50"
                 role="dialog"
                 aria-label="Mobile navigation menu">
                <div class="h-screen overflow-y-auto px-4 py-4 md:px-6 md:py-6">
                    <!-- Modal Header -->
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

                    <!-- Modal Content -->
                    <div class="flex flex-col gap-y-6">
                        <p class="text-xs md:text-sm text-slate-600 font-montserrat text-pretty">
                            eSIM solutions offering seamless digital cellular connectivity for international travelers. Instantly access local networks across multiple countries without the hassle of physical SIM cards or high roaming fees. Simplify cross-border communication with flexible, cost-efficient connectivity.
                        </p>
                        
                        <!-- First Divider -->
                        <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>
                        
                        <nav class="flex flex-col gap-y-6 mb-11 md:mb-12">
                            <a href="https://portal.whoopgo.com/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">Destinations</a>
                            <a href="https://www.whoopgo.com/how-to/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">How to Use</a>
                            <a href="https://portal.whoopgo.com/esim/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">FAQ</a>
                            <a href="https://portal.whoopgo.com/contact/" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat">Contact Us</a>
                        </nav>

                        <!-- Second Divider -->
                        <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>

                        <a href="https://www.whoopgo.com/partners/" 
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




<section 
data-section-name="whoopgo-howtowork-connectivity"
  class="relative" 
  style="
    background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howtoworkbg1.svg'); 
    background-position: center; 
    height: 560px;
  "
  role="banner"
  aria-label="Hero section">

<div class="absolute inset-0 flex items-center">
  <div class="w-full">
   
     <h2 class="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold font-montserrat text-center px-2 md:px-7 lg:px-0">
         Whoop Go, <span style="color:#E16D38;">easy</span> to use, built to <span style="color:#E16D38;">perform</span>!
        </h2>
  </div>
</div>

</section>


   
    <section data-section-name="whoopgo-howtowork-howdoesitwork" class="py-16 md:py-20" style="background-color: #3376B7;" role="region" aria-label="How does it work">
        <!-- Top Text --> 
        <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">How does this work? How To <span style="color:#FF864F;">Get Connected</span></h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Whoop Go makes data easy with our inexpensive online <span style="color:#FF864F;">e</span>SIMs</p>
        </div>

        <!-- Cards Grid -->
        <div class="container mx-auto px-4 md:px-8 lg:px-16">
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mx-auto md:justify-items-center" role="list">
                <!-- Pick Your Country / Data Plan Card -->
                <div class="flex flex-col w-full" role="listitem" aria-label="Pick your country and data plan">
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
                <div class="flex flex-col w-full" role="listitem" aria-label="Install your eSIM">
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
                <div class="flex flex-col w-full text-center" role="listitem" aria-label="Activate your plan">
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
                <a href="https://portal.whoopgo.com/" class="inline-block px-6 py-4 md:px-12 md:py-4 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat" style="background-color:#E16D38;"
                role="button"
                aria-label="Get started with Whoop Go">
                    Ready to Take Off?
                </a>
            </div>
        </div>
    </section>


<section class="grid md:grid-cols-2 grid-cols-1 gap-8 py-0 " data-section-name="whoopgo-howtowork-needhelp" role="region" aria-label="Need help section">
  <!-- Left content -->
  <div class=" p-4 lg:p-16 md:p-12 lg:space-y-8 md:space-y-4 space-y-2 my-auto order-2 md:order-1">
    <h2 class="text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold">
      Need Help?
    </h2>
    
    <p class="text-xl  md:text-xl lg:text-2xl font-montserrat" style="color:#E47543;">
      Whoop has you covered.
    </p>

    <div class="">
      <p class="font-montserrat text-lg">Give us a call at</p>
      <p class="lg:text-3xl  md:text-2xl text-2xl font-extrabold font-montserrat underline">888-300-4058</p>
    </div>

    <div class="">
      <p class="font-montserrat text-xl">Or Email Us</p>
      <a href="mailto:Help@WhoopGo.com" class="lg:text-3xl md:text-2xl text-2xl font-bold font-montserrat underline">
        help@whoopgo.com
      </a>
    </div>
  </div>

  <!-- Right image -->
  <div class="relative h-full order-1 md:order-2">
    <img 
      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/phoneandemail.svg" 
      alt="Customer service representative" 
      class="w-full h-full object-cover template-image"
    />
  </div>
</section>


   
    <section class="py-16" style="background-color: #E47543;" data-section-name="whoopgo-howtowork-region" role="region" aria-label="Regional data plans">
        <!-- Top Text -->
        <div class="mx-auto max-w-screen-sm text-center text-white mb-8 px-4 md:px-8 lg:px-0">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-4 font-montserrat">Need Data for <span style="color:#3376B7;">More than One</span> Region?</h2>
            <p class="text-lg md:text-2xl font-semibold font-montserrat">Just click one of the links below to get started:</p>
        </div>

        <!-- Cards Grid -->
        <div class="container mx-auto px-4 md:px-8 lg:px-16">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-16 lg:gap-8 mx-auto md:justify-items-center">
                <!-- North America Card -->
                <div class="flex flex-col w-full" role="listitem" aria-label="North America">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-na.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-na.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-na.jpg" 
                             alt="North America" 
                             class="w-full h-56 object-cover rounded-t-lg">
                    </picture>
                    
                    <!-- Text Content -->
                    <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
                        <a href="https://portal.whoopgo.com/plan/north-america" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
                            <h3 class="text-white text-2xl font-extrabold mb-2 font-montserrat hover:underline">North America</h3>
                        </a>
                        <ul class="text-white mb-4 space-y-1 text-lg font-medium font-montserrat">
                            <li>1 GB <span class="font-bold font-montserrat">$4.99</span></li>
                            <li>3 GB <span class="font-bold font-montserrat">$12.49</span></li>
                            <li>5 GB <span class="font-bold font-montserrat">$18.49</span></li>
                            <li>10 GB <span class="font-bold font-montserrat">$25.49</span></li>
                        </ul>
                        
                        <!-- Toggle Container -->
                        <div class="relative">
                            <input type="checkbox" id="toggle-na" class="hidden peer" aria-label="Toggle North America details">
                            <label for="toggle-na" class="flex justify-between items-center text-white cursor-pointer" aria-label="Show included countries">
                                <span class="text-lg font-extrabold font-montserrat">Included</span>
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-plusIcon.svg" 
                                     alt="Toggle" 
                                     class="w-6 h-6 transition-transform peer-checked:rotate-45 template-image">
                            </label>
                            <!-- Hidden Content -->
                            <div class="hidden peer-checked:block mt-2 text-white space-y-1">
                                <p class="text-base font-medium font-montserrat">Canada, United States of America</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- European Union Card -->
                <div class="flex flex-col w-full" role="listitem" aria-label="European Union">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-eu.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-eu.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-eu.jpg" 
                             alt="European Union" 
                             class="w-full h-56 object-cover rounded-t-lg">
                    </picture>
                    
                    <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
                        <a href="https://portal.whoopgo.com/" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
                            <h3 class="text-white text-2xl font-extrabold mb-2 font-montserrat hover:underline">European Union</h3>
                        </a>
                        <ul class="text-white mb-4 space-y-1 text-lg font-medium font-montserrat">
                            <li>1 GB <span class="font-bold font-montserrat">$4.99</span></li>
                            <li>3 GB <span class="font-bold font-montserrat">$12.49</span></li>
                            <li>5 GB <span class="font-bold font-montserrat">$18.49</span></li>
                            <li>10 GB <span class="font-bold font-montserrat">$25.49</span></li>
                        </ul>      
                        
                        <div class="relative">
                            <input type="checkbox" id="toggle-eu" class="hidden peer" aria-label="Toggle European Union details">
                            <label for="toggle-eu" class="flex justify-between items-center text-white cursor-pointer" aria-label="Show included countries">
                                <span class="text-lg font-extrabold font-montserrat">Included</span>
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-plusIcon.svg" 
                                     alt="Toggle" 
                                     class="w-6 h-6 transition-transform peer-checked:rotate-45 template-image">
                            </label>
                            <div class="hidden peer-checked:block mt-2 text-white space-y-1">
                                <p class="text-base font-medium font-montserrat">Albania, Andorra, Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Montenegro, Netherlands, North Macedonia, Norway, Poland, Portugal, Romania, Serbia, Slovakia, Slovenia, Spain, Sweden, Switzerland, Turkey, Ukraine, United Kingdom</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Asia Card -->
                <div class="flex flex-col w-full" role="listitem" aria-label="Asia">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-as.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-as.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-as.jpg" 
                             alt="Asia" 
                             class="w-full h-56 object-cover rounded-t-lg">
                    </picture>
                    
                    <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
                        <a href="https://portal.whoopgo.com/plan/asia" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
                            <h3 class="text-white text-2xl font-extrabold mb-2 font-montserrat hover:underline">Asia</h3>
                        </a>
                        <ul class="text-white mb-4 space-y-1 text-lg font-medium font-montserrat">
                            <li>1 GB <span class="font-bold font-montserrat">$4.99</span></li>
                            <li>3 GB <span class="font-bold font-montserrat">$12.49</span></li>
                            <li>5 GB <span class="font-bold font-montserrat">$18.49</span></li>
                            <li>10 GB <span class="font-bold font-montserrat">$25.49</span></li>
                        </ul>
                        
                        <div class="relative">
                            <input type="checkbox" id="toggle-asia" class="hidden peer" aria-label="Toggle Asia details">
                            <label for="toggle-asia" class="flex justify-between items-center text-white cursor-pointer" aria-label="Show included countries">
                                <span class="text-lg font-extrabold font-montserrat">Included</span>
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-plusIcon.svg" 
                                     alt="Toggle" 
                                     class="w-6 h-6 transition-transform peer-checked:rotate-45 template-image">
                            </label>
                            <div class="hidden peer-checked:block mt-2 text-white space-y-1">
                                <p class="text-base font-medium font-montserrat">Armenia, Azerbaijan, Bangladesh, China, Georgia, Hong Kong, India, Indonesia, Japan, Kazakhstan, Kyrgyzstan, Malaysia, Pakistan, Philippines, Singapore, South Korea, Sri Lanka, Taiwan, Thailand, Uzbekistan</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Latin America Card -->
                <div class="flex flex-col w-full" role="listitem" aria-label="Latin America">
                    <picture>
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-latam.webp" type="image/webp">
                        <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-latam.jpg" type="image/jpeg">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-latam.jpg" 
                             alt="Latin America" 
                             class="w-full h-56 object-cover rounded-t-lg">
                    </picture>
                    
                    <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
                         <a href="https://portal.whoopgo.com/plan/latin-america" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
                            <h3 class="text-white text-2xl font-extrabold mb-2 font-montserrat hover:underline">Latin America</h3>
                        </a>
                        <ul class="text-white mb-4 space-y-1 text-lg font-medium font-montserrat">
                            <li>1 GB <span class="font-bold font-montserrat">$8.99</span></li>
                            <li>3 GB <span class="font-bold font-montserrat">$19.99</span></li>
                            <li>5 GB <span class="font-bold font-montserrat">$32.49</span></li>
                            <li>10 GB <span class="font-bold font-montserrat">$59.99</span></li>
                        </ul>
                        
                        <div class="relative">
                            <input type="checkbox" id="toggle-la" class="hidden peer" aria-label="Toggle Latin America details">
                            <label for="toggle-la" class="flex justify-between items-center text-white cursor-pointer" aria-label="Show included countries">
                                <span class="text-lg font-extrabold font-montserrat">Included</span>
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-plusIcon.svg" 
                                     alt="Toggle" 
                                     class="w-6 h-6 transition-transform peer-checked:rotate-45 template-image">
                            </label>
                            <div class="hidden peer-checked:block mt-2 text-white space-y-1">
                                <p class="text-base font-medium font-montserrat">Argentina, Bolivia, Brazil, Colombia, Costa Rica, El Salvador, Guatemala, Mexico, Nicaragua, Paraguay, Peru, Uruguay</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Text -->
            <div class="text-center mt-10">
                <p class="text-white text-lg md:text-2xl font-semibold md:font-extrabold mb-4 font-montserrat">Want to go somewhere else?</p>
                <a href="https://portal.whoopgo.com/" class="inline-block px-6 py-4 md:px-12 md:py-4 bg-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat" style="color:#E47543;">
                    Check out our destinations
                </a>
            </div>
        </div>
    </section>

    
 
<footer class="px-4 pt-9 pb-7 md:px-8 md:pt-9 md:pb-11 lg:py-10 lg:ps-14 lg:pe-0" data-section-name="whoopgo-howtowork-footer" role="contentinfo">
        <div class="flex flex-row justify-start gap-x-4 md:gap-x-5 lg:gap-x-6">
            <!-- Left Column: Logo and Payment Methods -->
            <div class="flex flex-col h-full justify-between gap-y-16">
                <a href="https://www.whoopgo.com/">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg" 
                         alt="Whoop Go!" 
                         class="h-4 md:h-14 lg:max-h-14 w-14 md:w-44 lg:max-w-44 template-image">
                </a>
    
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
  `,
  attributes: { class: 'fa fa-file-o' }
}
