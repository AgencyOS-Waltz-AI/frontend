import { WhoopGoTemplate } from '../types'

export const partnerTemplate: WhoopGoTemplate = {
  id: 'whoopgo-partners',
  label: 'Partners Page',
  category: 'Templates',
  metadata: {
    name: 'WhoopGo Complete Website',
    description: 'A full-featured website template with all necessary sections',
    version: '1.0.0'
  },
  content: `

  
<style>
    form{
        border-radius: 0 !important;
        border: none !important;
        box-shadow: none !important;
    }
    form input{
        background-color: #fff !important;
    }
</style>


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


<section data-section-name="whoopgo-partners-connectivity" class="relative " style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartenersConnectivity.svg');  background-size: cover; background-position:center ; height:560px;">

<div class="absolute inset-0 flex items-center">
  <div class="w-full ">
    <div class="container mx-auto md:px-0 sm:px-8">
     <h2 class="lg:text-6xl md:text-4xl text-3xl text-white font-extrabold font-montserrat text-center">
         Connectivity for Customers 
      </h2>
    
    </div>
  </div>
</div>

</section>



<section data-section-name="whoopgo-partners-section" class="lg:py-16 md:py-8 py-8" style="background:#E47543;">
  <div class="container mx-auto lg:px-32 px-4">
    <p class="text-white text-center text-base md:text-2xl  mx-auto font-montserrat leading-relaxed" >
      Our cutting-edge platform delivers a flexible solution that empowers businesses to launch their own branded roaming services. Leveraging our powerful backend system, smooth API connections, and wide-ranging global alliances, companies can roll out distinctive global data roaming options that set them apart in a competitive landscape.
    </p>
  </div>
</section>
  





      


 <section data-section-name="whoopgo-partners-esim" class="relative " style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersHero2.jpg'); background-size: cover; background-position:center; height:560px;">

  <!-- Orange Banner with Text -->
  <div class="absolute inset-0 flex items-center">
    <div class="w-full py-14 " style="background-color:rgba(225, 109, 56, 0.80); ">
      <div class="container mx-auto md:px-16 lg:max-w-4xl   ">
        <h2 class="lg:text-5xl md:text-4xl text-2xl text-white font-medium  text-center font-montserrat">
          Travel enthusiasts are projected to increase by 440% worldwide in five years.
        </h2>
      
      </div>
    </div>
  </div>

</section>









     
 


<section data-section-name="whoopgo-partners-easysection" class="grid grid-cols-1 lg:grid-cols-2 gap-8 py-0">
  <!-- Left content -->
  <div class=" md:mt-16 p-6 space-y-8 order-2 md:order-1">
    <h2 class="text-2xl lg:text-5xl font-montserrat font-bold" >
      Product Makes It <span class="text-[#E16D38]" style="color:rgba(225, 109, 56, 1);">Easy</span>:
    </h2>

    <ul class="space-y-6">
      <li class="flex items-start gap-3">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/checkmark-circle%201.svg" 
          alt="" 
          class="w-6 h-6  template-image"
        />
        <span class="font-montserrat" >
          White-label & reseller partnerships to <span class="font-bold">boost revenue</span>;
        </span>
      </li>

      <li class="flex items-start gap-3">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/checkmark-circle%201.svg" 
          alt="" 
          class="w-6 h-6  template-image"
        />
        <span class="font-montserrat" >
          Solutions in <span class="font-bold">174+ countries</span> on the best local networks;
        </span>
      </li>

      <li class="flex items-start gap-3">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/checkmark-circle%201.svg" 
          alt="" 
          class="w-6 h-6  template-image"
        />
        <span class="font-montserrat" >
          Increased stickiness & <span class="font-bold">value for your customers</span>;
        </span>
      </li>

      <li class="flex items-start gap-3">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/checkmark-circle%201.svg" 
          alt="" 
          class="w-6 h-6  template-image"
        />
        <span class="font-montserrat" >
          Geo-fencing technology to <span class="font-bold">automate offers & connect customers</span> when they enter new regions;
        </span>
      </li>

      <li class="flex items-start gap-3">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/checkmark-circle%201.svg" 
          alt="" 
          class="w-6 h-6  template-image"
        />
        <span class="font-montserrat" >
          Stress free integration & <span class="font-bold">excellent customer service</span>.
        </span>
      </li>
    </ul>


<a href="#">
  <button 
    class=" text-white px-8 py-3 rounded-full text-xl mt-5 font-montserrat" 
    style="background:#3276B6;">
    Tell Me More
  </button>

</a>
    
  </div>

  <!-- Right image -->
  <div class="relative h-full order-1 md:order-2">
   <img 
    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersProduct.svg" 
    alt="Tourist taking photo" 
    class="hidden lg:block w-full h-full object-cover template-image"
  />
  
 
  <img 
    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersProduct.svg" 
    alt="Tourist taking photo" 
    class="block lg:hidden w-full h-full object-cover template-image"
  />
  </div>
</section>











<section data-section-name="whoopgo-partners-by2025" class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersHero3.png');background-size: cover; background-position:center ; height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full   py-14 " style="background-color:rgba(225, 109, 56, 0.8); ">
    <div class="container mx-auto md:px-6 lg:max-w-4xl">
     <h2 class="lg:text-5xl md:text-4xl text-2xl text-white font-medium font-montserrat text-center" >
         By<span class="font-extrabold"> 2025</span> the market will be
         valued at <span class="font-extrabold">$10.8B</span> 
        </h2>
    
    </div>
  </div>
</div>

</section>









<section data-section-name="whoopgo-partners-cards" class="py-20" style="background: #3376B7;">
  <div class="container mx-auto px-4">
  

    <div class="text-center mb-8">
      <h2 class="text-white lg:text-5xl md:text-3xl text-2xl mb-4 font-extrabold  font-montserrat" >
        Product!<br/>
        Partnership Made Easy
      </h2>
      <p class="text-white text-lg max-w-4xl mx-auto font-montserrat ">
        Our goal is to ensure success for everyone involved with Product. We provide various partnership options that enhance value for your customers and create new revenue opportunities for your business.
      </p>
    </div>


    <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-white mb-12">
     
      <div class="flex flex-col items-center space-y-4">
        <div class="">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/white_label.svg" 
            alt="API" 
            class="w-16 h-16"
          />
        </div>
        <h3 class="text-2xl font-montserrat font-semibold ">White-Label API Partnership</h3>
        <p class="font-montserrat">
          If you have a customer base and wish to offer Products under your own brand or in collaboration with us.
        </p>
      </div>

     
      <div class="flex flex-col items-center space-y-4">
        <div class="">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/distributer.svg" 
            alt="Store" 
            class="w-16 h-16"
          />
        </div>
        <h3 class="text-2xl font-montserrat font-semibold ">Distributor</h3>
        <p class="font-montserrat">
          If you aim to resell our products through your business while utilizing the Product brand.
        </p>
      </div>

     
      <div class="flex flex-col items-center space-y-4">
        <div class="">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/businessgo.svg" 
            alt="Business" 
            class="w-16 h-16"
          />
        </div>
        <h3 class="text-2xl font-montserrat font-semibold ">Product for Business</h3>
        <p class="font-montserrat">
          Keep your team connected on the go with flexible volume plans that suit your needs.
        </p>
      </div>
    </div>

   
    <div class="text-center">
      <a href="#" class="inline-block">
  <button class="text-white px-12 py-3 rounded-full text-xl font-extrabold font-montserrat" style="background:#E16D38;">
    Let's Talk
  </button>
</a>
    </div>
  </div>
</section>









<section data-section-name="whoopgo-partners-reason" class="relative bg-cover " style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//PartnersTopReasons.jpg'); background-size: cover; background-position:center ; height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full  lg:py-14 md:py-24 py-14 " style="background-color:rgba(225, 109, 56, 0.8); ">
    <div class="container mx-auto md:px-16 lg:max-w-5xl">
      <h2 class="lg:text-5xl md:text-4xl text-2xl  font-montserrat  text-center text-white">
        The top reason travelers choose TripSaver? To cut costs!
      </h2>
    
    </div>
  </div>
</div>

</section>










<section data-section-name="whoopgo-partners-dataforeverydestination" class="grid grid-cols-1 lg:grid-cols-2 w-full">

  <div class="lg:p-20 p-5 md:p-10 flex items-center justify-center" style="background-color:rgba(238, 240, 237, 1);">
    <h2 class="md:text-4xl lg:text-5xl text-2xl font-extrabold font-montserrat">
          Data for Every
          Destination. <span style="color:rgba(225, 109, 56, 1);">Partner
          with Product Today</span>
        </h2>
  </div>


  <div class="lg:p-20 md:p-10 p-6" style="background-color:rgba(50, 118, 182, 1);">
    <form class="space-y-6" 
          role="form" 
          aria-label="Partner contact form"
          type="Contact_Us" 
          name="partner contact us">
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          name="first_name"
          type="text" 
          placeholder="First Name" 
          aria-label="First Name"
          required
          class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
        />
        <input
          name="last_name" 
          type="text" 
          placeholder="Last Name" 
          aria-label="Last Name"
          required
          class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
        />
      </div>

     
      <input 
        name="company_name"
        type="text" 
        placeholder="Company name" 
        aria-label="Company name"
        required
        class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
      />

     
      <input 
        name="email"
        type="email" 
        placeholder="Email" 
        aria-label="Email address"
        required
        class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
      />

    
      <input 
        name="phone_number"
        type="tel" 
        placeholder="Phone Number" 
        aria-label="Phone number"
        required
        class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
      />

      
      <button 
        type="submit" 
        class="w-full py-3 px-4 rounded-full text-white text-xl"
        aria-label="Submit contact form"
        style="background-color: #E16D38;"
      >
        Let's Talk
      </button>
    </form>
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