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

   <head>
    <title attribute-for-section="true" >Whoop Go</title>
    <meta attribute-for-section="true" name="description" content="Stay connected worldwide with Whoop Go's international SIM service. Enjoy seamless mobile data in multiple countries with affordable plans and reliable coverage. Travel smarter with Whoop Go!">
    <link attribute-for-section="true" rel="icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FAv%20180.png?v=1" type="image/png">
<link  attribute-for-section="true" rel="apple-touch-icon" href="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/FAv%20180.png?v=1">

  </head>
    <!-- Navigation with Modal Menu -->
    <nav class="w-full bg-white border-b border-gray-100" data-section-name="whoopgo-partners-nav" >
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
                <a href="https://www.whoopgo.com/" class="flex-shrink-0 lg:flex-shrink mx-auto lg:mx-0">
                  <!-- Desktop version -->
                  <img 
                    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                    alt="Whoop Go"
                    class="hidden lg:block w-44 h-14 template-image"
                    data-gjs-type="image"
                    draggable="true"
                  />
                  
                  <!-- Tablet version -->
                  <img 
                    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                    alt="Whoop Go"
                    class="hidden md:block lg:hidden w-44 h-14 template-image"
                    data-gjs-type="image"
                    draggable="true"
                  />
                  
                  <!-- Mobile version -->
                  <img 
                    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/nav-logo-HR.svg"
                    alt="Whoop Go"
                    class="block md:hidden w-28 h-8 template-image"
                    data-gjs-type="image"
                    draggable="true"
                  />
                </a>

                <!-- Desktop Navigation -->
                <div class="hidden lg:flex flex-1 items-center justify-center">
                    <div class="inline-flex items-center gap-x-8">
                        <a href="https://portal.whoopgo.com/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">Destinations</a>
                        <a href="https://www.whoopgo.com/how-to/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">How to Use</a>
                        <a href="https://portal.whoopgo.com/esim/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">FAQ</a>
                        <a href="https://portal.whoopgo.com/contact/" class="hover:text-[#E16D38] text-base font-semibold transition-colors font-montserrat" style="color: #0F172A;">Contact Us</a>
                    </div>
                </div>

                <!-- Right Side Actions -->
                <div class="flex gap-4">
                    <div class="hidden lg:flex items-center gap-x-8">
                        <!-- CTA Button -->
                        <a href="https://www.whoopgo.com/partners/" 
                        class="inline-flex items-center justify-center px-6 py-3 hover:bg-[#2472D1] text-white text-sm rounded-full transition-colors font-montserrat" style="background-color: #3276B6;">
                            Whoop Partners
                        </a>
                    </div>
                    <div class="hidden lg:flex items-center gap-x-8 ">
                        <!-- CTA Button -->
                        <a href="https://portal.whoopgo.com/login" target="_self">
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
            <div class="fixed inset-y-0 left-0 lg:hidden bg-white w-full md:max-w-md -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 z-50">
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


<section data-section-name="whoopgo-partners-connectivity" class="relative " style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/connectivity_partners.svg');  background-size: cover; background-position:center ; height:560px;">

<div class="absolute inset-0 flex items-center">
  <div class="w-full ">
    <div class="container mx-auto md:px-0 sm:px-8">
     <h2 class="lg:text-6xl md:text-4xl text-3xl text-white font-extrabold font-montserrat text-center">
         Connectivity <span style="color:#E16D38;"> for Customers </span> 

           On-the-Go!
        </h2>
    
    </div>
  </div>
</div>

</section>



<section data-section-name="whoopgo-partners-section" class="lg:py-16 md:py-8 py-8" style="background:#E47543;">
  <div class="container mx-auto lg:px-32 px-4">
    <p class="text-white text-center text-base md:text-2xl  mx-auto font-montserrat leading-relaxed" >
      Whoop Go! provides a white-label solution tailored to empower MVNOs to deliver their own branded roaming 
      <span class="font-bold">eSIM services</span>. 
      By leveraging Whoop Go's established backend infrastructure, API integrations, and global network agreements, MVNOs can launch 
      <span class="font-bold">global data roaming solutions</span> 
      that stand out in the competitive market.
    </p>
  </div>
</section>
  





      


 <section data-section-name="whoopgo-partners-esim" class="relative " style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/Frame%2034%20(1).png?t=2025-01-14T14%3A55%3A04.459Z'); background-size: cover; background-position:center; height:560px;">

  <!-- Orange Banner with Text -->
  <div class="absolute inset-0 flex items-center">
    <div class="w-full py-14 " style="background-color:rgba(225, 109, 56, 0.80); ">
      <div class="container mx-auto md:px-16 lg:max-w-4xl   ">
        <h2 class="lg:text-5xl md:text-4xl text-2xl text-white font-medium  text-center font-montserrat">
          Travel eSIM Users will Grow <span class="font-extrabold" >440%</span>
          Globally Over the <span class="font-extrabold" >Next 5 Years</span>
        </h2>
      
      </div>
    </div>
  </div>

</section>









     
 


<section data-section-name="whoopgo-partners-easysection" class="grid grid-cols-1 lg:grid-cols-2 gap-8 py-0">
  <!-- Left content -->
  <div class=" md:mt-16 p-6 space-y-8 order-2 md:order-1">
    <h2 class="text-2xl lg:text-5xl font-montserrat font-bold" >
      Whoop Makes It <span class="text-[#E16D38]" style="color:rgba(225, 109, 56, 1);">Easy</span>:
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
          eSim solutions in <span class="font-bold">174+ countries</span> on the best local networks;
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


<a href="https://portal.whoopgo.com/contact/">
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
    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/easy_parnters.svg" 
    alt="Tourist taking photo" 
    class="hidden lg:block w-full h-full object-cover template-image"
  />
  
 
  <img 
    src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobile_p_image.svg" 
    alt="Tourist taking photo" 
    class="block lg:hidden w-full h-full object-cover template-image"
  />
  </div>
</section>











<section data-section-name="whoopgo-partners-by2025" class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/partners_bgs1.png');background-size: cover; background-position:center ; height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full   py-14 " style="background-color:rgba(225, 109, 56, 0.8); ">
    <div class="container mx-auto md:px-6 lg:max-w-4xl">
     <h2 class="lg:text-5xl md:text-4xl text-2xl text-white font-medium font-montserrat text-center" >
         By<span class="font-extrabold"> 2025</span> the <span class="font-extrabold">e</span>SIM  market will be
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
        Whoop Go!<br/>
        <span  style="color:#E16D38;">Partnerships</span> Made <span style="color:#E16D38;">Easy</span>
      </h2>
      <p class="text-white text-lg max-w-4xl mx-auto font-montserrat ">
        We want everyone to <span class="font-bold">win with Whoop Go</span>, so we offer different ways to partner that deliver
        <span class="font-bold">great <span  style="color:#E16D38;">e</span>SIM options</span> that add value to your customers and new revenue streams for your business.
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
        <h3 class="text-2xl font-montserrat font-semibold ">White-Label API Partner</h3>
        <p class="font-montserrat">
          You have customers and want to sell Whoop eSIMs under your brand or co-branded with us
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
          You want to resell our eSIMs through your business using the Whoop Go brand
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
        <h3 class="text-2xl font-montserrat font-semibold ">Whoop Go! for Business</h3>
        <p class="font-montserrat">
          You need to keep your team connected while they travel with volume plans that make sense
        </p>
      </div>
    </div>

   
    <div class="text-center">
      <a href="https://portal.whoopgo.com/contact/" class="inline-block">
  <button class="text-white px-12 py-3 rounded-full text-xl font-extrabold font-montserrat" style="background:#E16D38;">
    Let's Talk
  </button>
</a>
    </div>
  </div>
</section>









<section data-section-name="whoopgo-partners-reason" class="relative bg-cover " style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/partners_bgs2.png'); background-size: cover; background-position:center ; height:560px;">

<!-- blue Banner with Text -->
<div class="absolute inset-0 flex items-center">
  <div class="w-full  lg:py-14 md:py-24 py-14 " style="background-color:rgba(225, 109, 56, 0.8); ">
    <div class="container mx-auto md:px-16 lg:max-w-5xl">
      <h2 class="lg:text-5xl md:text-4xl text-2xl  font-montserrat  text-center text-white">
          <span class="font-extrabold">The #1 Reason</span>  Travelers Use <span class="font-extrabold">e</span>SIM? To save money!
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
          with Whoop Go! Today</span>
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


<footer data-section-name="whoopgo-partners-footer" class="px-4 pt-9 pb-7 md:px-8 md:pt-9 md:pb-11 lg:py-10 lg:ps-14 lg:pe-0">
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
// <!-- Data for Every Destination Section  SHOULD BE PASTED HERE ONCE DONE-->

// <section class="grid grid-cols-1 lg:grid-cols-2 w-full">

//   <div class="lg:p-20 p-5 md:p-10 flex items-center justify-center" style="background-color:rgba(238, 240, 237, 1);">
//     <h2 class="md:text-4xl lg:text-5xl text-2xl font-extrabold font-montserrat">
//           Data for Every
//           Destination. <span style="color:rgba(225, 109, 56, 1);">Partner
//           with Whoop Go! Today</span>
//         </h2>
//   </div>

//   <div class="lg:p-20 md:p-10 p-6" style="background-color:rgba(50, 118, 182, 1);">
//     <form class="space-y-6">

//       <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <input
//           type="text"
//           placeholder="First Name"
//           class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
//         />
//         <input
//           type="text"
//           placeholder="Last Name"
//           class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
//         />
//       </div>

//       <input
//         type="text"
//         placeholder="Company name"
//         class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
//       />

//       <input
//         type="email"
//         placeholder="Email"
//         class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
//       />

//       <input
//         type="tel"
//         placeholder="Phone Number"
//         class="w-full px-4 py-3 rounded-lg bg-white text-gray-700"
//       />

//       <button
//         type="submit"
//         class="w-full py-3 px-4 rounded-full text-white text-xl"
//         style="background-color: #E16D38;"
//       >
//         Let's Talk
//       </button>
//     </form>
//   </div>
// </section>
