// <div class="relative">
// <form action="#" method="GET"
//     class="relative flex items-center mb-20 md:mb-20 lg:mb-0"
//     role="search" aria-label="Search destinations">

//     <!-- Left Icon -->
//     <div
//         class="absolute left-0 py-2.5 px-1.5 md:py-5 md:pl-4 md:pr-1.5 lg:py-5 lg:pl-4 lg:pr-1.5 input-search-left-icon">
//         <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
//             alt="Location icon"
//             class="flex-shrink-0 w-6 h-6 template-image"
//             aria-hidden="true">
//     </div>

//     <input type="text" name="destination" data-gjs-type="search-with-dropdown"
//         placeholder="Where can Whoop take you?" aria-label="Search destinations"
//         class="w-full pl-6 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 input-search-text text-sm md:text-base lg:text-base placeholder:text-sm md:placeholder:text-base">

//     <!-- Dropdown -->
//     <div id="dropdown-list"
//         class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
//         <ul id="suggestions" class="py-2"></ul>
//     </div>

//     <!-- Right Search Button -->
//     <div
//         class="absolute right-1 md:right-2 lg:right-1 py-1 md:py-2 lg:py-2 pr-1 md:pr-2 lg:pr-1">
//         <div class="flex items-center justify-center w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12 rounded-full"
//             style="background-color: #E16D38;">
//             <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
//                 xmlns="http://www.w3.org/2000/svg">
//                 <path fill-rule="evenodd" clip-rule="evenodd"
//                     d="M15.8453 17.3663C14.5006 18.3913 12.8214 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11C19 13.0713 18.2128 14.9587 16.9214 16.3794C16.9479 16.3975 16.9736 16.4175 16.9983 16.4394L21.4983 20.4394C21.8079 20.7146 21.8357 21.1887 21.5606 21.4983C21.2854 21.8079 20.8113 21.8357 20.5017 21.5606L16.0017 17.5606C15.9373 17.5033 15.8851 17.4375 15.8453 17.3663ZM17.5 11C17.5 14.5899 14.5899 17.5 11 17.5C7.41015 17.5 4.5 14.5899 4.5 11C4.5 7.41015 7.41015 4.5 11 4.5C14.5899 4.5 17.5 7.41015 17.5 11Z"
//                     fill="white" />
//             </svg>
//         </div>
//     </div>
// </form>
// </div>

import { WhoopGoTemplate } from '../types'

export const searchTemplate: WhoopGoTemplate = {
  id: 'whoopgo-search',
  label: 'WhoopGo Search Bar',
  category: 'Templates',
  metadata: {
    name: 'WhoopGo Search Bar',
    description:
      'A full-featured search page template with all necessary sections',
    version: '1.0.0'
  },
  content: `
  <style>
    form{
        border-radius: 0 !important;
        border: none !important;
        box-shadow: none !important;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        margin-left: 0 !important;
    }
</style>

<div class="relative">
<form action="#" method="GET"
    class="relative flex items-center mb-20 md:mb-20 lg:mb-0"
    role="search" aria-label="Search destinations">

    <!-- Left Icon -->
    <div
        class="absolute left-30 py-2.5 px-1.5 md:py-5 md:pl-4 md:pr-1.5 lg:py-5 lg:pl-4 lg:pr-1.5 input-search-left-icon">
        <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
            alt="Location icon"
            class="flex-shrink-0 w-6 h-6 template-image"
            aria-hidden="true">
    </div>

    <input type="text" name="destination" data-gjs-type="search-with-dropdown"
        placeholder="Where can Whoop take you?" aria-label="Search destinations"
        class="w-full pl-6 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 input-search-text text-sm md:text-base lg:text-base placeholder:text-sm md:placeholder:text-base">

    <!-- Dropdown -->
    <div id="dropdown-list"
        class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
        <ul id="suggestions" class="py-2"></ul>
    </div>

    <!-- Right Search Button -->
</form>
</div>
`,
  attributes: { class: 'fa fa-file-o' }
}