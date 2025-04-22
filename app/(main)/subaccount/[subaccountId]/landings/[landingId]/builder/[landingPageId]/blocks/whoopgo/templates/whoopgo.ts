import { WhoopGoTemplate } from '../types'

export const websiteTemplate: WhoopGoTemplate = {
    id: 'whoopgo-home',
    label: 'Home Page',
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

<section class="relative w-full min-h-screen overflow-hidden" style="height: 800px;"
    data-section-name="whoopgo-home-hero"
    data-is-section="true"
    data-section-type="whoopgo">

    <div class="flex flex-col lg:flex-row h-full">

        <!-- Left Text -->
        <div class="w-full lg:w-1/2 order-1 lg:h-full flex items-center relative" style="height: 800px;">
            <div class="w-full px-5 md:px-14 lg:pl-20 lg:pr-12">

                <h1 id="dynamic-title"
                    class="font-extrabold text-3xl md:text-4xl lg:text-6xl mb-5 md:mb-8 lg:mb-6 font-montserrat"
                    style="width: 104%">
                    Visual evidence is essential to support any claim.
                </h1>

                <p id="dynamic-subtitle" class="text-base md:text-2xl mb-9 md:mb-20 lg:mb-8 font-montserrat">
                    Connect. Communicate. Collaborate. Share. Engage with your audience effectively.
                </p>

                <!-- Swiper Nav Buttons -->
                <div class="absolute left-8 lg:left-16 bottom-20 lg:bottom-26 flex items-center gap-x-4 swipper-tab-wrapper">
                    <div class="swiper-button-next !static !w-12 !h-12 lg:!w-14 lg:!h-14 !m-0 rounded-full bg-black/50 hover:bg-[#E16D38]/80 transition-colors bottom-8 left-20"
                        style="color: #E16D38;"></div>
                    <div class="swiper-button-prev !static !w-12 !h-12 lg:!w-14 lg:!h-14 !m-0 after:!text-lg rounded-full bg-black/50 hover:bg-[#E16D38]/80 transition-colors bottom-8 md:left-6"
                        style="color: #E16D38; width: 24px; height: 24px;"></div>
                </div>
            </div>
        </div>

        <!-- Right Swiper Column -->
        <div class="w-full lg:w-1/2 order-2 lg:h-full relative overflow-hidden" style="height: 800px;">
            <div class="absolute inset-0">
                <div data-gjs-type="swiper-container" class="!w-full h-full">
                    <div class="swiper-wrapper h-full">

                        <!-- Slide 1 -->
                        <div class="swiper-slide relative" style="background: linear-gradient(180deg, #B3CDE0 0%, #E8D4A8 100%);">
                            <picture class="w-full h-full flex items-center justify-center">
                                <source
                                    srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide1.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide1.jpg"
                                    alt="Slide 1"
                                    class="w-full h-full object-cover md:whoopgo-slide-img"
                                    style="object-fit: cover;">
                            </picture>
                        </div>

                        <!-- Slide 2 -->
                        <div class="swiper-slide relative" style="background: linear-gradient(180deg, #1A252F 0%, #2E4057 100%);">
                            <picture class="w-full h-full flex items-center justify-center">
                                <source
                                    srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide2.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide2.jpg"
                                    alt="Slide 2"
                                    class="w-full h-full object-cover md:whoopgo-slide-img"
                                    style="object-fit: cover;">
                            </picture>
                        </div>

                        <!-- Slide 3 -->
                        <div class="swiper-slide relative" style="background: linear-gradient(to right, #D9BFA3 0%, #88B3AD 50%, #D9BFA3 100%);">
                            <picture class="w-full h-full flex items-center justify-center">
                                <source
                                    srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide3.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide3.jpg"
                                    alt="Slide 3"
                                    class="w-full h-full object-cover md:whoopgo-slide-img"
                                    style="object-fit: cover;">
                            </picture>
                        </div>

                        <!-- Slide 4 -->
                        <div class="swiper-slide relative" style="background: linear-gradient(180deg, #FFFFFF 0%, #A9B7A2 100%);">
                            <picture class="w-full h-full flex items-center justify-center">
                                <source
                                    srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide4.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide4.jpg"
                                    alt="Slide 4"
                                    class="w-full h-full object-cover md:whoopgo-slide-img"
                                    style="object-fit: cover;">
                            </picture>
                        </div>

                        <!-- Slide 5 -->
                        <div class="swiper-slide relative" style="background: linear-gradient(180deg, #F5E8C7 0%, #A68A64 100%);">
                            <picture class="w-full h-full flex items-center justify-center">
                                <source
                                    srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide5.webp">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeSlide5.jpg"
                                    alt="Slide 5"
                                    class="w-full h-full object-cover md:whoopgo-slide-img"
                                    style="object-fit: cover;">
                            </picture>
                        </div>

                    </div>
                </div>
            </div>
        </div>

    </div>
</section>

<section class="py-16 md:py-20" style="background-color: #E47543;"
    data-section-name="whoopgo-home-destinations"
    data-is-section="true"
    data-section-type="whoopgo">

    <!-- Top Text -->
    <div class="mx-auto max-w-screen-sm text-center text-white mb-12 px-4 md:px-8 lg:px-0">
        <h2 class="text-4xl md:text-5xl font-extrabold mb-2 font-montserrat">Data for every destination!</h2>
        <p class="text-lg md:text-2xl font-semibold font-montserrat">Check out data plans for 174+ countries</p>
    </div>

    <div class="container mx-auto px-4 md:px-8 lg:px-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">

            <!-- Destination Card -->
            <a href="#" target="_blank"
                class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-usa.svg"
                            alt="US Flag"
                            class="w-13 h-7 mr-3 template-image"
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

            <!-- France -->
            <a href="#" target="_blank"
                class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-fr.svg"
                            alt="France Flag"
                            class="w-13 h-7 mr-3 template-image"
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

            <!-- Japan -->
            <a href="#" target="_blank"
                class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-jp.svg"
                            alt="Japan Flag"
                            class="w-13 h-7 mr-3 template-image"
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

            <!-- Canada -->
            <a href="#" target="_blank"
                class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-ca.svg"
                            alt="Canada Flag"
                            class="w-13 h-7 mr-3 template-image"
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

            <!-- Mexico -->
            <a href="#" target="_blank"
                class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-mx.svg"
                            alt="Mexico Flag"
                            class="w-13 h-7 mr-3 template-image"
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

            <!-- United Kingdom -->
            <a href="#" target="_blank"
                class="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow flex-1">
                <div class="flex items-start">
                    <div class="flex flex-start">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/flag-uk.svg"
                            alt="UK Flag"
                            class="w-13 h-7 mr-3 template-image"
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

        <!-- CTA Button -->
        <div class="text-center mt-10">
            <a href="#"
                class="inline-block px-6 py-4 md:px-12 md:py-3 text-white rounded-full text-base md:text-lg font-bold hover:bg-gray-100 transition-colors font-montserrat bg-white"
                style="color:#AA4D23;" aria-label="View more destinations">
                More destinations
            </a>
        </div>
    </div>
</section>

<section class="w-full"
    data-section-name="whoopgo-home-esimple"
    data-is-section="true"
    data-section-type="whoopgo">

    <!-- First Row -->
    <div class="flex flex-col md:flex-row">
        <!-- Image Left -->
        <div class="w-full md:w-1/2 order-1 relative">
            <picture class="block w-full h-full sm:object-cover">
                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeFeatures1.webp"
                    type="image/webp">
                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeFeatures1.jpg"
                    type="image/jpeg">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeFeatures1.jpg"
                    alt="Airplane window view"
                    class="w-full h-full template-image"
                    width="720"
                    height="676"
                    loading="lazy"
                    style="min-height: 375px; max-height: 676px;"
                    aria-hidden="true">
            </picture>
        </div>

        <!-- Text Right -->
        <div class="w-full md:w-1/2 flex items-center justify-center order-4 md:order-1"
            style="max-height: 676px;">
            <div class="w-full max-w-xl mt-8 mb-16 mx-4 md:my-9 md:mx-8 lg:mx-16 lg:my-36">
                <h2 class="text-4xl lg:text-5xl font-extrabold mb-2 font-montserrat">
                    Never heard of a Universal Product?
                </h2>
                <p class="text-lg md:text-2xl font-semibold mb-6 font-montserrat" style="color: #3276B6;">
                    You and everyone else.
                </p>
                <p class="text-base lg:text-lg mb-10 font-montserrat">
                    Universal products represent the future of seamless connectivity. They function like
                    traditional devices, ensuring you stay connected, but they are entirely digital, providing
                    online access whenever and wherever you need it.<br><br>
                    Simple and user-friendly, these products integrate effortlessly with your existing mobile
                    plan, allowing you to tap into networks across 174+ countries, keeping you linked to the
                    world no matter where your travels take you.
                </p>
                <a href="#" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center justify-center px-6 py-4 md:px-12 md:py-4 text-white font-bold text-base lg:text-lg rounded-full hover:bg-blue-700 transition font-montserrat"
                    style="background-color: #3276B6;" aria-label="View destinations">
                    Where can Product take you?
                </a>
            </div>
        </div>
    </div>

    <!-- Second Row -->
    <div class="flex flex-col md:flex-row">
        <!-- Text Left -->
        <div class="w-full md:w-1/2 flex items-center justify-center order-4 md:order-1"
            style="max-height: 676px;">
            <div class="w-full max-w-xl mt-8 mb-16 mx-4 md:my-9 md:mx-8 lg:mx-16 lg:my-36">
                <h2 class="text-4xl lg:text-5xl font-extrabold mb-6 font-montserrat">
                    <span style="color: #E16D38">Talk, Text, Chat, Post –</span> Product makes it all possible!
                </h2>
                <ul class="space-y-4 text-base lg:text-lg mb-10 font-montserrat">
                    <li class="flex items-start gap-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg"
                            alt="Check mark" class="w-6 h-6 mt-1 template-image" aria-hidden="true">
                        <span class="text-base md:text-lg text-slate-700 font-montserrat">
                            Affordable data for <span class="font-semibold font-montserrat">anywhere you travel</span>;
                        </span>
                    </li>
                    <li class="flex items-start gap-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg"
                            alt="Check mark" class="w-6 h-6 mt-1 template-image" aria-hidden="true">
                        <span class="text-base md:text-lg text-slate-700 font-montserrat">
                            For instant data that works with <span class="font-semibold font-montserrat">any device & home plan</span>;
                        </span>
                    </li>
                    <li class="flex items-start gap-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg"
                            alt="Check mark" class="w-6 h-6 mt-1 template-image" aria-hidden="true">
                        <span class="text-base md:text-lg text-slate-700 font-montserrat">
                            <span class="font-semibold font-montserrat">Easy to install</span>, user-friendly website;
                        </span>
                    </li>
                    <li class="flex items-start gap-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg"
                            alt="Check mark" class="w-6 h-6 mt-1 template-image" aria-hidden="true">
                        <span class="text-base md:text-lg text-slate-700 font-montserrat">
                            Access in <span class="font-semibold font-montserrat">174+ Countries</span>;
                        </span>
                    </li>
                    <li class="flex items-start gap-4">
                        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/esimple-checkmark-circle.svg"
                            alt="Check mark" class="w-6 h-6 mt-1 template-image" aria-hidden="true">
                        <span class="text-base md:text-lg text-slate-700 font-montserrat">
                            <span class="font-semibold font-montserrat">Talk, Text, Chat, Post</span> – Product makes it all possible!
                        </span>
                    </li>
                </ul>
                <a href="#" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center justify-center px-6 py-4 md:px-12 md:py-4 text-white font-bold text-base lg:text-lg rounded-full hover:bg-blue-700 transition font-montserrat"
                    style="background-color: #E16D38;" aria-label="Get started">
                    Get Started
                </a>
            </div>
        </div>

        <!-- Image Right -->
        <div class="w-full md:w-1/2 order-3 md:order-2 relative">
            <picture class="block w-full h-full sm:object-cover">
                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeFeatures2.webp"
                    type="image/webp">
                <source srcset="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeFeatures2.jpg"
                    type="image/jpeg">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//HomeFeatures2.jpg"
                    alt="Girls taking selfie"
                    class="w-full h-full template-image"
                    width="720"
                    height="676"
                    loading="lazy"
                    style="min-height: 375px; max-height: 676px;"
                    aria-hidden="true">
            </picture>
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

<style>
@media (min-width: 768px) and (max-width: 1023px) {
  .md\\:whoopgo-slide-img {
    object-fit: contain !important;
    max-height: 100% !important;
    width: auto !important;
  }
}
</style>
    `,
    attributes: { class: 'fa fa-file-o' }
}