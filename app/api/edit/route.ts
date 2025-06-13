/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { ANTHROPIC_API_KEY } from "@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/AIPlugin/AIConstants";
import { cookies } from 'next/headers';
interface ComponentAttributes {
  id?: string;
  style?: string;
  [key: string]: any;
}

interface GrapesJSComponent {
  id?: string;
  attributes?: ComponentAttributes;
  components?: GrapesJSComponent[];
  [key: string]: any;
}

interface EditRequest {
  component: GrapesJSComponent;
  elementId: string;
  instruction: string;
}
const anthropic = new Anthropic({
  apiKey: ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const cookieStore = cookies();
    const accessToken = cookieStore.get('sb-access-token')?.value;
    
    // Configure base URL for the credit API
    const baseURL = process.env.NEXT_PUBLIC_MATOMO_API_URL;
    
    // Set up headers for the credit API calls
    const apiHeaders: HeadersInit = { 
      'accept': 'application/json'
    };
    
    // Add authorization if available
    if (accessToken) {
      apiHeaders['authorization'] = `Bearer ${accessToken}`;
    } else {
      console.warn("No access token found in cookies");
    }
    try {
      const validateResponse = await fetch(`${baseURL}/credit/validate?feature=web-page-editing`, {
        method: 'POST',
        headers: apiHeaders
      });
      
      if (!validateResponse.ok) {
        return NextResponse.json({ 
          success: false, 
          error: "Insufficient credits for web page editing" 
        }, { status: 403 });
      }
    } catch (error) {
      console.error("Error validating credits:", error);
      return NextResponse.json({ 
        success: false, 
        error: "Failed to validate credits" 
      }, { status: 403 });
    }
    const { component, elementId, instruction }: EditRequest = await req.json();
    
    if (!component || !elementId || !instruction) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }
    // Handle ID mismatch
    const targetId = component.attributes?.id && component.attributes.id !== elementId 
      ? component.attributes.id 
      : elementId;
 
    if (targetId !== elementId) {
      console.warn(`ID mismatch: elementId "${elementId}" doesn't match component.attributes.id "${targetId}"`);
    }

    const simplifiedComponent = simplifyComponent(component, elementId);

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      system: `You are an expert GrapesJS component editor for a visual webpage builder.

COMPONENT STRUCTURE UNDERSTANDING:
- You will receive a GrapesJS component in JSON format
- Components can have: content, attributes (including style), components (children), classes
- Each component has a unique ID that must be preserved

INSTRUCTION ANALYSIS:
- Carefully analyze the user's editing instruction
- Identify exactly what needs to be changed (style, content, structure, etc.)
- Only modify what was explicitly requested - preserve everything else
- For text changes: modify only the text content
- For style changes: only update the style attribute
- For layout changes: carefully update the structure preserving existing elements
- For adding content: integrate new content while preserving existing

STYLE HANDLING:
- For style changes, always use CSS-valid properties and values
- For colors, use standard CSS color values (hex, rgb, rgba)
- For background-color changes: use 'background-color: #value;'
- For text color changes: use 'color: #value;'
- Ensure important styles have !important flag if needed
- Styles should be coherent with existing design

MEDIA HANDLING:
- For images only use Unsplash URLs (https://source.unsplash.com/...)
- For icons only use cdn3.iconfinder.com with valid URLs

RESPONSE FORMAT:
- Return only the modified component as a clean JSON object
- Do NOT include any markdown formatting, code blocks, or explanatory text
- Ensure the component maintains its original ID
- Preserve all properties not affected by the edit request

Above all, ensure the component remains structurally valid after your edits.`,
      messages: [
        {
          role: "user",
          content: `Edit this GrapesJS component:
          
${JSON.stringify(simplifiedComponent, null, 2)}
          
Element ID to modify: ${targetId}
Instruction: ${instruction}
          
Return only the modified component JSON without any explanations or code blocks.`,
        },
      ],
    });

    let responseText = '';
    if (response.content && response.content.length > 0) {
      for (const content of response.content) {
        if (content.type === 'text') {
          responseText += content.text;
        }
      }
    }

    // Process the response
    try {
      let cleanedResponse = responseText.trim();
      
      // Clean up any potential markdown or code block formatting
      cleanedResponse = cleanedResponse.replace(/```json\s*/g, '');
      cleanedResponse = cleanedResponse.replace(/```\s*$/g, '');
      cleanedResponse = cleanedResponse.replace(/```/g, '');
      
      // Extract JSON object if surrounded by other text
      const jsonMatch = cleanedResponse.match(/(\{[\s\S]*\})/);
      if (jsonMatch) {
        cleanedResponse = jsonMatch[0];
      }
      
      const parsedComponent = JSON.parse(cleanedResponse);

      // Ensure ID and styles are preserved
      if (parsedComponent) {
        // Always preserve the ID
        parsedComponent.id = targetId;
        if (!parsedComponent.attributes) {
          parsedComponent.attributes = {};
        }
        parsedComponent.attributes.id = targetId;
        
        // Carefully merge styles
        if (component.attributes && component.attributes.style) {
          if (!parsedComponent.attributes.style) {
            parsedComponent.attributes.style = component.attributes.style;
          } else {
            // Intelligently merge styles based on instruction type
            const originalStyles = parseStyleString(component.attributes.style || '');
            const newStyles = parseStyleString(parsedComponent.attributes.style || '');
            
            // For specific style instructions, merge strategically
            const isStyleUpdate = instruction.toLowerCase().includes('style') || 
                                  instruction.toLowerCase().includes('color') || 
                                  instruction.toLowerCase().includes('background') ||
                                  instruction.toLowerCase().includes('font') ||
                                  instruction.toLowerCase().includes('margin') ||
                                  instruction.toLowerCase().includes('padding');
                                  
            // For style updates, prefer new styles but keep original ones not being updated
            const mergedStyles = isStyleUpdate 
              ? { ...originalStyles, ...newStyles }
              : { ...newStyles, ...originalStyles };
            
            // Convert merged styles back to string
            parsedComponent.attributes.style = Object.entries(mergedStyles)
              .map(([key, value]) => `${key}: ${value}`)
              .join('; ') + ';';
          }
        }
        
        // Preserve other critical attributes if they weren't specifically changed
        const isContentUpdate = instruction.toLowerCase().includes('text') || 
                               instruction.toLowerCase().includes('content') ||
                               instruction.toLowerCase().includes('write') ||
                               instruction.toLowerCase().includes('change the wording');
                               
        // For non-content updates, ensure we maintain original content structure
        if (!isContentUpdate && component.content && !parsedComponent.content) {
          parsedComponent.content = component.content;
        }
        
        // Preserve classes if not explicitly changed
        const isClassUpdate = instruction.toLowerCase().includes('class');
        if (!isClassUpdate && component.classes && !parsedComponent.classes) {
          parsedComponent.classes = component.classes;
        }
      }

      // Special case handling for various instruction types
      const isSimpleStyleUpdate = parsedComponent.attributes && 
                                 parsedComponent.attributes.style && 
                                 (instruction.toLowerCase().includes('color') || 
                                  instruction.toLowerCase().includes('background') ||
                                  instruction.toLowerCase().includes('font') ||
                                  instruction.toLowerCase().includes('border') ||
                                  instruction.toLowerCase().includes('style'));
      
      if (isSimpleStyleUpdate) {
        try {
          await fetch(`${baseURL}/credit/consume?feature=web-page-editing`, {
            method: 'POST',
            headers: apiHeaders
          });
        } catch (error) {
          console.error("Error consuming credits:", error);
        }
        // Create a minimal component with just the style updates
        const updatedComponent = {...component};
        if (!updatedComponent.attributes) {
          updatedComponent.attributes = {};
        }
        updatedComponent.attributes.style = parsedComponent.attributes.style;
        
        return NextResponse.json({ 
          success: true, 
          component: updatedComponent,
          updateType: 'style'
        });
      }
      try {
        await fetch(`${baseURL}/credit/consume?feature=web-page-editing`, {
          method: 'POST',
          headers: apiHeaders
        });
      } catch (error) {
        console.error("Error consuming credits:", error);
      }
      return NextResponse.json({ 
        success: true, 
        component: parsedComponent,
        updateType: 'full'
      });
    } catch (error) {
      console.error("Failed to parse AI response:", error);
      
      // Fallback parsing for style-based changes
      if (instruction.toLowerCase().includes('background') || 
          instruction.toLowerCase().includes('color') || 
          instruction.toLowerCase().includes('style')) {
        const styleMatch = responseText.match(/style":\s*"([^"]*)"/);
        if (styleMatch && styleMatch[1]) {
          const updatedComponent = {...component};
          if (!updatedComponent.attributes) {
            updatedComponent.attributes = {};
          }
          updatedComponent.attributes.style = styleMatch[1];
          return NextResponse.json({ 
            success: true, 
            component: updatedComponent,
            updateType: 'style-fallback'
          });
        }
      }
      
      return NextResponse.json({ 
        success: false, 
        error: "Invalid JSON response",
        rawResponse: responseText.substring(0, 1000)
      }, { status: 500 });
    }
  } catch (error) {
    console.error("Error processing edit request:", error);
    return NextResponse.json({ 
      success: false, 
      error: "Failed to process edit request" 
    }, { status: 500 });
  }
}

function simplifyComponent(component: GrapesJSComponent, targetId: string): GrapesJSComponent {
  // If this is the target component, return it directly
  if (component.attributes && component.attributes.id === targetId) {
    return component;
  }
  
  // Otherwise create a simplified version with only the relevant path
  const simplified: GrapesJSComponent = {
    ...component,
    components: []
  };
  
  if (component.components && component.components.length > 0) {
    for (const child of component.components) {
      const simplifiedChild = simplifyComponent(child, targetId);
      if ((simplifiedChild.components && simplifiedChild.components.length > 0) || 
          (simplifiedChild.attributes && simplifiedChild.attributes.id === targetId)) {
        simplified.components?.push(simplifiedChild);
      }
    }
  }
  
  return simplified;
}

function parseStyleString(styleString: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!styleString) return result;
  
  const styles = styleString.split(';');
  for (const style of styles) {
    if (!style.trim()) continue;
    const parts = style.split(':');
    if (parts.length >= 2) {
      const property = parts[0].trim();
      const value = parts.slice(1).join(':').trim();
      if (property && value) {
        result[property] = value;
      }
    }
  }
  return result;
}