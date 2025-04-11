/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { ANTHROPIC_API_KEY } from "@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/AIPlugin/AIConstants";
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
      system: `You are an expert web developer assistant that helps edit website elements.
      You will be given a GrapesJS component in JSON format, an element ID to target, and an instruction.
      Your task is to modify only the specified element based on the instruction.
      For background color changes, add a style attribute with background-color property.
      For text color changes, add !important to the style attribute.
      Return ONLY the modified component JSON with no explanations or markdown formatting.
      For images only use Unsplash images with valid URL.
      For iconss only use icons from cdn3.iconfinder.com , use only valid urls  .
      Do not include any text before or after the JSON.
      Do not use markdown code blocks.
      Just return the raw JSON object.`,
      messages: [
        {
          role: "user",
          content: `Edit this GrapesJS component:
          
          ${JSON.stringify(simplifiedComponent, null, 2)}
          
          Element ID to modify: ${targetId}
          Instruction: ${instruction}
          
          Return only the modified component JSON with no explanations.`,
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
      
      cleanedResponse = cleanedResponse.replace(/```json\s*/g, '');
      cleanedResponse = cleanedResponse.replace(/```\s*$/g, '');
      cleanedResponse = cleanedResponse.replace(/```/g, '');
      
      const jsonMatch = cleanedResponse.match(/(\{[\s\S]*\})/);
      if (jsonMatch) {
        cleanedResponse = jsonMatch[0];
      }
      
      const parsedComponent = JSON.parse(cleanedResponse);

      // Ensure ID and styles are preserved
      if (parsedComponent) {
        parsedComponent.id = targetId;
        if (!parsedComponent.attributes) {
          parsedComponent.attributes = {};
        }
        parsedComponent.attributes.id = targetId;
        
        // Always preserve the original style attribute
        if (component.attributes && component.attributes.style) {
          if (!parsedComponent.attributes.style) {
            parsedComponent.attributes.style = component.attributes.style;
          } else {
            // Merge styles instead of replacing
            const originalStyles = parseStyleString(component.attributes.style || '');
            const newStyles = parseStyleString(parsedComponent.attributes.style || '');
            const mergedStyles = { ...originalStyles, ...newStyles };
            
            // Convert merged styles back to string
            parsedComponent.attributes.style = Object.entries(mergedStyles)
              .map(([key, value]) => `${key}: ${value}`)
              .join('; ') + ';';
          }
        }
      }

      // Special case for any style changes
      if (parsedComponent.attributes && parsedComponent.attributes.style) {
        const updatedComponent = {...component};
        if (!updatedComponent.attributes) {
          updatedComponent.attributes = {};
        }
        updatedComponent.attributes.style = parsedComponent.attributes.style;
        return NextResponse.json({ 
          success: true, 
          component: updatedComponent
        });
      }
      
      return NextResponse.json({ 
        success: true, 
        component: parsedComponent 
      });
    } catch (error) {
      console.error("Failed to parse AI response:", error);
      
      if (instruction.toLowerCase().includes('background') || instruction.toLowerCase().includes('color')) {
        const styleMatch = responseText.match(/style":\s*"([^"]*)"/);
        if (styleMatch && styleMatch[1]) {
          const updatedComponent = {...component};
          if (!updatedComponent.attributes) {
            updatedComponent.attributes = {};
          }
          updatedComponent.attributes.style = styleMatch[1];
          return NextResponse.json({ 
            success: true, 
            component: updatedComponent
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
  if (component.attributes && component.attributes.id === targetId) {
    return component;
  }
  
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