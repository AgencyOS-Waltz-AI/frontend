import { WhoopGoTemplate } from '../types'

export const partnerTemplate: WhoopGoTemplate = {
  id: 'whoopgo-partner',
  label: 'whoopGo Partners Page ',
  category: 'WhoopGo',
  metadata: {
    name: 'WhoopGo Complete Website',
    description: 'A full-featured website template with all necessary sections',
    version: '1.0.0'
  },
  content: `
    <div class="whoopgo-website">

  <!-- navbar -->

<div class="relative">
  <!-- Navbar -->
    <nav class="bg-white h-14 md:h-20">
    <div class="container mx-auto px-4 md:px-8 lg:px-16 h-full">
      <!-- Three-column grid layout -->
      <div class="grid grid-cols-12 items-center h-full">
        <!-- Logo - positioned absolutely to maintain overlap -->
        <div class="absolute left-0 md:left-16 top-0 w-52 sm:w-full max-w-96" style="z-index: 10;">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" class="template-image" style="width: auto; height: auto;" />
        </div>

        <!-- Middle Navigation - centered in grid -->
       <div class="col-span-8 col-start-3 items-center justify-center flex" style="padding: 4px 8px; gap: 10px;">
  <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">Destinations</button>
  <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">How to Use</button>
  <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">FAQ</button>
  <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">About Us</button>
  <button class="px-4 py-2 text-sm text-white hidden items-center justify-center lg:flex" style="border-radius: 999px; background: #E16D38;">Contact Us</button>
</div>


        <!-- Right Side Elements - aligned to end -->
        <div class="col-span-2 col-start-11 items-center justify-end gap-4 flex">
    
          <button class="text-sm text-white whitespace-nowrap hidden items-center justify-center lg:flex" style="padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
          
          <div class="flex items-center ">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="hidden md:flex w-4 h-4 template-image" />
            <select class="border-none bg-transparent text-sm hidden md:flex">
              
            </select>
             <div
     data-gjs-type="toggle-menu"
    role="button"
    class="p-2 cursor-pointer block lg:hidden"
      aria-label="Toggle Menu" >
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round" 
      class="w-6 h-6"
    >
      <line x1="4" x2="20" y1="12" y2="12"/>
      <line x1="4" x2="20" y1="6" y2="6"/>
      <line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
  </div>
          </div>


           <div class="hidden lg:flex items-center gap-2">
  <div class="flex flex-col items-center">
    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/iphone-icon.svg" alt="iPhone" class="w-auto h-auto template-image" />
    <span class="text-[10px]">Compatible</span>
    
  </div>

      <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/android-logo-0.png" alt="Android" class="w-auto h-auto template-image"  />
</div>
     
        </div>
      </div>
    </div>
  </nav>

  <!-- Banner -->
  <div class="w-full py-2 h-4 md:h-12" style="background-color: #E5C1AA;">
  </div>
    <!-- Mobile Menu (Initially Hidden) -->
  <div class="hidden lg:hidden w-full bg-white border-t" id="mobile-menu">
    <div class="container mx-auto px-4 py-4">
      <nav class="flex flex-col space-y-4">
        <a href="#features" class="text-sm text-orange-600">Destinations</a>
        <a href="#pricing" class="text-sm text-orange-600">How to Use</a>
        <a href="#careers" class="text-sm text-orange-600">FAQ</a>
        <a href="#help" class="text-sm text-orange-600">About Us</a>
        <a href="#help" class="text-sm text-orange-600">Contact Us</a>
   </nav>
   </div>
   </div>
</div>






   <!-- Hero Section with Background -->
      <section class="relative w-full md:min-h-screen hidden md:block">
        <!-- Background Image -->
        <div class="absolute inset-0">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/partnersConnectivity.svg" 
            alt="Night sky with stars" 
            class="w-full h-full object-cover  template-image"
          />
         
        </div>

        <!-- Hero Content -->
        <div class="relative z-10 container mx-auto px-4 lg:px-16 pt-0 md:pt-20 lg:pt-72">
          <h1 class="text-4xl md:text-6xl lg:text-7xl text-white font-montserrat font-bold text-center mb-8" style="font-family: montserrat;">
            Connectivity for Customers On-the-Go!
          </h1>
        </div>

        <!-- Orange Banner -->
        <div class="absolute -bottom-96 md:-bottom-56 left-3 right-3 md:left-12 md:right-12 py-12 lg:py-16" style="background-color: rgba(225, 109, 56, 0.80);">
          <div class="container mx-auto px-4 lg:px-16">
            <p class="text-base md:text-xl lg:text-2xl text-white text-center max-w-5xl mx-auto" style="font-family: montserrat;">
              Whoop Go! provides a white-label solution tailored to empower MVNOs to deliver their own branded roaming eSIM services. By leveraging Whoop Go's established backend infrastructure, API integrations, and global network agreements, MVNOs can launch global data roaming solutions that stand out in the competitive market.
            </p>
          </div>
        </div>
      </section>

      <!-- Content Section with Orange Background -->
      <section class=" py-32 hidden md:block" style="background-color:#F1986F;">
        <div class="container mx-auto px-4 lg:px-16">
         
        </div>
      </section>

      <section class="block md:hidden">
      <div class="px-3 py-18 min-h-80" style="font-family: montserrat; background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/partnersConnectivity.svg'); background-position: 50% 50%; background-size: cover;">
      <h1 class="text-white pt-12 text-center text-4xl"> Connectivity for Customers On-the-Go! </h1>
      </div>
      <div class="px-3 -mb-4" style="background-color:#F1986F;">
      <p class="relative bottom-4 text-base px-3 py-10 bg-opacity-80 text-white text-center mx-auto" style="font-family: montserrat; background-color: rgba(225, 109, 56, 0.80);">
              Whoop Go! provides a white-label solution tailored to empower MVNOs to deliver their own branded roaming eSIM services. By leveraging Whoop Go's established backend infrastructure, API integrations, and global network agreements, MVNOs can launch global data roaming solutions that stand out in the competitive market.
            </p>
      </div>
      </section>





      
  <!-- Travel Esim-->

 <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/Whoopgo_bg2.svg'); height:560px;">

  <!-- Orange Banner with Text -->
  <div class="absolute inset-0 flex items-center">
    <div class="w-full lg:py-14 md:py-10 py-14 " style="background-color:rgba(225, 109, 56, 0.80); ">
      <div class="container mx-auto md:px-16">
        <h2 class="lg:text-5xl md:text-3xl text-2xl text-white font-montserrat text-center" style="font-family: montserrat;">
          Travel eSIM Users will Grow <span style="color: #3276B6;">440%</span><br/>
          Globally Over the <span style="color: #3276B6;">Next 5 Years</span>
        </h2>
      
      </div>
    </div>
  </div>

</section>



<section class="relative bg-cover" style="background-image: url('https://s3-alpha-sig.figma.com/img/c151/41e7/a2ed8fa60d90c14a609aca7fb03b2b8e?Expires=1736121600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=cQxLmvjO5Yz-uj7CFCgw2ocGWM276R2m-8uS2peNw0J4AD5pyRzF0WH9dOmF~Fs46teFBcds8rs~i~6BiHRduwjjs4E4fDpS8sxSbTYxBtMEmmRmvgrPz5Q0qkZ-T4FRdBDkH2DhUZgQigayXLEbm3r9unPNFOLPrmJFsDpCUDW8BkYDK5x94NShr9tR~mK0xqtp~LNgpy6RQBVo8FUzD9hAjZ9w5oTptkrFSwNs0In5t4g1LSbp2tfu3cZuMuSIS-hf95oC4~-PmiaDfb~YnuMwheGCUE3FQgkp~3eV67gBpl7aUjEfUDR1RfPnpa8~tQunuwmNfsxRVD4nQotTNg__'); height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full lg:py-14 md:py-10   py-14 " style="background-color:rgba(51, 118, 183, 0.8); ">
    <div class="container mx-auto md:px-16">
     <h2 class="lg:text-5xl md:text-3xl text-2xl text-white font-montserrat text-center" style="font-family: montserrat;">
          By <span style="color: #E16D38;">2025</span> the eSIM market will be<br/>
          valued at <span style="color: #E16D38;">$10.8B</span>
        </h2>
    
    </div>
  </div>
</div>

</section>

    




<!-- Whoop Makes it Easy -->
<section class="w-full" style="background-color:rgba(51, 118, 183, 1);">
  <div class="container mx-auto px-4">
    <!-- Grid container -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:items-center">
      
      <!-- Text Content - Order changes on mobile -->
      <div class="order-2 md:order-2 space-y-6 max-w-2xl">
         <h2 class="text-4xl lg:text-5xl text-white font-montserrat leading-tight" style="font-family: montserrat;">
          Whoop Makes It Easy:
        </h2>
       
         <ul class="space-y-4">
          <li class="text-white text-xl lg:text-2xl font-montserrat flex items-start" style="font-family: montserrat;">
            <span class="mr-2">•</span>
            White-label & reseller partnerships to boost revenue
          </li>
          <li class="text-white text-xl lg:text-2xl font-montserrat flex items-start" style="font-family: montserrat;">
            <span class="mr-2">•</span>
            eSim solutions in 190+ countries on the best local networks
          </li>
          <li class="text-white text-xl lg:text-2xl font-montserrat flex items-start" style="font-family: montserrat;">
            <span class="mr-2">•</span>
            Increased stickiness & value for your customers
          </li>
          <li class="text-white text-xl lg:text-2xl font-montserrat flex items-start" style="font-family: montserrat;">
            <span class="mr-2">•</span>
            Geo-fencing technology to automate offers & connect customers when they enter new regions
          </li>
          <li class="text-white text-xl lg:text-2xl font-montserrat flex items-start" style="font-family: montserrat;">
            <span class="mr-2">•</span>
            Stress free integration & excellent customer service
          </li>
        </ul>

          <div class="flex item-center lg:pb-0 pb-8">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" 
               alt="Phone" 
               class="w-12 h-12 template-image -mr-1 z-10" />
          <button class=" px-8 py-1  text-xl font-montserrat rounded-r-full text-white" 
                  style="background-color: #E16D38; font-family: montserrat;">
            Tell Me More!
          </button>
        </div>
        
      </div>

      <!-- Image - Order changes on mobile -->
      <div class="order-1 md:order-1">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_easy.svg" 
          alt="Partnership" 
          class="w-full lg:h-auto h-auto md:h-80 object-contain template-image "
          
        />
      </div>

    </div>
  </div>
</section>







     <!-- By 2025-->

<section class="relative bg-cover" style="background-image: url('https://s3-alpha-sig.figma.com/img/c151/41e7/a2ed8fa60d90c14a609aca7fb03b2b8e?Expires=1736121600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=cQxLmvjO5Yz-uj7CFCgw2ocGWM276R2m-8uS2peNw0J4AD5pyRzF0WH9dOmF~Fs46teFBcds8rs~i~6BiHRduwjjs4E4fDpS8sxSbTYxBtMEmmRmvgrPz5Q0qkZ-T4FRdBDkH2DhUZgQigayXLEbm3r9unPNFOLPrmJFsDpCUDW8BkYDK5x94NShr9tR~mK0xqtp~LNgpy6RQBVo8FUzD9hAjZ9w5oTptkrFSwNs0In5t4g1LSbp2tfu3cZuMuSIS-hf95oC4~-PmiaDfb~YnuMwheGCUE3FQgkp~3eV67gBpl7aUjEfUDR1RfPnpa8~tQunuwmNfsxRVD4nQotTNg__'); height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full lg:py-14 md:py-10   py-14 " style="background-color:rgba(51, 118, 183, 0.8); ">
    <div class="container mx-auto md:px-16">
     <h2 class="lg:text-5xl md:text-3xl text-2xl text-white font-montserrat text-center" style="font-family: montserrat;">
          By <span style="color: #E16D38;">2025</span> the eSIM market will be<br/>
          valued at <span style="color: #E16D38;">$10.8B</span>
        </h2>
    
    </div>
  </div>
</div>

</section>

    
    





<!-- Partnership Made Easy Section -->
<section class="w-full" style="background-color:rgba(241, 152, 111, 1);">
  <div class="container mx-auto px-4 ">
    <!-- Grid container -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 items-center">
      
      <!-- Text Content - Order changes on mobile -->
      <div class="order-2 lg:order-1 md:order-2  max-w-2xl">
        <h2 class="text-4xl lg:text-5xl font-montserrat text-white leading-tight" style="font-family: montserrat;">
          Whoop Go!<br/>
          Partnerships Made Easy.
        </h2>
        <p class="text-xl lg:text-2xl text-white font-montserrat leading-relaxed" style="font-family: montserrat;">
          We want everyone to win with Whoop Go, so we offer different ways to partner that deliver great eSIM options that add value to your customers and new revenue streams for your business.
        </p>
      </div>

      <!-- Image - Order changes on mobile -->
      <div class="order-1 lg:order-2 md:order-1">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/partners_whoopgosection.svg" 
          alt="Partnership" 
          class="w-full h-full template-image "
          
        />
      </div>

    </div>
  </div>
</section>







<!-- White Label Section -->
<section class="w-full py-20" style="background-color: #3276B6;">
  <div class="container mx-auto px-4">
    <!-- Grid for three columns -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white mb-16">
      
      <!-- White-Label API Partner -->
      <div class="flex flex-col items-center space-y-6">
        <h3 class="text-4xl font-montserrat" style="font-family: montserrat;">
          White-Label API<br/>Partner
        </h3>
        <p class="text-xl font-montserrat" style="font-family: montserrat;">
          You have customers and want to sell Whoop eSIMs under your brand or co-branded with us
        </p>
      </div>

      <!-- Distributor -->
      <div class="flex flex-col items-center space-y-6">
        <h3 class="text-4xl font-montserrat" style="font-family: montserrat;">
          Distributor
        </h3>
        <p class="text-xl font-montserrat" style="font-family: montserrat;">
          You want to resell our eSIMs through your business using the Whoop Go brand.
        </p>
      </div>

      <!-- Whoop Go! for Business -->
      <div class="flex flex-col items-center space-y-6">
        <h3 class="text-4xl font-montserrat" style="font-family: montserrat;">
          Whoop Go! for<br/>Business
        </h3>
        <p class="text-xl font-montserrat" style="font-family: montserrat;">
          You need to keep your team connected while they travel with volume plans that make sense
        </p>
      </div>
    </div>

    <!-- Partnership Question -->
   
  <div class="text-center block md:flex md:space-y-0 md:gap-32 lg:gap-0 gap-0 lg:space-y-8 lg:block text-white space-y-8">
      <h2 class="lg:text-5xl md:text-3xl text-3xl  font-montserrat" style="font-family: montserrat;">
        Have another partnership idea?
      </h2>

      
      
      <!-- Let's Talk Button with Phone Icon -->
      <div class="flex items-center justify-center">
  <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" 
       alt="Phone" 
       class="w-12 h-12 template-image  -mr-1" /> 
  <button class="px-8 py-1  text-xl font-montserrat rounded-r-full" 
          style="background-color: #E16D38;">
    Let's Talk
  </button>
</div>


    </div>
  </div>
</section>








 <!-- #1 Reason-->

<section class="relative bg-cover" style="background-image: url('https://s3-alpha-sig.figma.com/img/51b8/b073/990ec477f93c1ac329a42c17d9e1fb25?Expires=1736121600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=ph41v8Ru~TB5wbP2i9HiHpnIdwc3k05X~BJ7EfH8Mmx-Z8JWpW4f3fBZJSO0JoFrXxWWu~wQHkwfru7NHcpiEbv8rXY~fXLTQnYkv6vtbQLu22ItUUjb1rHhmk83Ti6IZcaRs8voVl3Lk3vkm8c7XSkluD9EwOms5pIaSEdLIIY0yPTql3r~YY9B1~yfvASgSPxzKtwXWCPe0KuRpYvMysMgmQ2vBqXem-1rldcS2JZ0EdlKwkPZ5Ct0o~53JVJKJFReVm36NB3hsuy0HjnMJKtjMDh0fpEm7A3HBTBkqYvecoR~5gZDdd6yGxfp5wfTabwH3DOhHtWMUibOWWeYuA__'); height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full  lg:py-14 md:py-10 py-14 " style="background-color:rgba(225, 109, 56, 0.8); ">
    <div class="container mx-auto md:px-16">
      <h2 class="lg:text-5xl md:text-3xl text-2xl text-white font-montserrat leading-tight text-center" style="font-family: montserrat;">
          The #1 Reason Travelers Use eSIM?  To <br/>
         save money!
        </h2>
    
    </div>
  </div>
</div>

</section>






<!-- Data for Every Destination Section -->
<section class="w-full py-20" style="background-color:rgba(241, 152, 111, 1);">
  <div class="container mx-auto px-4 ">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      
      <!-- Left Side - Text -->
      <div class="space-y-6">
        <h2 class="text-4xl lg:text-5xl text-white" style="font-family: montserrat;">
          Data for Every<br/>
          Destination. Partner with<br/>
          Whoop Go! Today
        </h2>
      </div>

      <!-- Right Side - Form -->
      <div class="rounded-lg p-8" style="background-color:rgb(244,173,141);">
        <form class="space-y-4">
          <!-- Name Fields Row -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="First Name" 
              class="w-full px-4 py-3 rounded-lg bg-white text-gray-700 font-montserrat"
            />
            <input 
              type="text" 
              placeholder="Last Name" 
              class="w-full px-4 py-3 rounded-lg bg-white text-gray-700 font-montserrat"
            />
          </div>

          <!-- Company Name -->
          <input 
            type="text" 
            placeholder="Company name" 
            class="w-full px-4 py-3 rounded-lg bg-white text-gray-700 font-montserrat"
          />

          <!-- Email -->
          <input 
            type="email" 
            placeholder="Email" 
            class="w-full px-4 py-3 rounded-lg bg-white text-gray-700 font-montserrat"
          />

          <!-- Phone Number -->
          <input 
            type="tel" 
            placeholder="Phone Number" 
            class="w-full px-4 py-3 rounded-lg bg-white text-gray-700 font-montserrat"
          />

          <!-- Submit Button -->
          <button 
            type="submit" 
            class="w-full py-3 rounded-full text-white text-xl font-montserrat mt-6"
            style="background-color: #E16D38;"
          >
            Let's Talk
          </button>
        </form>
      </div>

    </div>
  </div>
</section>





 
 <!-- Footer-->
    <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12 hidden lg:block">
        <div class="flex justify-between items-start">
          <!-- Left Column -->
          <div class="flex flex-col space-y-4 ">
        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
       <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
       <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
       <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
       </div>

          <!-- Middle Section -->
           <div class="flex flex-col items-center space-y-6 mt-18">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" style="margin-top: 80px;" />

            <div class="flex space-x-4">
         <a href="#" class="font-montserrat text-[18px]  text-gray-400 ">Privacy Policy</a>
        <a href="#" class="font-montserrat text-[18px]  text-gray-400">Terms & Conditions</a>
        <a href="#" class="font-montserrat text-[18px]  text-gray-400">Cookie Policy</a>
        </div>

          </div>

          <!-- Right Section - Social Icons Grid -->
          <div class="grid grid-cols-4 gap-4">
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-12 h-12 template-image" />
            </a>
             <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-12 h-12 template-image" />
            </a>

            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-12 h-12 template-image" />
            </a>
          </div>
        </div>
      </footer>

      <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-4 hidden md:block lg:hidden">

        <!-- Left Column -->
        <div class="flex justify-between items-center">
        <div class="flex flex-col space-y-4">
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
          </div>
        <!-- lables Section - Social Icons Grid -->
        <div class="grid grid-cols-4 gap-4">
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
          </div>
        </div>

        <div class="flex flex-col items-center space-y-6 my-12">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
        </div>
        <div class="flex justify-center items-center gap-2 my-3">
          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
          <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
          <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
        </div>
      </footer>

      <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
       <div class="flex flex-col items-center space-y-6 my-12">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
          </div>
          <!-- Left Column -->
          <div class="my-3">
          <div class="flex flex-wrap justify-between items-center">
        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
       <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
       </div>
       <div class="flex flex-wrap justify-between items-center">
       <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
       <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
       </div>
       </div>
        <!-- lables Section - Social Icons Grid -->
          <div class="flex flex-wrap items-center justify-center">
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
            </a>
             <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
          </div>
         <div class="flex justify-between my-3">
         <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
        <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
        <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
        </div>
      </footer>
      
      <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-4 hidden md:block lg:hidden">

        <!-- Left Column -->
        <div class="flex justify-between items-center">
        <div class="flex flex-col space-y-4">
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Plans</a>
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">How to Use</a>
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Contact Us</a>
            <a href="#" style="font-family: montserrat;" class="font-montserrat text-[18px] leading-[24px] text-black">Whoop for Partners</a>
          </div>
        <!-- lables Section - Social Icons Grid -->
        <div class="grid grid-cols-4 gap-4">
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
            <a href="#" style="font-family: montserrat;" class="rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" style="font-family: montserrat;" class="w-12 h-12 template-image" />
            </a>
          </div>
        </div>

        <div class="flex flex-col items-center space-y-6 my-12">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
        </div>
        <div class="flex justify-center items-center gap-2 my-3">
          <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
          <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
          <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
        </div>
      </footer>

      <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-3 py-4 block md:hidden">
       <div class="flex flex-col items-center space-y-6 my-12">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />
          </div>
          <!-- Left Column -->
          <div class="my-3">
          <div class="flex flex-wrap justify-between items-center">
        <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
       <a href="#" class=" flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
       </div>
       <div class="flex flex-wrap justify-between items-center">
       <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
       <a href="#" class="flex-grow text-center font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
       </div>
       </div>
        <!-- lables Section - Social Icons Grid -->
          <div class="flex flex-wrap items-center justify-center">
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="LinkedIn" class="w-7 md:w-12 h-12 template-image" />
            </a>
             <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/TwitterWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/LinkedinWhoopgo.svg" alt="WhatsApp" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Facebook" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/WhatsappWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
            <a href="#" class=" p-2 rounded-lg">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FacebookWhoopgo.svg" alt="Twitter" class="w-7 md:w-12 h-12 template-image" />
            </a>
          </div>
         <div class="flex justify-between my-3">
         <a href="#" class="font-montserrat text-xs  text-gray-400 ">Privacy Policy</a>
        <a href="#" class="font-montserrat text-xs  text-gray-400">Terms & Conditions</a>
        <a href="#" class="font-montserrat text-xs  text-gray-400">Cookie Policy</a>
        </div>
      </footer>

    </div>
  `,
  // attributes: {
  //   class: 'whoopgo-template',
  //   'data-gjs-type': 'whoopgo-website',
  //   'data-template-version': '1.0.0'
  // }
  attributes: { class: 'fa fa-file-o' }
}
