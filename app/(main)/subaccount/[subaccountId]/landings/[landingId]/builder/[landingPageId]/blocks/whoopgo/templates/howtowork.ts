import { WhoopGoTemplate } from '../types'

export const howtoworkTemplate: WhoopGoTemplate = {
  id: 'whoopgo-howtowork',
  label: 'How To Work Page',
  category: 'Templates',
  metadata: {
    name: 'WhoopGo Complete Website',
    description: 'A full-featured website template with all necessary sections',
    version: '1.0.0'
  },
  content: `

<head>
    <title attribute-for-section="true" >Whoop Go</title>
        <meta attribute-for-section="true" name="description" content="Stay connected worldwide with Waltz AI's international Product service. Enjoy seamless mobile data in multiple countries with affordable plans and reliable coverage. Travel smarter with Waltz AI!">
        <link attribute-for-section="true" rel="shortcut icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFaviconDesktop.ico" type="image/png">
        <link attribute-for-section="true" rel="apple-touch-icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//Waltz-apple-touch-icon.png">
        <link rel="icon" type="image/svg+xml" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFaviconNew.svg" />
</head>

<nav class="w-full bg-white border-b border-gray-100" 
    data-section-name="whoopgo-home-nav"  
    data-is-section="true"
    data-section-type="whoopgo" 
    role="navigation" 
    aria-label="Main navigation">

    <div class="mx-auto px-4 md:px-12 lg:px-14">
        <!-- Hidden checkbox for hamburger menu toggle -->
        <input type="checkbox" id="nav-toggle" class="hidden peer">

        <!-- Hidden checkbox for desktop language dropdown toggle -->
        <input type="checkbox" id="lang-toggle-desktop" class="hidden peer/lang-desktop">

        <!-- Hidden checkbox for mobile language dropdown toggle -->
        <input type="checkbox" id="lang-toggle-mobile" class="hidden peer/lang-mobile">

        <div class="flex items-center h-16 md:h-20">
            <!-- Mobile Menu Button -->
            <label for="nav-toggle" class="lg:hidden cursor-pointer" aria-label="Toggle navigation menu">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-hamburger-menu.svg"
                    alt="Menu"
                    class="w-8 h-8 template-image"
                    aria-hidden="true">
            </label>

            <!-- Logo -->
            <a href="#" class="flex-shrink-0 mx-auto lg:mx-0">
                <picture>
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFavicon.svg"
                        media="(min-width: 1024px)"
                        class="w-44 h-14 min-w-44 min-h-14 template-image">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFavicon.svg"
                        media="(min-width: 0px)"
                        class="w-28 h-8 min-w-28 min-h-8 template-image">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFavicon.svg"
                        alt="Whoop Go"
                        class="w-28 h-8 md:w-44 md:h-14 min-w-28 min-h-8 md:min-w-44 md:min-h-14 template-image">
                </picture>
            </a>

            <!-- Desktop Navigation Links -->
            <div class="hidden lg:flex flex-1 items-center justify-center">
                <div class="inline-flex items-center gap-x-8">
                    <a href="#" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View Tab 1">Tab 1</a>
                    <a href="#" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View Tab 2">Tab 2</a>
                    <a href="#" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View Tab 3">Tab 3</a>
                    <a href="#" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;" aria-label="View Tab 4">Tab 4</a>
                </div>
            </div>

            <!-- Desktop Contact Button -->
            <div class="hidden lg:flex items-center ml-4">
                <a href="#" class="inline-flex items-center justify-center px-6 py-3 hover:bg-[#2472D1] text-white text-sm rounded-full transition-colors font-montserrat" style="background-color: #3276B6;" aria-label="View Contact us">Contact us</a>
            </div>
        </div>

        <!-- Mobile Sidebar Menu -->
        <div class="fixed inset-y-0 left-0 lg:hidden bg-white w-full md:max-w-md -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 z-50">
            <div class="h-screen overflow-y-auto px-4 py-4 md:px-6 md:py-6">
                <div class="flex items-center justify-between mb-4 md:mb-6">
                    <a href="#">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFavicon.svg" 
                            alt="Company Logo" 
                            class="h-12 w-40 min-h-12 min-w-40 template-image">
                    </a>
                    <label for="nav-toggle" class="cursor-pointer">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-close.svg" 
                            alt="Close menu" 
                            class="w-6 h-6 template-image">
                    </label>
                </div>

                <div class="flex flex-col gap-y-6">
                    <p class="text-xs md:text-sm text-slate-600 font-montserrat text-pretty">
                        Universal Products solutions offering seamless digital cellular connectivity for international travelers. Instantly access local networks across multiple countries without the hassle of physical SIM cards or high roaming fees. Simplify cross-border communication with flexible, cost-efficient connectivity.
                    </p>
                    <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>
                    <div class="flex flex-col gap-y-6 mb-11 md:mb-12">
                        <a href="#" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View Tab 1">Tab 1</a>
                        <a href="#" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View Tab 2">Tab 2</a>
                        <a href="#" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View Tab 3">Tab 3</a>
                        <a href="#" class="text-slate-900 hover:text-[#E16D38] text-sm md:text-base font-semibold font-montserrat" aria-label="View Tab 4">Tab 4</a>
                    </div>
                    <div class="h-px -mx-4 md:-mx-6" style="background-color: #F2F5F9;"></div>
                    <a href="#" class="inline-flex items-center justify-center py-3 text-white text-sm rounded-full hover:bg-[#2472D1] transition-colors font-montserrat" style="background-color: #3276B6;" aria-label="View Contact us">Contact us</a>
                </div>
            </div>
        </div>

        <!-- Overlay for Hamburger Menu -->
        <div class="fixed inset-0 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity duration-300 lg:hidden" style="background-color: rgba(15, 23, 42, 0.60);"></div>
    </div>
</nav>

<section data-section-name="whoopgo-howtowork-connectivity" class="relative" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HowToHero1.svg'); background-position: center; height: 560px;" role="banner" aria-label="Hero section">
    <div class="absolute inset-0 flex items-center">
        <div class="w-full">
            <h2 class="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold font-montserrat text-center px-2 md:px-7 lg:px-0">
                Product, easy to use, built to perform!
            </h2>
        </div>
    </div>
</section>

<section class="py-16 md:py-20" style="background-color: #3376B7;" data-section-name="whoopgo-home-howdoesitwork" data-is-section="true" data-section-type="whoopgo">
    <div class="mx-auto max-w-xl text-center text-white mb-12 px-4 md:px-8 lg:px-0">
        <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">
            How does this work?<br>
            How To <span style="color:#FF864F;">Get Connected</span>
        </h2>
        <p class="text-lg md:text-2xl font-semibold font-montserrat">Product makes data easy with our inexpensive online offers</p>
    </div>

    <div class="container mx-auto px-4 md:px-8 lg:px-16">
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mx-auto md:justify-items-center">
            
            <div class="flex flex-col w-full">
                <picture>
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected1.webp" type="image/webp">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected1.jpg" type="image/jpeg">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected1.jpg" 
                         alt="Pick your plan" 
                         class="w-full h-72 object-cover rounded-t-lg"
                         aria-hidden="true">
                </picture>
                
                <div class="py-6 rounded-b-lg w-full text-center">
                    <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Pick Your Country / Data Plan</h3>
                    <p class="text-base md:text-lg text-white font-normal font-montserrat">Munich for Oktoberfest? Family in Oaxaca? Street Food in Saigon? Whoop has you covered!</p>
                </div>
            </div>

            <div class="flex flex-col w-full">
                <picture>
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected2.webp" type="image/webp">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected2.jpg" type="image/jpeg">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected2.jpg" 
                         alt="Install your eSIM" 
                         class="w-full h-72 object-cover rounded-t-lg"
                         aria-hidden="true">
                </picture>

                <div class="py-6 rounded-b-lg w-full text-center">
                    <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Install your Product</h3>
                    <p class="text-base md:text-lg text-white font-normal font-montserrat">Just get online, follow the easy steps and we'll keep you connected for the rest of your trip</p>
                </div>
            </div>

            <div class="flex flex-col w-full text-center">
                <picture>
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected3.webp" type="image/webp">
                    <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected3.jpg" type="image/jpeg">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeGetConnected3.jpg" 
                         alt="Activate your eSIM" 
                         class="w-full h-72 object-cover rounded-t-lg"
                         aria-hidden="true">
                </picture>

                <div class="py-6 rounded-b-lg w-full text-center">
                    <h3 class="text-white text-2xl font-semibold mb-4 font-montserrat">Activate Your Plan</h3>
                    <p class="text-base md:text-lg text-white font-normal font-montserrat">Upon arrival just flip the switch to turn on instant, stress-free connectivity!</p>
                </div>
            </div>
        </div>

        <div class="text-center mt-10">
            <a href="#" target="_blank" rel="noopener noreferrer" class="inline-block px-6 py-4 md:px-12 md:py-4 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat" style="background-color:#E16D38;" aria-label="Ready to take off">
                Ready to Take Off?
            </a>
        </div>
    </div>
</section>

<section class="grid md:grid-cols-2 grid-cols-1 gap-8 py-0 " data-section-name="whoopgo-howtowork-needhelp" role="region" aria-label="Need help section">
    <!-- Left content -->
    <div class=" p-4 lg:p-16 md:p-12 lg:space-y-8 md:space-y-4 space-y-2 my-auto order-2 md:order-1">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-montserrat font-bold">
            Need Assistance?
        </h2>
    
        <p class="text-xl  md:text-xl lg:text-2xl font-montserrat" style="color:#E47543;">
            Our service has you covered.
        </p>

        <div class="">
            <p class="font-montserrat text-lg">Give us a call at</p>
            <p class="lg:text-3xl  md:text-2xl text-2xl font-extrabold font-montserrat underline">800-555-0199</p>
        </div>

        <div class="">
            <p class="font-montserrat text-xl">Or Email Us</p>
            <a href="mailto:support@OurService.com" class="lg:text-3xl md:text-2xl text-2xl font-bold font-montserrat underline">
                support@OurService.com
            </a>
        </div>
    </div>

    <!-- Right image -->
    <div class="relative h-full order-1 md:order-2">
        <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HowToHero2.svg" 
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
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion1.webp" type="image/webp">
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion1.jpg" type="image/jpeg">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion1.jpg" 
               alt="North America" 
               class="w-full h-auto object-cover rounded-t-lg">
        </picture>
        <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
            <h3 class="text-white text-2xl font-extrabold mb-2 font-montserrat hover:underline">North America</h3>
          </a>
          <ul class="text-white mb-4 space-y-1 text-lg font-medium font-montserrat">
            <li>1 GB <span class="font-bold font-montserrat">$4.99</span></li>
            <li>3 GB <span class="font-bold font-montserrat">$12.49</span></li>
            <li>5 GB <span class="font-bold font-montserrat">$18.49</span></li>
            <li>10 GB <span class="font-bold font-montserrat">$25.49</span></li>
          </ul>
          <div class="relative">
            <input type="checkbox" id="toggle-na" class="hidden peer" aria-label="Toggle North America details">
            <label for="toggle-na" class="flex justify-between items-center text-white cursor-pointer" aria-label="Show included countries">
              <span class="text-lg font-extrabold font-montserrat">Included</span>
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/region-plusIcon.svg" 
                   alt="Toggle" 
                   class="w-6 h-6 transition-transform peer-checked:rotate-45 template-image">
            </label>
            <div class="hidden peer-checked:block mt-2 text-white space-y-1">
              <p class="text-base font-medium font-montserrat">Canada, United States of America</p>
            </div>
          </div>
        </div>
      </div>

      <!-- European Union Card -->
      <div class="flex flex-col w-full" role="listitem" aria-label="European Union">
        <picture>
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion2.webp" type="image/webp">
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion2.jpg" type="image/jpeg">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion2.jpg" 
               alt="European Union" 
               class="w-full h-auto object-cover rounded-t-lg">
        </picture>
        <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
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
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion3.webp" type="image/webp">
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion3.jpg" type="image/jpeg">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion3.jpg" 
               alt="Asia" 
               class="w-full h-auto object-cover rounded-t-lg">
        </picture>
        <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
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
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion4.webp" type="image/webp">
          <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion4.jpg" type="image/jpeg">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersRegion4.jpg" 
               alt="Latin America" 
               class="w-full h-auto object-cover rounded-t-lg">
        </picture>
        <div class="backdrop-blur-sm px-4 py-4 rounded-b-lg w-full" style="background-color: rgba(255, 255, 255, 0.20);">
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Learn more about how WhoopGo works">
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
      <a href="#" class="inline-block px-6 py-4 md:px-12 md:py-4 bg-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat" style="color:#E47543;">
        Check out our destinations
      </a>
    </div>
  </div>
</section>    
 
<footer class="px-4 pt-9 pb-7 md:px-8 md:pt-9 md:pb-11 lg:py-10 lg:ps-14 lg:pe-0"
    data-section-name="whoopgo-home-footer"
    data-is-section="true"
    data-section-type="whoopgo">

    <div class="flex flex-row justify-start gap-x-4 md:gap-x-5 lg:gap-x-6">

        <div class="flex flex-col h-full justify-between gap-y-16">
            <a href="#">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//WaltzFavicon.svg"
                    alt="Company logo"
                    class="h-4 w-14 md:h-14 md:w-44 min-h-4 min-w-14 md:min-h-14 md:min-w-44 template-image"
                    aria-hidden="true">
            </a>

            <div class="hidden lg:flex gap-x-2 w-64 md:w-72 lg:w-80">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p1-apple_Pay.svg"
                    alt="Apple Pay"
                    class="h-6 w-auto template-image" aria-hidden="true">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p2-google-pay.svg"
                    alt="Google Pay"
                    class="h-6 w-auto template-image" aria-hidden="true">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p3-maestro.svg"
                    alt="Maestro"
                    class="h-6 w-auto template-image" aria-hidden="true">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p4-mastercard.svg"
                    alt="Mastercard"
                    class="h-6 w-auto template-image" aria-hidden="true">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p5-amEx.svg"
                    alt="American Express"
                    class="h-6 w-auto template-image" aria-hidden="true">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p6-visa.svg"
                    alt="Visa"
                    class="h-6 w-auto template-image" aria-hidden="true">
            </div>
        </div>

        <div class="grid grid-cols-3 gap-x-3 md:gap-x-5 lg:gap-x-44 lg:mt-4 max-w-full">

            <div class="min-w-0">
                <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                    Popular Destinations
                </h3>
                <nav class="flex flex-col gap-y-2">
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View Mexico plan">Mexico</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View Canada plan">Canada</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View Honduras plan">Honduras</a>
                </nav>
            </div>

            <div class="min-w-0">
                <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                    Getting Started
                </h3>
                <nav class="flex flex-col gap-y-2">
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View first use FAQ">First Use</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View Product information">About Product</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View supported devices">Supported Devices</a>
                </nav>
            </div>

            <div class="min-w-0">
                <h3 class="text-slate-900 text-xs md:text-base font-semibold mb-4 break-words font-montserrat">
                    About Us
                </h3>
                <nav class="flex flex-col gap-y-2">
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="Contact us">Get in touch</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View terms and conditions">Terms and Conditions</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View privacy policy">Privacy Policy</a>
                    <a href="#" class="text-slate-900 hover:text-slate-700 text-xs md:text-sm lg:text-base break-words font-montserrat"
                        aria-label="View cookie policy">Cookie Policy</a>
                </nav>
            </div>

        </div>
    </div>

    <div class="flex lg:hidden gap-x-2 mt-6">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p1-apple_Pay.svg"
            alt="Apple Pay"
            class="h-6 w-auto template-image" aria-hidden="true">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p2-google-pay.svg"
            alt="Google Pay"
            class="h-6 w-auto template-image" aria-hidden="true">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p3-maestro.svg"
            alt="Maestro"
            class="h-6 w-auto template-image" aria-hidden="true">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p4-mastercard.svg"
            alt="Mastercard"
            class="h-6 w-auto template-image" aria-hidden="true">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p5-amEx.svg"
            alt="American Express"
            class="h-6 w-auto template-image" aria-hidden="true">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/p6-visa.svg"
            alt="Visa"
            class="h-6 w-auto template-image" aria-hidden="true">
    </div>
</footer>
  `,
  attributes: { class: 'fa fa-file-o' }
}