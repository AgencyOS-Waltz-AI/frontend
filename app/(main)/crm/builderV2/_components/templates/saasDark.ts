export const SaasTemplateDark = {
  id: 'simple-saas-templates-dark',
  label: 'Saas ',
  category: 'Templates',
  content: `
    
  
    <body id="simple-saas-templates-dark" >

  <header class="w-full bg-gray-900"
    data-section-name="saas-header-dark"
    data-section-description="SaaS Header Dark Section"
    data-is-section="true"
    data-section-type="saas"
  >
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <div class="flex items-center space-x-8">
        <div class="flex items-center space-x-2">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSLogoDark.svg" 
            alt="Waltz AI Logo" 
            class="h-8 template-image"
          />
        </div>
        <nav class="hidden lg:flex space-x-6" aria-label="Main navigation">
          <a href="#" class="text-sm text-white" aria-label="View Features">Features</a>
          <a href="#" class="text-sm text-white" aria-label="View Pricing">Pricing</a>
          <a href="#" class="text-sm text-white" aria-label="View Careers">Careers</a>
          <a href="#" class="text-sm text-white" aria-label="Get Help">Help</a>
        </nav>
      </div>
      <div class="flex items-center space-x-4">

      <div data-gjs-type="theme-toggle-saas" class="flex items-center gap-2 bg-[red] p-1 rounded-full cursor-pointer"
           role="button"
           tabindex="0"
           aria-label="Toggle theme"
           aria-pressed="false">
      <!-- Sun Icon -->
      <div class="p-2 rounded-full bg-[#FF772E]">
        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <div class="p-2 rounded-full">
        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      </div>
    </div>

      
        <!-- App Store Buttons - Hidden on Mobile -->
        <div class="hidden lg:flex space-x-2">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGooglePlayDark.svg" 
               alt="Get it on Google Play" 
               class="h-8 template-image" />
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAppStoreDark.svg" 
               alt="Download on the App Store" 
               class="h-8 template-image" />
        </div>
        
        <!-- Mobile Menu Button -->
        <div class="lg:hidden">
        <div
       data-gjs-type="toggle-menu"
      role="button"
      class="p-2 cursor-pointer"
        tabindex="0"
        aria-expanded="false"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu">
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
        class="w-6 h-6 stroke-white text-white"
      >
        <line x1="4" x2="20" y1="12" y2="12"/>
        <line x1="4" x2="20" y1="6" y2="6"/>
        <line x1="4" x2="20" y1="18" y2="18"/>
      </svg>
    </div>
    </div>
        
      </div>
    </div>
  
    <!-- Mobile Menu (Initially Hidden) -->
    <div class="hidden lg:hidden w-full bg-gray-900" id="mobile-menu" role="navigation" aria-label="Mobile navigation">
      <div class="container mx-auto px-4 py-4">
        <nav class="flex flex-col space-y-4">
          <a href="#" class="text-sm text-white">Features</a>
          <a href="#" class="text-sm text-white">Pricing</a>
          <a href="#" class="text-sm text-white">Careers</a>
          <a href="#" class="text-sm text-white">Help</a>
          <!-- App Store Buttons in Mobile/Tablet Menu -->
          <div class="flex space-x-2 pt-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGooglePlayDark.svg" 
                 alt="Get it on Google Play" 
                 class="h-8 template-image" />
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAppStoreDark.svg" 
                 alt="Download on the App Store" 
                 class="h-8 template-image" />
          </div>
        </nav>
      </div>
    </div>
  </header>
  
  
  

  <section class="relative pt-16 pb-16 px-4 bg-gray-900"
            data-section-name="saas-dark-hero" 
             data-section-description="SaaS Hero Section"
             data-is-section="true"
             data-section-type="saas"
  >
    <div class="container mx-auto">
      <!-- Desktop Layout -->
      <div class="hidden lg:flex flex-row items-center justify-between">
        <!-- Text Content -->
        <div class="lg:w-1/2 space-y-6 max-w-2xl">
          <h1 class="text-6xl font-bold text-white">
            The easiest way to<br/> manage projects
          </h1>
          <p class="text-lg text-gray-200 max-w-xl">
            From the small stuff to the big picture, organizes the work so teams know 
            what to do, why it matters, and how to get it done.
          </p>
          <div class="flex space-x-4">
            <button class="bg-[#4B6BFB] bg-blue-700 text-white px-6 py-3 rounded-lg"
                    aria-label="Get started with our service">
              Get Started
            </button>
            <button class="text-blue-700 px-6 py-3 rounded-lg hover:bg-gray-100"
                    aria-label="Watch demonstration video">
              Watch Video
            </button>
          </div>
        </div>
  
        <!-- Desktop Image -->
        <div class="lg:w-1/2 relative">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSMobile.svg" 
            alt="iPhone Mockup" 
            class="w-full max-w-md ml-auto template-image"
          />
        </div>
      </div>
  
      <!-- Mobile/Tablet Layout -->
      <div class="lg:hidden flex flex-col">
        <!-- Text Content -->
        <div class="space-y-4 text-center mb-8">
          <h1 class="text-4xl md:text-5xl font-bold text-white">
            The easiest way to manage projects
          </h1>
          <p class="text-base md:text-lg text-gray-200 max-w-xl mx-auto">
            From the small stuff to the big picture, organizes the work so teams know 
            what to do, why it matters, and how to get it done.
          </p>
          <div class="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 mt-6">
            <button class="bg-[#4B6BFB] bg-blue-700 text-white px-6 py-3 rounded-lg w-full sm:w-auto"
                    aria-label="Get started with our service">
              Get Started
            </button>
            <button class="text-blue-700 px-6 py-3 rounded-lg hover:bg-gray-100 w-full sm:w-auto"
                    aria-label="Watch demonstration video">
              Watch Video
            </button>
          </div>
        </div>
  
        <!-- Mobile Image -->
        <div class="relative mt-8">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSMobile.svg" 
            alt="iPhone Mockup" 
            class="w-full max-w-[280px] mx-auto template-image"
          />
        </div>
      </div>
    </div>
  </section>
  
  
  
    
  
  <section class="py-10 bg-black"
            data-section-name="saas-dark-partners" 
            data-section-description="SaaS Partners Section"
            data-is-section="true"
            data-section-type="saas"
  >
    <div class="container mx-auto px-4">
    <div class="w-full h-[1px] bg-gray-200 mb-16"></div>
      <div class="flex flex-wrap justify-center items-center gap-10">
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAirbnb.svg" 
          alt="airbnb logo" 
          class="h-8 template-image"
        />
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSHubspot.svg" 
          alt="hubspot logo" 
          class="h-8 template-image"
        />
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGoogle.svg" 
          alt="google logo" 
          class="h-8 template-image"
        />
        <img 
           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSMicrosoft.svg" 
          alt="microsoft logo" 
          class="h-8 template-image"
        />
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSWalmart.svg" 
          alt="walmart logo" 
          class="h-8 template-image"
        />
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFedEx.svg" 
          alt="fedex logo" 
          class="h-8 template-image"
        />
      </div>
        <div class="w-full h-[1px] bg-blue-700 mt-16"></div>
    </div>
  </section>
  
  
  
 
  
  <section class="py-20 bg-gray-900"
            data-section-name="saas-dark-features" 
            data-section-description="SaaS Features Section"
            data-is-section="true"
            data-section-type="saas"
  >
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4 text-white">Tailor-made features</h2>
        <p class="text-gray-200 max-w-2xl mx-auto">
          Lorem ipsum is common placeholder text used to demonstrate the graphic elements of a 
          document or visual presentation.
        </p>
      </div>
  
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Feature 1 -->
        <div class="p-6 text-center rounded-lg bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFeature1.svg" 
            alt="Robust workflow" 
            class="w-8 h-8 mx-auto mb-6 template-image"
          />
          <h3 class="text-xl font-semibold text-white mb-2">Robust workflow</h3>
          <p class="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis et sed nam sem tellus erat.
          </p>
        </div>
  
        <!-- Feature 2 -->
        <div class="p-6 text-center rounded-lg bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <img 
           src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFeature2.svg" 
            alt="Robust workflow" 
            class="w-8 h-8 mx-auto mb-6 template-image"
          />
          <h3 class="text-xl text-white font-semibold mb-2">Flexibility</h3>
          <p class="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed erat nibh tristique ipsum.
          </p>
        </div>
  
        <!-- Feature 3 -->
        <div class="p-6 text-center rounded-lg bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFeature3.svg"  
            alt="Robust workflow" 
            class="w-8 h-8 mx-auto mb-6 template-image"
          />
          <h3 class="text-xl font-semibold text-white mb-2">User friendly</h3>
          <p class="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis et sed nam sem tellus erat.
          </p>
        </div>
  
        <!-- Feature 4 -->
        <div class="p-6 text-center rounded-lg bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFeature4.svg"  
            alt="Robust workflow" 
            class="w-8 h-8 mx-auto mb-6 template-image"
          />
          <h3 class="text-xl text-white font-semibold mb-2">Multiple layouts</h3>
          <p class="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis et sed nam sem tellus erat.
          </p>
        </div>
  
        <!-- Feature 5 -->
        <div class="p-6 text-center rounded-lg bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFeature5.svg" 
            alt="Robust workflow" 
            class="w-8 h-8 mx-auto mb-6 template-image"
          />
          <h3 class="text-xl text-white font-semibold mb-2">Better components</h3>
          <p class="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed erat nibh tristique ipsum.
          </p>
        </div>
  
        <!-- Feature 6 -->
        <div class="p-6 text-center rounded-lg bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFeature6.svg" 
            alt="Robust workflow" 
            class="w-8 h-8 mx-auto mb-6 template-image"
          />
          <h3 class="text-xl text-white font-semibold mb-2">Well organised</h3>
          <p class="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mattis et sed nam sem tellus erat.
          </p>
        </div>
      </div>
    </div>
  </section>
  



<section class="py-20 bg-blue-600"
            data-section-name="saas-dark-testimonials" 
            data-section-description="SaaS Testimonials Section"
            data-is-section="true"
            data-section-type="saas"

>
  <div class="container mx-auto px-4">
    <!-- Section Header -->
    <div class="max-w-2xl mb-20">
      <div class="text-[100px] text-[#6B82FB] font-serif leading-none mb-4"></div>
      <h2 class="text-5xl font-bold text-white mb-4">Real Stories from Real Customers</h2>
      <p class="text-gray-200 text-lg">Get inspired by these stories.</p>
    </div>

    <!-- Testimonials Grid -->
    <div class="grid md:grid-cols-12 gap-8">
      <!-- Left Column - Takes 5 columns -->
      <div class="md:col-span-5">
        <!-- Hubspot Testimonial -->
        <div class="bg-blue-700 rounded-2xl p-8 shadow-lg">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSTestiminonialHubspot.svg" 
            alt="Hubspot Logo" 
            class="h-8 mb-8 template-image"
          />
          <blockquote class="md:text-lg sm:text-base  text-white mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Auctor neque sed imperdiet nibh lectus feugiat nunc sem.
          </blockquote>
          <div class="text-white">
            <p class="font-semibold">Leslie Alexander</p>
            <p class="text-gray-300">Vice President, GoPro</p>
          </div>
        </div>
      </div>

      <!-- Right Column - Takes 6 columns and starts with offset -->
      <div class="md:col-span-6 md:col-start-7 md:mt-24">
        <!-- Airbnb Testimonial -->
        <div class="bg-blue-700 rounded-2xl p-8 shadow-lg mb-8">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSTestiminonialAirbnb.svg" 
            alt="Airbnb Logo" 
            class="h-8 mb-8 template-image"
          />
          <blockquote class="text-lg md:text-lg sm:text-base  text-white mb-8">
            I used Waltz AI and created a landing page for my startup within a week. 
            The Waltz AI is simple and highly intuitive, so anyone can use it.
          </blockquote>
          <div class="text-white">
            <p class="font-semibold">Jane Cooper</p>
            <p class="text-gray-300">CEO, Airbnb</p>
          </div>
        </div>

        <!-- Strapi Testimonial -->
        <div class="bg-blue-700 rounded-2xl p-8 shadow-lg">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSTestiminonialStrapi.svg" 
            alt="Strapi Logo" 
            class="h-8 mb-8 template-image"
          />
          <blockquote class="text-lg md:text-lg sm:text-base  text-white mb-8">
            Waltz AI saved our time in designing my company page.
          </blockquote>
          <div class="text-white">
            <p class="font-semibold">Kristin Watson</p>
            <p class="text-gray-300">Co-Founder, Strapi</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  
  
  
  
  
  
  

  
  <section class="py-20 bg-black"
        data-section-name="saas-dark-achievements" 
         data-section-description="SaaS Achievements Section"
         data-is-section="true"
         data-section-type="saas"
  >
    <div class="container mx-auto px-4">
      <!-- Desktop Layout -->
      <div class="hidden lg:flex flex-row items-start justify-between">
        <!-- Left side text -->
        <div class="lg:w-1/3">
          <h2 class="text-5xl text-white font-bold leading-tight mb-4">Our 18 years of achievements</h2>
          <p class="text-gray-200">With our super powers we have reached this</p>
        </div>
  
        <!-- Right side stats -->
        <div class="grid grid-cols-2 gap-x-16 gap-y-8 lg:w-2/3">
          <!-- Stats (same as original for desktop) -->
          <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments1.svg" alt="Downloads icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">10,000+</div>
              <div class="text-gray-200">Downloads per day</div>
            </div>
          </div>
  
  
            <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments2.svg" alt="Users icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">2 Million</div>
              <div class="text-gray-200">Users</div>
            </div>
          </div>
  
  
           <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments3.svg" alt="Clients icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">500+</div>
              <div class="text-gray-200">Clients</div>
            </div>
          </div>
  
           <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments4.svg" alt="Countries icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">140</div>
              <div class="text-gray-200">Countries</div>
            </div>
          </div>
          
          
        </div>
      </div>
  
      <!-- Tablet/Mobile Layout -->
      <div class="lg:hidden">
        <!-- Header -->
        <div class="mb-12">
          <h2 class="text-4xl font-bold leading-tight mb-4 text-white">Our 18 years of achievements</h2>
          <p class="text-gray-200">With our super powers we have reached this</p>
        </div>
  
        <!-- Stats Grid -->
        <div class="grid md:grid-cols-2 grid-cols-1 gap-8">
          <!-- Stat 1 -->
          <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments1.svg" alt="Downloads icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">10,000+</div>
              <div class="text-gray-200">Downloads per day</div>
            </div>
          </div>
  
          <!-- Stat 2 -->
          <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments2.svg" alt="Users icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">2 Million</div>
              <div class="text-gray-200">Users</div>
            </div>
          </div>
  
          <!-- Stat 3 -->
          <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments3.svg" alt="Clients icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">500+</div>
              <div class="text-gray-200">Clients</div>
            </div>
          </div>
  
          <!-- Stat 4 -->
          <div class="flex items-center gap-4">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAchievments4.svg" alt="Countries icon" class="w-8 h-8 template-image"/>
            <div>
              <div class="text-3xl font-bold mb-1 text-white">140</div>
              <div class="text-gray-200">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  

  
<section class="bg-gray-900"
  data-section-name="saas-dark-mobile-app" 
  data-section-description="SaaS Mobile App Section"
  data-is-section="true"
  data-section-type="saas"
>
  <!-- Main Container -->
  <div class="mx-5 pt-12 md:mx-10 md:pt-20 lg:mx-28 lg:pt-0">
    <!-- Flex Container for Text and Image -->
    <div class="flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-8">
      <!-- Text Section -->
      <div class="w-full lg:w-1/2">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-50 space-y-2">Manage all projects from your mobile</h2>
        <p class="text-base md:text-lg text-gray-300 mt-2">Download the app to manage your projects, keep track of the progress and complete tasks without procrastinating. Stay on track and complete on time!</p>
        <!-- App Store Badges -->
        <div class="flex justify-start gap-4 mt-12">
          <div class="flex flex-col">
            <p class="text-gray-300 mb-2 text-lg font-medium">Get the App</p>
            <div class="flex gap-4">
              <a href="#" class="flex items-center">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGooglePlayDark.svg" alt="Google Play" class="h-8 template-image">
              </a>
              <a href="#" class="flex items-center">
                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAppStoreDark.svg" alt="App Store" class="h-8 template-image">
              </a>
            </div>
          </div>
        </div>
      </div>
      <!-- Image Section -->
      <div class="w-full lg:w-1/2">
        <!-- Mobile -->
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSManageMobile.svg" alt="Mobile App" class="block md:hidden w-full">
        <!-- Tablet -->
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSManageTablet.svg" alt="Mobile App" class="hidden md:block lg:hidden w-full">
        <!-- Desktop -->
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSManage.svg" alt="Mobile App" class="hidden lg:block w-full">
      </div>
    </div>
  </div>
</section>

  
  
  
  <section class="py-20 bg-blue-600 text-white"
         data-section-name="saas-dark-integrations" 
         data-section-description="SaaS Integrations Section"
         data-is-section="true"
         data-section-type="saas" 
  >
    <div class="container mx-auto px-4">
      <div class="flex flex-col lg:flex-row items-center justify-between">
        <!-- Left Content -->
        <div class="lg:w-1/2 lg:pr-20">
          <h2 class="text-5xl font-bold leading-tight mb-6">
            Easy integrations with 170+ tools
          </h2>
          <p class="text-xl text-blue-100">
            Connect Waltz AI with your favourite tools that you use daily and keep things on track.
          </p>
        </div>
  
        <!-- Right Content with Background -->
        <div class="lg:w-1/2 relative mt-12 lg:mt-0">
          <!-- Dark Blue Half Circle Background -->
          <div class="absolute inset-0">
            <img 
              src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSToolsBg.svg" 
              alt="background shape" 
              class="w-full template-image"
            />
          </div>
  
          <!-- Integration Tools Image -->
          <div class="relative">
            <img 
              src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSToolsLogos.svg" 
              alt="Integration tools" 
              class="w-full template-image"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
  
  
  
  
  <footer class="py-12 bg-black relative"
        data-section-name="saas-dark-footer" 
        data-section-description="SaaS Footer Section"
        data-is-section="true"
        data-section-type="saas"
  >
    <div class="container mx-auto px-4">
      <!-- Desktop/Tablet Layout -->
      <div class="hidden md:flex justify-between">
        <!-- Left Side Content -->
        <div class="flex flex-col space-y-8">
          <img 
             src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFooterLogoDark.svg"  
            alt="Waltz AI" 
            class="h-8 w-28 template-image"
          />
          <div class="flex space-x-6">
            <a href="#" class="text-white">Download Now</a>
            <a href="#" class="text-white">License</a>
          </div>
          <div class="flex flex-wrap gap-x-6">
            <a href="#" class="text-white">About</a>
            <a href="#" class="text-white">Features</a>
            <a href="#" class="text-white">Pricing</a>
            <a href="#" class="text-white">News</a>
            <a href="#" class="text-white">Help</a>
            <a href="#" class="text-white">Contact</a>
          </div>
          <div class="text-white">
            © 2024 Waltz AI UI Kit. All rights reserved
          </div>
        </div>
  
        <!-- Right Side Content -->
        <div class="flex flex-col items-end">
          <p class="mb-2 text-gray-200">Get the App</p>
          <div class="flex flex-col space-y-2">
            <img 
              src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAppStoreDark.svg"
              alt="Download on the App Store" 
              class="h-8 template-image"
            />
            <img 
              src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGooglePlayDark.svg"
              alt="Get it on Google Play" 
              class="h-8 template-image"
            />
          </div>
        </div>
      </div>
  
      <!-- Mobile Layout -->
      <div class="md:hidden flex flex-col space-y-8">
        <!-- Logo -->
        <img 
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSFooterLogoDark.svg" 
          alt="Waltz AI" 
          class="h-8 w-28 template-image"
        />
  
        <!-- Primary Links -->
        <div class="flex space-x-6">
          <a href="#" class="text-white">Download Now</a>
          <a href="#" class="text-white">License</a>
        </div>
  
        <!-- Navigation Links -->
        <div class="flex flex-wrap gap-x-6 gap-y-6">
          <a href="#" class="text-white">About</a>
          <a href="#" class="text-white">Features</a>
          <a href="#" class="text-white">Pricing</a>
          <a href="#" class="text-white">News</a>
          <a href="#" class="text-white">Help</a>
          <a href="#" class="text-white">Contact</a>
        </div>
  
        <!-- Copyright -->
        <div class="text-gray-200">
          © 2024 Waltz AI UI Kit. All rights reserved
        </div>
  
        <!-- App Store Links -->
        <div class="space-y-4">
          <p class="text-gray-800 font-medium text-gray-200">Get the App</p>
          <div class="flex flex-col space-y-3">
            <img 
              src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAppStoreDark.svg"
              alt="Download on the App Store" 
              class="h-8 w-28 template-image"
            />
            <img 
              src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGooglePlayDark.svg"
              alt="Get it on Google Play" 
              class="h-8 w-28 template-image"
            />
          </div>
        </div>
      </div>
    </div>
  </footer>

</body>

     
      `,
  attributes: { class: 'fa fa-file-o' }
}

// old code for Manage all projects from your mobile
// <section class="relative bg-gray-900"
// data-section-name="saas-dark-mobile-app" 
// data-section-description="SaaS Mobile App Section"
// data-is-section="true"
// data-section-type="saas"
// >
// <div class="container mx-auto px-4">
// <div class="flex flex-col lg:flex-row items-center justify-between min-h-[600px]">
// <!-- Text Content -->
// <div class="lg:w-1/2 py-20 lg:pr-20">
//  <h2 class="text-5xl font-bold leading-tight text-white mb-4">
//    Manage all projects from your mobile
//  </h2>
//  <p class="text-gray-200 text-lg mb-8 max-w-xl">
//    Download the app to manage your projects, keep track of the progress and complete tasks
//    without procrastinating. Stay on track and complete on time!
//  </p>
//  <!-- App Store Badges -->
//  <div class="flex items-center gap-4 mt-12">
//    <div class="flex flex-col">
//      <p class="text-gray-300 mb-2 text-lg font-medium">Get the App</p>
//      <div class="flex gap-4">
//        <a href="#" class="flex items-center">
//          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSGooglePlayDark.svg" alt="Google Play" class="h-8 template-image">
//        </a>
//        <a href="#" class="flex items-center">
//          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSAppStoreDark.svg" alt="App Store" class="h-8 template-image">
//        </a>
//      </div>
//    </div>
//  </div>
// </div>

// <!-- Image Content -->
// <div class="lg:w-1/2 lg:absolute lg:right-0 lg:top-0 lg:bottom-0 flex items-center justify-center lg:justify-end">
//  <div class="hidden lg:block relative w-full max-w-[560px] h-full">
//    <!-- Phone mockups -->
//    <img 
//      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSManage.svg" 
//      alt="Mobile mockups" 
//      class="w-full h-full template-image  lg:object-cover"
//    />
//  </div>

//   <div class="hidden md:block lg:hidden relative w-full max-w-[400px]">
//    <img 
//      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSManageTablet.svg" 
//      alt="Tablet mockup" 
//      class="w-full h-full object-contain template-image"
//    />
//  </div>

//  <div class="md:hidden relative w-full max-w-[280px]">
//    <img 
//      src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//SaaSManageMobile.svg" 
//      alt="Mobile mockup" 
//      class="w-full h-full object-contain template-image"
//    />
//  </div>

// </div>
// </div>
// </div>
// </section>