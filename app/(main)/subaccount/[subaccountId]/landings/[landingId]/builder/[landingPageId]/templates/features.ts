export const simpleTemplate = {
  id: 'simple-template',
  label: 'Business ',
  category: 'Templates',
  content: `

     <body id="simple-template">

    <header class="py-4 px-8 bg-white relative" 
              data-section-name="saas-header"
              data-section-description="Header Section"
              data-is-section="true"
              data-section-type="saas"
    >
  <div class="max-w-screen-xl mx-auto flex justify-between items-center">
    <!-- Logo -->
    <div class="pr-8 w-[200px]">
    <a href="#" class="flex items-center gap-2" aria-label="Home">
      <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessLight-logo.svg" alt="Waltz AI Logo" class="h-8 w-auto template-image">
    </a>
      </div>

    <!-- Desktop Navigation -->
    <nav class="hidden lg:flex items-center flex-1" aria-label="Main navigation">
    <div class="flex items-center gap-12">
      <a href="#" class="text-gray-600 hover:text-gray-900" role="menuitem">For Candidates</a>
      <a href="#" class="text-gray-600 hover:text-gray-900" role="menuitem">For Employees</a>
      <a href="#" class="text-gray-600 hover:text-gray-900" role="menuitem">About</a>
      <a href="#" class="text-gray-600 hover:text-gray-900" role="menuitem">Blog</a>
       </div>
    </nav>

    <div class="flex items-center gap-4">
      <!-- Auth Buttons (visible on tablet and desktop) -->

      
      <div class="hidden md:flex lg:flex items-center gap-4 ">
      <div data-gjs-type="theme-toggle-bussines" class="flex items-center gap-2 bg-orange-50 p-1 rounded-full cursor-pointer" role="switch" aria-label="Toggle theme" tabindex="0">
  <!-- Sun Icon -->
  <div class="p-2 rounded-full bg-white" role="presentation">
    <svg class="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  </div>
  <!-- Moon Icon -->
  <div class="p-2 rounded-full hover:bg-white transition-colors" role="presentation">
    <svg class="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  </div>
</div>
        <a href="#" class="bg-orange-50 text-orange-500 px-4 py-2 rounded-lg hover:bg-orange-100 transition-colors" role="button">Sign in</a>
        <a href="#" class="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors" role="button">
          Start Hiring
        </a>
      </div>

      
      <!-- Mobile Menu Button -->
     

        <div class="block lg:hidden">   
  <button
     data-gjs-type="toggle-menu"
    role="button"
    class="p-2 cursor-pointer"
      aria-label="Toggle Menu"
      aria-expanded="false"
      aria-controls="mobile-menu"
    
  >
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
      aria-hidden="true"
    >
      <line x1="4" x2="20" y1="12" y2="12"/>
      <line x1="4" x2="20" y1="6" y2="6"/>
      <line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
  </button>
      
</div>


    </div>
  </div>

  <!-- Mobile Menu (Initially Hidden) -->
  <div class="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg hidden z-50 w-full" id="mobile-menu" role="menu" aria-label="Mobile navigation">
    <div class="flex flex-col p-6 space-y-4">
      <a href="#" class="text-gray-600 hover:text-gray-900 py-2" role="menuitem">For Candidates</a>
      <a href="#" class="text-gray-600 hover:text-gray-900 py-2" role="menuitem">For Employees</a>
      <a href="#" class="text-gray-600 hover:text-gray-900 py-2" role="menuitem">About</a>
      <a href="#" class="text-gray-600 hover:text-gray-900 py-2" role="menuitem">Blog</a>
      <!-- Auth Buttons (only visible in mobile menu) -->
      <div class="md:hidden flex flex-col gap-3 pt-4 border-t border-gray-100">
        <a href="#" class="bg-orange-500  text-white px-4 py-2 rounded-lg hover:bg-orange-100 transition-colors text-center" role="button">Sign in</a>
        <a href="#" class="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors text-center" role="button">
          Start Hiring
        </a>
      </div>
    </div>
  </div>
</header>

  <section class="py-24 px-8"
              data-section-name="saas-hero"
               data-section-description="Hero Section"
               data-is-section="true"
               data-section-type="saas"
  >
  <div class="max-w-screen-xl mx-auto flex flex-wrap lg:flex-nowrap gap-16 items-center">
    <div class="w-full lg:w-1/2">
    
      <h1 class="text-6xl leading-[1.1] font-bold mb-6 text-[#1F2937]">Hiring process made simple</h1>
      <p class="text-xl text-[#6B7280] mb-8">All-in-one recruiting platform that helps you hire the best candidate your mission needs.</p>
      <div class="flex items-center gap-6">
        <a href="#" class="bg-[#F97316] text-white px-8 py-4 bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors font-medium" role="button">
          Start Hiring
        </a>
        <a href="#" class="text-[#F97316] font-medium text-orange-600 transition-colors" role="link">
          How it works
        </a>
      </div>
    </div>
    
    <div class="w-full lg:w-1/2">
      <div class="bg-gray-100 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] h-[480px]">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessHeroLight.svg" alt="Hiring Platform" class="w-full h-auto template-image template-img-noremove" data-gjs-type="template-img-noremove">
      </div>
    </div>


  </div>
</section>




     
  <section class="py-24 px-8 bg-gray-100"
               data-section-name="saas-features"
               data-section-description="Features Section"
               data-is-section="true"
               data-section-type="saas"
  >
  <div class="max-w-screen-xl mx-auto">
    <h2 class="text-5xl font-bold text-[#1F2937] mb-16">Discover the key features</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <!-- Feature Card 1 -->
      <div class="bg-white p-8 rounded-1xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
       <div class="text-[#F97316]">
    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature1Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
  </div>
      </div>

      <!-- Feature Card 2 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature2Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
        </div>
      </div>

      <!-- Feature Card 3 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature3Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
         </div>
      </div>

      <!-- Feature Card 4 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature4Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
         </div>
      </div>

      <!-- Feature Card 5 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature5Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
         </div>
      </div>

      <!-- Feature Card 6 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature6Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
         </div>
      </div>

      <!-- Feature Card 7 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature7Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
         </div>
      </div>

      <!-- Feature Card 8 -->
      <div class="bg-white p-8 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.05)]">
        <h3 class="text-2xl font-semibold text-[#1F2937] mb-8">Headline</h3>
        <div class="text-[#F97316]">
         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessFeature8Light.svg" alt="Feature Icon" class="w-6 h-6 template-image" aria-hidden="true" /> <!-- Added image -->
         </div>
      </div>
    </div>
  </div>
</section>








<section class="py-24 px-8"
               data-section-name="saas-companies"
               data-section-description="Companies Section"
               data-is-section="true"
               data-section-type="saas"
>
  <div class="max-w-screen-xl mx-auto text-center">
    <h2 class="text-4xl md:text-5xl font-bold text-[#1F2937] mb-4 max-w-[800px] mx-auto">
      Over 50,000 people & companies use Waltz AI
    </h2>
    <p class="text-xl text-[#6B7280] mb-16">We have been working with some Fortune 500 clients</p>
    
    <!-- Desktop Layout (visible only on large screens) -->
    <img 
      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessCompaniesDesktopLight.svg" 
      alt="Company Logos Desktop" 
      class="hidden lg:block max-w-4xl mx-auto mb-8 template-image"
    />

    <!-- Tablet Layout (visible only on medium screens) -->
    <img 
      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessCompaniesTabletLight.svg" 
      alt="Company Logos Tablet" 
      class="hidden md:block lg:hidden max-w-2xl mx-auto mb-8 template-image"
    />

    <!-- Mobile Layout (visible only on small screens) -->
    <img 
      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessCompaniesMobiletLight.svg" 
      alt="Company Logos Mobile" 
      class="block md:hidden w-full max-w-[320px] mx-auto mb-8 template-image"
    />
  </div>
</section>







<section class="cta flex flex-wrap justify-between text-white"
               data-section-name="saas-cta"
               data-section-description="CTA Section"
               data-is-section="true"
               data-section-type="saas"
>
  <!-- CTA Content -->
  <div class="cta-content bg-orange-500 p-16 flex-1 min-w-[500px]">
    <h2 class="cta-title text-4xl font-bold leading-tight mb-6">Get started with Waltz AI today.</h2>
    <p class="cta-text text-lg mb-8 opacity-90">
      Keep track of the progress and complete tasks without procrastinating. Stay on track and complete on time!
    </p>
    <a href="#" class="cta-button inline-block bg-white text-orange-500 px-8 py-4 rounded-md font-medium hover:-translate-y-1 transition-transform" role="button">
      Download Now
    </a>
  </div>

  <!-- CTA Image -->
  <div class="cta-image bg-orange-600 p-16 flex-1 min-w-[300px] flex items-center justify-center">
    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessCTALight.svg" alt="Mobile App" class="cta-phone max-w-full h-auto template-image template-img-noremove" data-gjs-type="template-img-noremove">
  </div>
</section>






<section class="testimonials py-24 bg-white text-center relative"
              data-section-name="saas-testimonials"
               data-section-description="Testimonials Section"
               data-is-section="true"
               data-section-type="saas"
>
  <!-- Blockquote Icon -->
  <div class="mb-8">
    <svg width="42" height="30" viewBox="0 0 42 30" fill="none" xmlns="http://www.w3.org/2000/svg" class="mx-auto">
      <path d="M16.8 0.299994L12.6 7.49999C15.2 8.69999 17.4 10.5 19.2 12.9C21 15.3 21.9 18 21.9 21C21.9 24.2 20.9 26.7 18.9 28.5C16.9 30.3 14.5 31.2 11.7 31.2C8.7 31.2 6.2 30.2 4.2 28.2C2.2 26.2 1.2 23.7 1.2 20.7C1.2 19.7 1.3 18.7 1.5 17.7C1.7 16.7 2 15.7 2.4 14.7L9.9 0.299994H16.8ZM36.9 0.299994L32.7 7.49999C35.3 8.69999 37.5 10.5 39.3 12.9C41.1 15.3 42 18 42 21C42 24.2 41 26.7 39 28.5C37 30.3 34.6 31.2 31.8 31.2C28.8 31.2 26.3 30.2 24.3 28.2C22.3 26.2 21.3 23.7 21.3 20.7C21.3 19.7 21.4 18.7 21.6 17.7C21.8 16.7 22.1 15.7 22.5 14.7L30 0.299994H36.9Z" fill="#F97316"/>
    </svg>
  </div>

   <div class="relative mx-auto">
    <!-- Navigation Arrows -->
    <div class="absolute inset-y-0 left-0 right-0 hidden sm:flex items-center justify-between pointer-events-none">
      <button class="pointer-events-auto ml-4 w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:-translate-y-1 transition-all hover:shadow-md" role="button" aria-label="Previous testimonial">
        ←
      </button>
      <button class="pointer-events-auto mr-4 w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:-translate-y-1 transition-all hover:shadow-md" role="button" aria-label="Next testimonial">
        →
      </button>
    </div>

    <!-- Testimonial Content -->
    <div class="testimonial-slide max-w-3xl mx-auto p-8">
      <blockquote class="testimonial-quote text-xl leading-relaxed text-gray-900 mb-8">
        With the help of Waltz AI I have created a landing page for my startup. The UI kit is so intuitive and easy to use.
      </blockquote>

      <div class="testimonial-author flex flex-col items-center justify-center gap-4">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessServicenowLight.svg" alt="ServiceNow" class="h-8 template-image" data-gjs-type="template-img-noremove">
        <div class="flex items-center gap-2 text-xs sm:text-sm md:text-base">
          <span class="font-semibold text-gray-900">Floyd Miles</span>
          <span class="text-gray-600">Vice President, GoPro</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Navigation Arrows -->

  <!-- Mobile arrows (shown only on mobile, positioned at bottom) -->
  <div class="sm:hidden flex justify-center gap-4 mt-8">
    <button class="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:-translate-y-1 transition-all hover:shadow-md" role="button" aria-label="Previous testimonial">
      ←
    </button>
    <button class="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center hover:-translate-y-1 transition-all hover:shadow-md" role="button" aria-label="Next testimonial">
      →
    </button>
  </div>
</section>







<section class="py-24 px-8 bg-gray-100"
               data-section-name="saas-pricing-1"
               data-section-description="Pricing Section 1"
               data-is-section="true"
               data-section-type="saas"
>
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <h2 class="text-4xl font-bold text-gray-900 mb-16">
      Find a plan that works for you
    </h2>

    <!-- Desktop Layout (>= 750px) -->
    <div class="hidden md:flex flex-col gap-8">
      <!-- Starter Row -->
      <div class="flex items-center justify-between py-8 border-t border-gray-200">
        <div class="w-1/4">
          <h3 class="text-xl font-semibold text-gray-900">Starter</h3>
        </div>
        <div class="w-1/4">
          <ul class="space-y-4">
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> 3 Projects
            </li>
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> 1 Member
            </li>
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> Unlimited File Uploads
            </li>
          </ul>
        </div>
        <div class="w-1/4">
          <span class="text-4xl font-bold text-gray-900">$399</span>
        </div>
        <div class="w-1/4 text-right">
          <a href="#" class="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:-translate-y-1 transition-transform" role="button">
            Get Started →
          </a>
        </div>
      </div>

      <!-- Standard Row -->
      <div class="flex items-center justify-between py-8 border-t border-gray-200">
        <div class="w-1/4">
          <h3 class="text-xl font-semibold text-gray-900">Standard</h3>
        </div>
        <div class="w-1/4">
          <ul class="space-y-4">
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> 20 Projects
            </li>
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> 10 Members
            </li>
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> Unlimited File Uploads
            </li>
          </ul>
        </div>
        <div class="w-1/4">
          <span class="text-4xl font-bold text-gray-900">$799</span>
        </div>
        <div class="w-1/4 text-right">
          <a href="#" class="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:-translate-y-1 transition-transform" role="button">
            Get Started →
          </a>
        </div>
      </div>

      <!-- Premium Row -->
      <div class="flex items-center justify-between py-8 border-t border-gray-200">
        <div class="w-1/4">
          <h3 class="text-xl font-semibold text-gray-900">Premium</h3>
        </div>
        <div class="w-1/4">
          <ul class="space-y-4">
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> Unlimited Projects
            </li>
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> Unlimited Members
            </li>
            <li class="flex items-center gap-2 text-gray-600">
              <span class="text-orange-500 font-bold">✓</span> Unlimited File Uploads
            </li>
          </ul>
        </div>
        <div class="w-1/4">
          <span class="text-4xl font-bold text-gray-900">$1,999</span>
        </div>
        <div class="w-1/4 text-right">
          <a href="#" class="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:-translate-y-1 transition-transform" role="button">
            Get Started →
          </a>
        </div>
      </div>
    </div>

    <!-- Tablet/Mobile Layout (< 750px) -->
    <div class="md:hidden grid grid-cols-1 sm:grid-cols-3 gap-8">
      <!-- Starter Card -->
      <div class="bg-white p-8 rounded-lg border-t border-gray-200">
        <h3 class="text-xl font-semibold text-gray-900 mb-6">Starter</h3>
        <ul class="space-y-4 mb-8">
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> 3 Projects
          </li>
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> 1 Member
          </li>
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> Unlimited File Uploads
          </li>
        </ul>
        <div class="text-4xl font-bold text-gray-900 mb-6">$399</div>
        <a href="#" class="block text-center bg-orange-500 text-white px-6 py-3 rounded-lg hover:-translate-y-1 transition-transform" role="button">
          Get Started →
        </a>
      </div>

      <!-- Standard Card -->
      <div class="bg-white p-8 rounded-lg border-t border-gray-200">
        <h3 class="text-xl font-semibold text-gray-900 mb-6">Standard</h3>
        <ul class="space-y-4 mb-8">
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> 20 Projects
          </li>
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> 10 Members
          </li>
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> Unlimited File Uploads
          </li>
        </ul>
        <div class="text-4xl font-bold text-gray-900 mb-6">$799</div>
        <a href="#" class="block text-center bg-orange-500 text-white px-6 py-3 rounded-lg hover:-translate-y-1 transition-transform" role="button">
          Get Started →
        </a>
      </div>

      <!-- Premium Card -->
      <div class="bg-white p-8 rounded-lg border-t border-gray-200">
        <h3 class="text-xl font-semibold text-gray-900 mb-6">Premium</h3>
        <ul class="space-y-4 mb-8">
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> Unlimited Projects
          </li>
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> Unlimited Members
          </li>
          <li class="flex items-center gap-2 text-gray-600">
            <span class="text-orange-500 font-bold">✓</span> Unlimited File Uploads
          </li>
        </ul>
        <div class="text-4xl font-bold text-gray-900 mb-6">$1,999</div>
        <a href="#" class="block text-center bg-orange-500 text-white px-6 py-3 rounded-lg hover:-translate-y-1 transition-transform" role="button">
          Get Started →
        </a>
      </div>
    </div>
  </div>
</section>

<section class="faq py-24 px-8 max-w-6xl mx-auto"
               data-section-name="saas-faq"
               data-section-description="FAQ Section"
               data-is-section="true"
               data-section-type="saas"
>
  <div class="faq-header mb-12">
    <h2 class="faq-title text-4xl font-bold text-gray-900 mb-4">
      Frequently Asked Questions
    </h2>
    <p class="faq-description text-lg text-gray-600 max-w-2xl">
      This will be a two liner description about the section. You can modify here.
    </p>
  </div>

  <div class="faq-grid flex flex-col gap-6">
    <div class="faq-item bg-white rounded-xl p-8 shadow-md transition-all border border-gray-300 hover:shadow-lg hover:-translate-y-1">
      <h3 class="faq-question text-xl font-semibold text-gray-900 mb-4">
        Who can use Waltz AI?
      </h3>
      <p class="faq-answer text-base leading-relaxed text-gray-600">
        Waltz AI is designed for businesses of all sizes, from startups to enterprises. Whether you're a hiring manager,
        recruiter, or HR professional, our platform provides the tools you need to streamline your hiring process.
      </p>
    </div>

    <div class="faq-item bg-white rounded-xl p-8 shadow-md transition-all border border-gray-300 hover:shadow-lg hover:-translate-y-1">
      <h3 class="faq-question text-xl font-semibold text-gray-900 mb-4">
        Does Waltz AI provide code kit as well?
      </h3>
      <p class="faq-answer text-base leading-relaxed text-gray-600">
        Yes, Waltz AI comes with a comprehensive UI kit and component library that helps you build custom hiring
        workflows. Our code is well-documented and follows modern development practices for easy integration.
      </p>
    </div>

    <div class="faq-item bg-white rounded-xl p-8 shadow-md transition-all border border-gray-300 hover:shadow-lg hover:-translate-y-1">
      <h3 class="faq-question text-xl font-semibold text-gray-900 mb-4">
        Will I get lifetime updates?
      </h3>
      <p class="faq-answer text-base leading-relaxed text-gray-600">
        All Waltz AI plans include regular updates and improvements. We continuously enhance our platform with new
        features, security updates, and performance optimizations to ensure you have access to the latest hiring tools.
      </p>
    </div>

    <div class="faq-item bg-white rounded-xl p-8 shadow-md transition-all border border-gray-300 hover:shadow-lg hover:-translate-y-1">
      <h3 class="faq-question text-xl font-semibold text-gray-900 mb-4">
        Can I use the Waltz AI UI kit for a client's end product?
      </h3>
      <p class="faq-answer text-base leading-relaxed text-gray-600">
        Yes, our Standard and Premium plans include commercial licenses that allow you to use Waltz AI components in
        your client projects. Each plan comes with different usage limits and deployment options.
      </p>
    </div>

    <div class="faq-item bg-white rounded-xl p-8 shadow-md transition-all border border-gray-300 hover:shadow-lg hover:-translate-y-1">
      <h3 class="faq-question text-xl font-semibold text-gray-900 mb-4">
        Do you have a free trial of Waltz AI?
      </h3>
      <p class="faq-answer text-base leading-relaxed text-gray-600">
        Yes, we offer a 14-day free trial that gives you full access to all Waltz AI features. No credit card is
        required to start your trial, and you can upgrade to a paid plan at any time.
      </p>
    </div>
  </div>
</section>







<section class="waitlist py-8 px-4 max-w-6xl mx-auto"
               data-section-name="saas-waitlist"
               data-section-description="Waitlist Section"
               data-is-section="true"
               data-section-type="saas"
>
  <div class="waitlist-card bg-orange-500 rounded-[32px] p-8 md:p-16 flex flex-col md:flex-row items-center relative overflow-hidden">
    <!-- Mobile Design (visible only on small screens) -->
    <div class="w-full md:hidden text-center text-white">
      <h2 class="text-[40px] font-bold leading-tight mb-4">
        Curious to try?<br/>
        Join the waiting list
      </h2>
      <p class="text-xl mb-8">
        Be the first to experience the future of hiring
      </p>
      <a href="#" class="block w-full bg-white text-orange-500 py-4 px-6 rounded-2xl font-medium text-xl" role="button">
        Join the waitlist
      </a>
    </div>

    <!-- Desktop Design (hidden on mobile) -->
    <div class="hidden md:block waitlist-content text-white">
      <h2 class="text-5xl font-bold mb-4 leading-snug">
        Curious to try?<br/>Join the waiting list
      </h2>
      <p class="text-xl mb-8 opacity-90">
        Be the first to experience the future of hiring
      </p>
      <a href="#" class="inline-block bg-white text-orange-500 px-8 py-4 rounded-lg font-medium transition-transform hover:-translate-y-1" role="button">
        Join the waitlist
      </a>
    </div>

    <!-- Image container (only visible on desktop) -->
    <div class="hidden md:block waitlist-image-container bg-orange-600 w-[30rem] h-[20rem]">
      <!-- Uncomment and use the image below if needed -->
      <!--  <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//businessWaitlistDark.svg" alt="Join Waltz AI" class="waitlist-image w-full h-auto rounded-lg template-image"> -->
    </div>
  </div>
</section>







<footer class="bg-black text-white py-10 lg:py-15 md:py-16 sm:py-12 px-8"
        data-section-name="saas-footer"
        data-section-description="Footer Section"
        data-is-section="true"
        data-section-type="saas"
>
  <!-- Desktop Layout (lg screens) -->
  <div class="hidden lg:block max-w-7xl mx-auto">
    <!-- Main Footer Content -->
    <div class="flex justify-between mb-24">
      <!-- Logo Section -->
      <div class="flex items-start">
        <a href="#" class="flex items-center gap-2" aria-label="Home">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/waltzmain_business_dark.svg" alt="Waltz AI" class="h-10 w-auto template-image">
          
        </a>
      </div>

      <!-- Navigation Columns -->
      <div class="flex gap-24">
        <!-- Product Column -->
        <div class="flex flex-col gap-4">
          <h3 class="text-xl font-semibold mb-4">Product</h3>
          <div class="flex flex-col gap-3">
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Overview</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Features</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Tutorials</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Pricing</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Releases</a>
          </div>
        </div>

        <!-- Company Column -->
        <div class="flex flex-col gap-4">
          <h3 class="text-xl font-semibold mb-4">Company</h3>
          <div class="flex flex-col gap-3">
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">About</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Press</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Careers</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Contact</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Partners</a>
          </div>
        </div>

        <!-- Support Column -->
        <div class="flex flex-col gap-4">
          <h3 class="text-xl font-semibold mb-4">Support</h3>
          <div class="flex flex-col gap-3">
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Help Center</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Terms of service</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Legal</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Privacy Policy</a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors" role="link">Status</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="flex justify-between items-center pt-8 ">
      <div class="text-gray-400 text-sm">
        © 2024 Waltz AI UI Kit. All rights reserved
      </div>
      <!-- Social Links -->
      <div class="flex items-center gap-6">

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/>
          </svg>
        </a>

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
          </svg>
        </a>

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
        </a>

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
          </svg>
        </a>
      </div>
    </div>
  </div>

  <!-- Tablet and Mobile Layout -->
  <div class="lg:hidden max-w-3xl mx-auto">
    <!-- Logo Section -->
    <div class="mb-12 md:mb-10 sm:mb-8">
      <a href="#" class="flex items-center gap-2" aria-label="Home">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/waltzmain_business_dark.svg" alt="Waltz AI" class="h-8 w-auto template-image">
      </a>
    </div>

    <!-- Navigation Grid -->
    <div class="grid md:grid-cols-3 sm:grid-cols-1 gap-12 md:gap-8 sm:gap-6 mb-12">
      <!-- Product Column -->
      <div class="flex flex-col gap-4 sm:gap-2">
        <h3 class="text-lg font-semibold mb-4 sm:mb-2">Product</h3>
        <div class="flex flex-col gap-3 sm:gap-2">
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Overview</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Features</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Tutorials</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Pricing</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Releases</a>
        </div>
      </div>

      <!-- Company Column -->
      <div class="flex flex-col gap-4 sm:gap-2">
        <h3 class="text-lg font-semibold mb-4 sm:mb-2">Company</h3>
        <div class="flex flex-col gap-3 sm:gap-2">
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">About</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Press</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Careers</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Contact</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Partners</a>
        </div>
      </div>

      <!-- Support Column -->
      <div class="flex flex-col gap-4 sm:gap-2">
        <h3 class="text-lg font-semibold mb-4 sm:mb-2">Support</h3>
        <div class="flex flex-col gap-3 sm:gap-2">
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Help Center</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Terms of service</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Legal</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Privacy Policy</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors text-sm" role="link">Status</a>
        </div>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="flex flex-col sm:items-center md:flex-row justify-between items-center gap-4 pt-8">
      <div class="text-gray-400 text-sm text-center md:text-left">
        © 2024 Waltz AI UI Kit. All rights reserved
      </div>
      <!-- Social Links -->
      <div class="flex items-center gap-4">
        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/>
          </svg>
        </a>

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
          </svg>
        </a>

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
        </a>

        <a href="#" class="text-gray-400 hover:text-white transition-colors cursor-pointer" data-gjs-type="link" data-gjs-draggable="false" role="link">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" data-gjs-selectable="false">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
          </svg>
        </a>
      </div>
    </div>
  </div>
</footer>
</body>

<script>
// console.log('Script loaded');
document.addEventListener('DOMContentLoaded', function() {
 // console.log('DOM Content Loaded');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  // console.log('Menu Toggle Element:', menuToggle);
  // console.log('Mobile Menu Element:', mobileMenu);
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
    // console.log('Toggle clicked via event listener');
    //   mobileMenu.classList.toggle('hidden');
    // });
  }
});
</script>

  `,
  attributes: { class: 'fa fa-file-o' }
}
