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

  
  


<!-- Connectivity for customers-->

<section 
  class="relative" 
  style="
    background-image: url('https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/howtoworkbg1.svg'); 
    background-position: center; 
    height: 560px;
  ">

<div class="absolute inset-0 flex items-center">
  <div class="w-full">
   
     <h2 class="lg:text-6xl md:text-5xl text-4xl text-white font-extrabold font-montserrat text-center">
         Whoop Go, <span style="color:#E16D38;"> easy </span> 
      to use , built to <span style="color:#E16D38;"> perform </span> !
        </h2>
    
  
  </div>
</div>

</section>






<!-- 3 cards -->


<section class="py-20" style="background: #3376B7;">
  <div class="container mx-auto px-4 md:px-4 lg:px-0 ">
  

    <div class="text-center mb-8">
      <h2 class="text-white lg:text-5xl md:text-3xl text-2xl mb-4 font-extrabold font-montserrat" >
        Get Connected 
      </h2>

      <p class="text-white lg:text-2xl md:text-xl text-sm max-w-xl mx-auto text-center font-montserrat">
    Whoop Go makes data on-the-go easy with our inexpensive online <span style="color:#E16D38;">e</span>SIMs. Just follow the 
        <span style="color:#E16D38;"> 3 simple steps</span> needed to get online.
      </p>
    </div>


    <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-white mb-12">
     
      <div class="flex flex-col items-center  space-y-4 md:space-y-4 lg:space-y-2 ">
        <div class="bg-[#E16D38] p-6  ">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/globeworld.svg" 
            alt="API" 
            class="w-16 h-16"
          />
        </div>
        <h2 class="lg:text-2xl font-bold text-sm font-montserrat">Pick Your Country / Data Plan</h3>
        <p class="font-montserrat">
        Munich for Oktoberfest? Family in Oaxaca? Street Food in Saigon? Whoop has you covered!
        </p>
      </div>

     
      <div class="flex flex-col items-center space-y-4 md:space-y-4 lg:space-y-2 ">
        <div class="bg-[#E16D38]  p-6 ">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/mobileglobe.svg" 
            alt="Store" 
            class="w-16 h-16"
          />
        </div>
        <h2 class="lg:text-2xl text-sm font-bold font-montserrat">Install your <span style="color:#E16D38;">e</span>SIM</h3>
        <p class="font-montserrat">
          You want to resell our eSIMs through your business using the Whoop Go brand
        </p>
      </div>

     
      <div class="flex flex-col items-center  space-y-4 md:space-y-4 lg:space-y-2  ">
        <div class="bg-[#E16D38]  p-6 ">
          <img 
            src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/aeroplaneglobe.svg" 
            alt="Business" 
            class="w-16 h-16"
          />
        </div>
        <h2 class="lg:text-2xl text-sm font-bold font-montserrat">Activate Your Plan</h3>
        <p class="font-montserrat">
       Upon arrival just flip the switch to turn on instant, stress-free  connectivity!
        </p>
      </div>
    </div>


    <div class="text-center font-montserrat" text-white text-2xl mb-6 font-extrabold">
     <p>Whoop! It’s that simple so let’s GO!!! </p>
    </div>
   
    <div class="text-center">
      <a href="https://portal.whoopgo.com" class="inline-block">
  <button class="px-8 py-3 rounded-full text-xl font-extrabold font-montserrat" style="color:white;font-family: montserrat;background-color:#E16D38;">
    Ready to Take Off?
  </button>
</a>
    </div>
  </div>
</section>






<!-- Need Help Section -->
<section class="grid md:grid-cols-2 grid-cols-1 gap-8 py-0 ">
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





                       


 

  `,
  attributes: { class: 'fa fa-file-o' }
}
