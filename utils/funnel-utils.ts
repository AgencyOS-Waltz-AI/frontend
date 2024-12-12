import { v4 as uuidv4 } from 'uuid';
import prisma from '@/prisma/prisma-client';
import { Prisma } from '@prisma/client';

// Default funnel ID until Matomo API is available
export const DEFAULT_FUNNEL_ID = 347;

interface SectionContent {
  sectionName: string;
  sectionDescription: string;
  contentJson: Prisma.InputJsonValue;
  order: number;
}

// Move blockTypes to the top level since it's used by multiple functions
const blockTypes: Record<string, string> = {
  // grapesjs Blocks from Basic category
  'column1': 'Single Column',
  'column2': 'Two Columns',
  'column3': 'Three Columns',
  'column3-7': 'Asymmetric Columns',
  'text': 'Text Component',
  'link': 'Link Component',
  'image': 'Image Component',
  'video': 'Video Component',
  'map': 'Map Component',
  'header': 'Header Section',
  'footer': 'Footer Section',
  // preset-newsletter Blocks
  "sect100": "Full-width single-cell section",
  "sect50": "Two-cell section (50% each)",
  "sect30": "Three-cell section (33.33% each)",
  "sect37": "Two-cell section (30% and 70%)",
  "button": "Button block",
  "divider": "Divider block",
  "text-sect": "Heading and paragraph block",
  'link-block': 'Link block',
  "quote": "Quote component",
  "grid-items": "Two-component grid",
  "list-items": "Two-item list",
  // grapesjs-tailwind Blocks
  "a1": "Call-to-action block 1",
  "a2": "Call-to-action block 2",
  "a3": "Call-to-action block 3",
  "a4": "Call-to-action block 4",
  "b1": "Blog post block 1",
  "b2": "Blog post block 2",
  "b3": "Blog post block 3",
  "b4": "Blog post block 4",
  "b5": "Blog post block 5",
  "c1": "Contact block 1",
  "c2": "Contact block 2",
  "c3": "Contact block 3",
  "d1": "Content block 1",
  "d2": "Content block 2",
  "d3": "Content block 3",
  "d4": "Content block 4",
  "d5": "Content block 5",
  "d6": "Content block 6",
  "d7": "Content block 7",
  "d8": "Content block 8",
  "e1": "E-commerce block 1",
  "e2": "E-commerce block 2",
  "e3": "E-commerce block 3",
  "f1": "Feature block 1",
  "f2": "Feature block 2",
  "f3": "Feature block 3",
  "f4": "Feature block 4",
  "f5": "Feature block 5",
  "f6": "Feature block 6",
  "f7": "Feature block 7",
  "f8": "Feature block 8",
  "g1": "Gallery block 1",
  "g2": "Gallery block 2",
  "g3": "Gallery block 3",
  "h1": "Header block 1",
  "h2": "Header block 2",
  "h3": "Header block 3",
  "h4": "Header block 4",
  "m1": "Testimonial block 1",
  "m2": "Testimonial block 2",
  "m3": "Testimonial block 3",
  "p1": "Pricing block 1",
  "p2": "Pricing block 2",
  "q1": "Step block 1",
  "q3": "Step block 3",
  "r1": "Hero block 1",
  "r2": "Hero block 2",
  "r3": "Hero block 3",
  "r4": "Hero block 4",
  "r5": "Hero block 5",
  "r6": "Hero block 6",
  "s1": "Statistic block 1",
  "s2": "Statistic block 2",
  "s3": "Statistic block 3",
  "t1": "Team block 1",
  "t2": "Team block 2",
  "t3": "Team block 3",
  "z1": "Footer block 1",
  "z2": "Footer block 2",
  "z3": "Footer block 3",
  "z4": "Footer block 4",
  "z5": "Footer block 5",
};

// Add interfaces for type safety
interface GrapesJSComponent {
  tagName?: string;
  type?: string;
  components?: GrapesJSComponent[];
  attributes?: {
    type?: string;
  };
}

interface GrapesJSProjectData {
  pages?: Array<{
    frames?: Array<{
      component?: {
        components?: GrapesJSComponent[];
      };
    }>;
  }>;
}

export async function syncFunnelData(landingPageId: string) {
  try {
    // Get the landing page data
    const landingPage = await prisma.landingPage.findUnique({
      where: { landingPageId },
      select: {
        url: true,
        aiContentJson: true,
        content: true,
      },
    });

    if (!landingPage || !landingPage.url) {
      throw new Error('Landing page not found or URL not set');
    }

    // Create the page with required fields
    const pageId = uuidv4();
    const page = await prisma.page.upsert({
      where: { pageId },
      create: {
        pageId,
        pageName: 'index.html',
        pageDescription: 'main',
        contentJson: {},
        conversionGoal: 0, // Required by the model
        status: true, // Required by the model
        createdAt: new Date(),
        funnelId: DEFAULT_FUNNEL_ID,
        landingPageId,
      },
      update: {} 
    });

    // Process sections from aiContentJson or content
    const contentData = landingPage.aiContentJson || landingPage.content;
    const sections = extractSections(contentData);

    // Create sections with required fields
    await Promise.all(sections.map(section =>
      prisma.section.create({
        data: {
          sectionId: uuidv4(),
          pageId: page.pageId,
          sectionName: section.sectionName,
          sectionDescription: section.sectionDescription,
          order: section.order,
          contentJson: section.contentJson as Prisma.InputJsonValue,
          status: true, // Required by the model
          createdAt: new Date(),
        }
      })
    ));

    return {
      page,
      sections,
      // tempFunnelId // Include this in response for debugging purposes
    };

  } catch (error) {
    console.error('Error syncing funnel data:', error);
    throw error;
  }
}

function extractSections(content: Prisma.JsonValue): SectionContent[] {
  const sections: SectionContent[] = [];
  let order = 1;

// Handle GrapesJS content structure
//   if (content?.pages?.[0]?.frames?.[0]?.component?.components) {
//     content.pages[0].frames[0].component.components.forEach((component: any) => {
//       // Get section description from tagName or block type
//       const sectionDescription = component.tagName || 
//                                component.attributes?.type || 
//                                getBlockDescription(component);

  // Handle GrapesJS project structure
  //  components.forEach((component) => {
  if (typeof content === 'object' && content !== null) {
    // Check if it's a GrapesJS project data structure
    const projectData = content as GrapesJSProjectData;

    // Extract components from the first page's frame
    const components = projectData?.pages?.[0]?.frames?.[0]?.component?.components;
    
    if (Array.isArray(components)) {
      components.forEach((component: GrapesJSComponent) => {
        // Only process top-level block components
        if (component.tagName || component.type) {
          const sectionDescription = getSectionDescription(component);
          
          sections.push({
            sectionName: `section-${uuidv4()}`,
            sectionDescription,
            contentJson: component as Prisma.InputJsonValue,
            order: order++
          });
        }
      });
    }
  }

  return sections;
}

function getSectionDescription(component: GrapesJSComponent): string {
  // First try to get description from tagName (for structural blocks)
  if (component.tagName) {
    const tagMap: Record<string, string> = {
      'header': 'Header Section',
      'footer': 'Footer Section',
      'section': 'Content Section',
      'nav': 'Navigation Section',
      'main': 'Main Content',
      'article': 'Article Section',
      'aside': 'Sidebar Section'
    };
    return tagMap[component.tagName.toLowerCase()] || 'Content Section';
  }

//   function getBlockDescription(component: GrapesJSComponent): string {
//     // Map common GrapesJS blocks to descriptive names
//     const blockTypes: Record<string, string> = {
//       // grapesjs Blocks from Basic category
//       'column1': 'Single Column',
//       'column2': 'Two Columns',
//       'column3': 'Three Columns',
//       'column3-7': 'Asymmetric Columns',
//       'text': 'Text Component',
//       'link': 'Link Component',
//       'image': 'Image Component',
//       'video': 'Video Component',
//       'map': 'Map Component',
//       'header': 'Header Section',
//       'footer': 'Footer Section',
//       // preset-newsletter Blocks
//       "sect100": "Full-width single-cell section",
//       "sect50": "Two-cell section (50% each)",
//       "sect30": "Three-cell section (33.33% each)",
//       "sect37": "Two-cell section (30% and 70%)",
//       "button": "Button block",
//       "divider": "Divider block",
//       "text-sect": "Heading and paragraph block",
//       'link-block': 'Link block',
//       "quote": "Quote component",
//       "grid-items": "Two-component grid",
//       "list-items": "Two-item list",
//       // grapesjs-tailwind Blocks
//       "a1": "Call-to-action block 1",
//       "a2": "Call-to-action block 2",
//       "a3": "Call-to-action block 3",
//       "a4": "Call-to-action block 4",
//       "b1": "Blog post block 1",
//       "b2": "Blog post block 2",
//       "b3": "Blog post block 3",
//       "b4": "Blog post block 4",
//       "b5": "Blog post block 5",
//       "c1": "Contact block 1",
//       "c2": "Contact block 2",
//       "c3": "Contact block 3",
//       "d1": "Content block 1",
//       "d2": "Content block 2",
//       "d3": "Content block 3",
//       "d4": "Content block 4",
//       "d5": "Content block 5",
//       "d6": "Content block 6",
//       "d7": "Content block 7",
//       "d8": "Content block 8",
//       "e1": "E-commerce block 1",
//       "e2": "E-commerce block 2",
//       "e3": "E-commerce block 3",
//       "f1": "Feature block 1",
//       "f2": "Feature block 2",
//       "f3": "Feature block 3",
//       "f4": "Feature block 4",
//       "f5": "Feature block 5",
//       "f6": "Feature block 6",
//       "f7": "Feature block 7",
//       "f8": "Feature block 8",
//       "g1": "Gallery block 1",
//       "g2": "Gallery block 2",
//       "g3": "Gallery block 3",
//       "h1": "Header block 1",
//       "h2": "Header block 2",
//       "h3": "Header block 3",
//       "h4": "Header block 4",
//       "m1": "Testimonial block 1",
//       "m2": "Testimonial block 2",
//       "m3": "Testimonial block 3",
//       "p1": "Pricing block 1",
//       "p2": "Pricing block 2",
//       "q1": "Step block 1",
//       // "q2": "Step block 2",
//       "q3": "Step block 3",
//       "r1": "Hero block 1",
//       "r2": "Hero block 2",
//       "r3": "Hero block 3",
//       "r4": "Hero block 4",
//       "r5": "Hero block 5",
//       "r6": "Hero block 6",
//       "s1": "Statistic block 1",
//       "s2": "Statistic block 2",
//       "s3": "Statistic block 3",
//       "t1": "Team block 1",
//       "t2": "Team block 2",
//       "t3": "Team block 3",
//       "z1": "Footer block 1",
//       "z2": "Footer block 2",
//       "z3": "Footer block 3",
//       "z4": "Footer block 4",
//       "z5": "Footer block 5",
//     };
  
//     return blockTypes[component.type] || 'Content Section';
//   }
  // import { v4 as uuidv4 } from 'uuid';
  // import prisma from '@/prisma/prisma-client';
  
  // interface SectionContent {
  //   sectionName: string;
  //   sectionDescription: string;
  //   contentJson: any;
  //   order: number;
  // }
  
  // export async function createFunnelPages(landingPageId: string) {
  //   try {
  //     // Get the landing page data
  //     const landingPage = await prisma.landingPage.findUnique({
  //       where: { id: landingPageId },
  //       select: {
  //         url: true,
  //         aiContentJson: true,
  //         content: true,
  //       },
  //     });
  
  //     if (!landingPage || !landingPage.url) {
  //       throw new Error('Landing page not found or URL not set');
  //     }
  
  //     // Create the page
  //     const pageId = uuidv4();
  //     const page = await prisma.page.create({
  //       data: {
  //         pageId,
  //         pageName: `Funnel Page - ${landingPage.url}`,
  //         pageDescription: `Generated from landing page ${landingPage.url}`,
  //         landingPageId,
  //       },
  //     });
  
  //     // Parse content from either aiContentJson or content
  //     const contentData = landingPage.aiContentJson || landingPage.content;
  //     if (!contentData) {
  //       throw new Error('No content found in landing page');
  //     }
  
  //     // Extract sections and their order from the content
  //     const sections = extractSectionsFromContent(contentData);
      
  //     // Create sections
  //     for (const section of sections) {
  //       await prisma.section.create({
  //         data: {
  //           sectionId: uuidv4(),
  //           pageId: page.pageId,
  //           sectionName: section.sectionName,
  //           sectionDescription: section.sectionDescription,
  //           contentJson: section.contentJson,
  //           order: section.order,
  //         },
  //       });
  //     }
  
  //     console.log(`Created page with ${sections.length} sections`);
  //     return page;
  
  //   } catch (error) {
  //     console.error('Error creating funnel pages:', error);
  //     throw error;
  //   }
  // }
  
  // function extractSectionsFromContent(content: any): SectionContent[] {
  //   const sections: SectionContent[] = [];
  //   let order = 1;
  
  //   // Handle GrapesJS content structure
  //   if (content.components) {
  //     content.components.forEach((component: any) => {
  //       if (component.type === 'section' || component.tagName === 'section') {
  //         sections.push({
  //           sectionName: `Section ${order}`,
  //           sectionDescription: component.attributes?.description || `Content 
//   section ${order}`,
//   //           contentJson: component,
//   //           order: order++,
//   //         });
//   //       }
//   //     });
//   //   }
  
//   //   return sections;
//   // }
  

  // Then try to match against block types
  if (component.type) {
    return blockTypes[component.type] || 'Content Section';
  }

  return 'Content Section';
}

