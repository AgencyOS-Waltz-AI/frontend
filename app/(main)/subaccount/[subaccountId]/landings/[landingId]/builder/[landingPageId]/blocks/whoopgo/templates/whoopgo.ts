import { WhoopGoTemplate } from '../types'

export const websiteTemplate: WhoopGoTemplate = {
  id: 'whoopgo-website',
  label: 'whoopGo ',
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
  <nav class="bg-white" style="height: 80px;">
    <div class="container mx-auto px-16 h-full">
      <!-- Three-column grid layout -->
      <div class="grid grid-cols-12 items-center h-full">
        <!-- Logo - positioned absolutely to maintain overlap -->
        <div class="absolute left-16 top-0" style="z-index: 10;">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_destination.svg" alt="WhoopGo" class="template-image" style="width: auto; height: auto;" />
        </div>

        <!-- Middle Navigation - centered in grid -->
       <div class="col-span-8 col-start-3 flex items-center justify-center" style="padding: 4px 8px; gap: 10px;">
  <button class="px-4 py-2 text-sm text-white flex items-center justify-center" style="border-radius: 999px; background: #E16D38;">Destinations</button>
  <button class="px-4 py-2 text-sm text-white flex items-center justify-center" style="border-radius: 999px; background: #E16D38;">How to Use</button>
  <button class="px-4 py-2 text-sm text-white flex items-center justify-center" style="border-radius: 999px; background: #E16D38;">FAQ</button>
  <button class="px-4 py-2 text-sm text-white flex items-center justify-center" style="border-radius: 999px; background: #E16D38;">About Us</button>
  <button class="px-4 py-2 text-sm text-white flex items-center justify-center" style="border-radius: 999px; background: #E16D38;">Contact Us</button>
</div>




        <!-- Right Side Elements - aligned to end -->
        <div class="col-span-2 col-start-11 flex items-center justify-end gap-4">
    
          <button class="text-sm text-white whitespace-nowrap flex items-center justify-center" style="padding: 4px 8px; border-radius: 999px; background: #3276B6;">Whoop Partners</button>
          
          <div class="flex items-center ">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globe-icon.svg" alt="" class="w-4 h-4 template-image" />
            <select class="border-none bg-transparent text-sm">
              
            </select>
          </div>

        


          <div class="flex items-center gap-2">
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
  <div class="w-full py-2 h-12" style="background-color: #E5C1AA;">
  </div>
</div>

<!-- Hero Section with Swiper -->
      <section class="hero-section relative">
        <div data-gjs-type="swiper-container">
          <div class="swiper-wrapper">
            <div class="swiper-slide relative">
              <!-- Search Field -->
              <div class="absolute top-4 left-0 right-0 z-10 px-14">
                <div class="flex items-center bg-white rounded-lg overflow-hidden">
                  <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
                  <input 
                    type="text" 
                    placeholder="Where can Whoop take you?" 
                    class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none"
                    style="height: 40px;"
                  />
                </div>
              </div>

              <!-- Slide 1 Content -->
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider1.svg" 
                   alt="WhoopGo Slide 1" 
                   style="width: 100%; height: 100%; object-fit: cover;">
              <!-- Text Overlay -->
              <div class="absolute inset-0 flex flex-col justify-center items-center px-14">
                <p class="text-white font-montserrat font-normal text-center text-6xl" 
                   style="-webkit-text-stroke: 1px black; text-stroke: 1px black;">
                  What's the point of going to Ibiza if nobody knows?
                </p>
                <p class="text-white font-montserrat text-2xl font-normal mt-6 self-end">
                  Post. DM. Share. Text. Do it all with Whoop eSim Data.
                </p>
                
                <!-- Ibiza Flag and Data Info -->
                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="margin-right: 100px;">
                  <!-- Flag Image -->
                  <div class="mr-4">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide1Ibiza.svg" 
                         alt="Ibiza Flag" 
                         class="w-16 h-12 template-image" />
                  </div>
                  
                  <!-- Text Content -->
                  <div class="flex flex-col justify-center items-start">
                    <p class="text-white font-montserrat text-3xl">IBIZA</p>
                    <p class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
                  </div>
                </div>
              </div>
            </div>

            
            <div class="swiper-slide relative">
              <!-- Search Field -->
              <div class="absolute top-4 left-0 right-0 z-10 px-14">
                <div class="flex items-center bg-white rounded-lg overflow-hidden">
                  <span class="text-gray-600 font-montserrat font-medium px-4">SEARCH:</span>
                  <input 
                    type="text" 
                    placeholder="Where can Whoop take you?" 
                    class="w-full py-2 px-4 text-gray-700 font-montserrat focus:outline-none"
                    style="height: 40px;"
                  />
                </div>
              </div>

              <!-- Slide Content -->
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider2.svg" 
                   alt="WhoopGo Slide 2" 
                   style="width: 100%; height: 100%; object-fit: cover;">
              <!-- Text Overlay -->
              <div class="absolute inset-0 flex flex-col justify-center items-end px-14 -mt-32">
                <p class="text-black font-montserrat font-normal text-right text-6xl max-w-3xl">
                  FACETIME from FRANCE?
                </p>
                <p class="text-white font-montserrat text-2xl font-normal mt-6">
                  Go ahead! You're on the Worldwide <span class="text-orange-500">e</span>SIM from Whoop Go!
                </p>

                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" 
                     alt="WhoopGo Logo small" 
                     class="flex-shrink-0 mt-6"
                     style="width: 258px; height: 76px;" />
                
                <!-- Feance Flag and Data Info -->
                <div class="fixed bottom-12 right-5 flex items-center justify-end" style="margin-right: 100px;">
                  <!-- Flag Image -->
                  <div class="mr-4">
                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/slide2_France.svg" 
                         alt="France Flag" 
                         class="w-16 h-12 template-image" />
                  </div>
                  
                  <!-- Text Content -->
                  <div class="flex flex-col justify-center items-start">
                    <p class="text-white font-montserrat text-3xl">FRANCE</p>
                    <p class="text-white font-montserrat text-2xl">20 GB / Data Only $39</p>
                  </div>
                </div>
              </div>     
            </div>


            <div class="swiper-slide">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider3.svg?t=2024-12-29T03%3A55%3A13.137Z" 
                   alt="WhoopGo Slide 3" 
                   style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="swiper-slide">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider4.svg?t=2024-12-29T04%3A00%3A34.210Z" 
                   alt="WhoopGo Slide 4" 
                   style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="swiper-slide">
              <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/homeSlider5.svg" 
                   alt="WhoopGo Slide 5" 
                   style="width: 100%; height: 100%; object-fit: cover;">
            </div>
          </div>
          <div class="swiper-pagination"></div>
        </div>

     
<!-- Info Section -->

<section class="relative" style="background-color: #F1986F;">
  <div class="container">
    <!-- Top Banner -->
    <div class="transform -translate-y-8 relative z-10">
      <div
        class="text-center text-white mx-14"
        style="background-color: rgba(225, 109, 56, 0.80);"
      >
        <p class="text-2xl leading-relaxed pt-16">
          Whoop Go! is a cutting-edge eSIM platform that redefines connectivity for global travelers.
          It offers seamless, affordable data roaming in over 190 countries, so you have the freedom
          to talk through your apps, text, chat & post anywhere you travel.
        </p>
        <!-- Let's Talk Button -->
        <div class="flex items-center justify-center pt-12 pb-16">
          <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
          <div class="text-white px-6 py-2 flex items-center" style="border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
            <span class="text-lg font-montserrat">Lets Talk</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Section - now follows naturally -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-14 -mt-8">
      <!-- Left Column - Image -->
      <div class="relative">
        <img
          src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/info_whoopgo.svg"
          alt="View from plane window"
          class="w-full h-auto rounded-lg shadow-lg template-image"
        />
        <div class="absolute inset-0 flex flex-col justify-between p-8 text-white">
          <h2 class="text-4xl font-bold">eSIMple.</h2>
          <div class="text-xl text-right">
            <p>Affordable Data.</p>
            <p>Any Device.</p>
            <p>Anywhere You Travel.</p>
          </div>
        </div>
      </div>

      <!-- Right Column - Text Content -->
      <div>
        <h2 class="text-4xl lg:text-5xl font-bold mb-4 text-white">Never heard of an eSIM?</h2>
        <h3 class="text-2xl lg:text-3xl mb-6 text-white" style="color:#3276B6;">You and everyone else.</h3>
        <p class="text-lg lg:text-xl text-white leading-relaxed mb-8">
          eSIMs are the next frontier of connectivity. They work just like a regular SIM to keep
          you connected, but they are 100% digital for online access anytime and anywhere. Simple
          & easy. Plus, Whoop Go works with your home cell plan and offers access to networks in
          190+ countries to keep you connected around the globe.
        </p>


        
        <!-- Where can Whoop take you Button -->

        
        <div class=" flex items-center ">
  <!-- Mobile Phone Icon -->
  <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
  
  <div class="text-white px-6 py-2 flex items-center " style="border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
    <span class="text-lg font-montserrat">Where can Whoop take you</span>
</div>
</div>
      </div>
    </div>
  </div>
</section>


    <!-- world wide esim by -->

    <section class="relative bg-cover" style="background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/BackgroundWhoopgo1.svg?t=2024-12-26T17%3A59%3A23.979Z'); height:960px;">
  <!-- Top Text and Logo -->
  <div class="container mx-auto px-16 pt-16">
    <div class="text-white">
     <h1 class="text-5xl font-montserrat mb-2">
  The Worldwide <span class="text-orange-500">e</span>SIM<br />
  by/ <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo" class="inline-block template-image" style="width: 459px; height: 135px;" />
</h1>
    </div>
  </div>

  <!-- Orange Banner with Text -->
  <div class="absolute inset-0 flex items-center">
    <div class="w-full  py-14 mt-80" style="background-color:rgba(225, 109, 56, 0.80); ">
      <div class="container mx-auto px-16">
        <p class="text-5xl text-white mb-6" style="font-family: Montserrat; font-style: normal;">
          Talk, Text, Chat, Post – Whoop Go makes it all possible!
        </p>
       <ul class="space-y-3">
  <li class="text-white text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Affordable data for anywhere you travel</li>
  <li class="text-white text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• eSIM for instant data that works with any device & home plan</li>
  <li class="text-white text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Easy to install, user-friendly website</li>
  <li class="text-white text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Access in 190+ Countries</li>
  <li class="text-white text-2xl" style="font-family: Montserrat; font-weight: 500; line-height: 32px;">• Talk, Text, Chat, Post – Whoop Go makes it all possible!</li>
</ul>
      </div>
    </div>
  </div>

  <!-- Bottom Right Get Connected Button -->
 <!-- Bottom Right Get Connected Button -->
<div class="absolute bottom-4 right-16 flex items-center">
  <!-- Mobile Phone Icon -->
  <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileWhoopgo1.svg" alt="" class="w-12 h-12 template-image" />
  
  <!-- Get Connected Button -->
  <div class="text-white px-6 py-2 flex items-center " style="border-radius: 999px; border: 1px solid #FFF; background: #3376B7;">
    <span class="text-lg font-montserrat">Get Connected</span>
</div>
</div>
</section>


    <!-- How it Works Section -->
    <section class="flex-shrink-0" style="background-color: #3376B7; height: 444px;">
  <div class="container mx-auto px-16">
    <div class="grid grid-cols-3 gap-16 items-center"> <!-- Added gap-16 for proper spacing -->
      <!-- Left side - Question Mark Image (spans 1 column) -->
      <div class="col-span-1 mt-12">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/QuestionsWhoopgo.svg" alt="" class="w-full h-auto template-image" />
      </div>

      <!-- Right side - Text Content (spans 2 columns) -->
      <div class="col-span-2 mt-16">
        <h2 class="text-5xl font-normal text-white mb-2" style="font-family: Montserrat;">How does this work?</h2>
        <h2 class="text-5xl text-white mb-6" style="font-family: Montserrat;">How To Get Connected</h3>
        <p class="text-3xl text-white mb-8" style="font-family: Montserrat;">
          Whoop Go makes data easy with our inexpensive online eSims:
        </p>
        <ul class="space-y-4">
          <li class="text-2xl text-white" style="font-family: Montserrat;">• Pick Your Country / Data Plan</li>
          <li class="text-2xl text-white" style="font-family: Montserrat;">• Install your eSIM</li>
          <li class="text-2xl text-white" style="font-family: Montserrat;">• Activate Your Plan!</li>
        </ul>
      </div>
    </div>
  </div>
</section>


    <!-- Footer Section -->

    <footer class="w-[1440px] h-[279px] flex-shrink-0 bg-white px-16 py-12">
        <div class="flex justify-between items-start">
          <!-- Left Column -->
          <div class="flex flex-col space-y-4 ">
        <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Plans</a>
       <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">How to Use</a>
       <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Contact Us</a>
       <a href="#" class="font-montserrat text-[18px]  leading-[24px] text-black ">Whoop for Partners</a>
       </div>

          <!-- Middle Section -->
          <div class="flex flex-col items-center space-y-6 mt-12">
            <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/whoopgo_logo.svg" alt="WhoopGo Logo" class="template-image w-68 h-20" />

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
      
    </div>
  `,
  // attributes: {
  //   class: 'whoopgo-template',
  //   'data-gjs-type': 'whoopgo-website',
  //   'data-template-version': '1.0.0'
  // }
  attributes: { class: 'fa fa-file-o' }
}
