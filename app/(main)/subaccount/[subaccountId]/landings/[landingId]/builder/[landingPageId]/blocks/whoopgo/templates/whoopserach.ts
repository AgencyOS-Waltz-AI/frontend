import { WhoopGoTemplate } from '../types'

export const searchTemplate: WhoopGoTemplate = {
  id: 'whoopgo-search',
  label: 'WhoopGo Search Page',
  category: 'WhoopGo',
  metadata: {
    name: 'WhoopGo Search Page',
    description:
      'A full-featured search page template with all necessary sections',
    version: '1.0.0'
  },
  content: `
<div class="relative">                                    
                        <form action="#" method="GET" class="relative flex items-center">
                            <!-- Location Icon -->
                            <div class="
                                absolute left-0
                                py-2.5 px-1.5 
                                md:py-5 md:pl-4] md:pr-1.5
                                lg:py-5 lg:pl-4 lg:pr-1.5
                            ">
                                <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-location.svg"
                                     alt="Location icon"
                                     class="flex-shrink-0 w-6 h-6 template-image">
                            </div>

                            <!-- Search Input -->
                            <input type="text" 
                                   name="destination"
                                    data-gjs-type="search-with-dropdown"
                                   placeholder="Where can Whoop take data you?" 
                                    class="w-full pl-10 md:pl-14 lg:pl-14 pr-9 md:pr-14 lg:pr-14 py-4 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">                            
                            <!-- Dropdown List -->
                              <div id="dropdown-list" class="absolute z-50 bg-white border rounded-md w-full hidden max-h-60 overflow-auto top-full mt-1">
                                    <ul id="suggestions" class="py-2"></ul>
                                </div>
                            <!-- Search Button -->
                            <div class="
                                absolute right-1 md:right-2 lg:right-1
                                py-1 md:py-2 lg:py-2
                                pr-1 md:pr-2 lg:pr-1
                            ">
                                <button type="submit" 
                                        class="
                                            flex items-center justify-center
                                            w-8 h-8 md:w-12 lg:w-12 md:h-12 lg:h-12
                                            rounded-full"
                                            style="background-color: #E16D38;">
                                    <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/hero-search.svg"
                                         alt="Search icon"
                                         class="w-5 h-5 md:w-6 lg:w-6 md:h-6 lg:h-6 flex-shrink-0 template-image">
                                </button>
                            </div>
                        </form>
                    </div>
  `
}
