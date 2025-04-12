import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { ANTHROPIC_API_KEY } from "@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/AIPlugin/AIConstants";

interface SectionContextRequest {
  projectData: {
    pages?: Array<{
      id: string;
      type: string;
      frames: Array<{
        component: {
          type: string;
          components: any[];
          stylable?: string[];
          [key: string]: any;
        };
      }>;
    }>;
    assets?: any[];
    styles?: any[];
    css?: string;
    html?: string;
    [key: string]: any;
  };
  sectionId: string;
  editRequest: string;
}

interface SectionContextResponse {
  success: boolean;
  contextPrompts: string[];
  sectionDescription: string;
  error?: string;
}

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { projectData, sectionId, editRequest }: SectionContextRequest = await req.json();
    
    if (!projectData || !sectionId || !editRequest) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Extract the full HTML structure
    const fullHtml = projectData.html || '';
    const cssStyling = projectData.css || '';
    
    // Find the section in the HTML 
    const sectionRegex = new RegExp(`<[^>]*?(?:id=["']${sectionId}["'][^>]*?|[^>]*?id=["']${sectionId}["'])[^>]*?>([\\s\\S]*?)<\\/section>`, 'i');
    const sectionMatch = fullHtml.match(sectionRegex);
    
    if (!sectionMatch) {
      return NextResponse.json(
        { success: false, error: `Section with ID '${sectionId}' not found in the HTML` },
        { status: 404 }
      );
    }

    const sectionHtml = sectionMatch[0];
    
    // Use Claude to analyze the page and generate context prompts
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 4000,
      system: `You are an expert web developer assistant that helps analyze website content and structure to provide context for editing specific sections.
      
      Your task is to:
      1. Analyze the full HTML and CSS of a page
      2. Identify the purpose and content of the specified section by ID
      3. Extract key information about the page as a whole
      4. Generate relevant context prompts that will help edit the section while maintaining consistency with the rest of the page
      
      For each context prompt, focus on:
      - The overall theme and purpose of the website
      - The color scheme, typography, and design language
      - The content structure and flow between sections
      - The target audience and messaging style
      
      Your response should be in JSON format with:
      - contextPrompts: An array of strings with relevant context information 
      - sectionDescription: A concise description of the target section's current content and purpose
      
      Return ONLY valid JSON with these fields.`,
      messages: [
        {
          role: "user",
          content: `Analyze this web page and generate context prompts for editing section ID: "${sectionId}".
          
          The user wants to: ${editRequest}
          
          Full HTML:
          ${fullHtml}
          
          CSS:
          ${cssStyling}
          
          Target Section HTML:
          ${sectionHtml}
          
          Return a JSON response with contextPrompts and sectionDescription.`,
        },
      ],
    });

    // Extract the response text
    let responseText = '';
    if (response.content && response.content.length > 0) {
      for (const content of response.content) {
        if (content.type === 'text') {
          responseText += content.text;
        }
      }
    }

    // Clean and parse the response
    let cleanedResponse = responseText.trim();
    
    // Remove markdown code blocks if present
    cleanedResponse = cleanedResponse.replace(/```json\s*/g, '');
    cleanedResponse = cleanedResponse.replace(/```\s*$/g, '');
    cleanedResponse = cleanedResponse.replace(/```/g, '');
    
    // Extract the JSON object if it's embedded in text
    const jsonMatch = cleanedResponse.match(/(\{[\s\S]*\})/);
    if (jsonMatch) {
      cleanedResponse = jsonMatch[0];
    }
    
    // Parse the JSON response
    const parsedResponse = JSON.parse(cleanedResponse);
    
    return NextResponse.json({
      success: true,
      contextPrompts: parsedResponse.contextPrompts || [],
      sectionDescription: parsedResponse.sectionDescription || "",
    });
    
  } catch (error) {
    console.error("Error processing section context request:", error);
    return NextResponse.json({ 
      success: false, 
      error: "Failed to process section context request",
      contextPrompts: [],
      sectionDescription: "",
    }, { status: 500 });
  }
}