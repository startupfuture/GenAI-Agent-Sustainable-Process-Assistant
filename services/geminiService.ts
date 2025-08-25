
import { GoogleGenAI, GenerateContentResponse, Part } from "@google/genai";
import { AdviceResult, GroundingChunk, Source } from "../types";
import { GEMINI_MODEL_NAME } from "../constants";

// Ensure API_KEY is set in the environment.
// For local development, you might use a .env file and a library like dotenv,
// or set it directly in your shell. For this project, we assume it's globally available.
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY environment variable not set.");
  // In a real app, you might want to throw an error or handle this more gracefully.
}
const ai = new GoogleGenAI({ apiKey: apiKey || "MISSING_API_KEY" });


const parseSources = (response: GenerateContentResponse): Source[] => {
  const sources: Source[] = [];
  const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
  if (groundingMetadata?.groundingChunks) {
    groundingMetadata.groundingChunks.forEach((chunk: GroundingChunk) => { // Explicitly type chunk
      if (chunk.web && chunk.web.uri) {
        sources.push({
          uri: chunk.web.uri,
          title: chunk.web.title || chunk.web.uri,
        });
      }
    });
  }
  return sources;
};

const generateAdvice = async (
  productDescription: string,
  adviceTypePrompt: string
): Promise<AdviceResult> => {
  if (!apiKey) {
    return { text: "API Key not configured. Please set the API_KEY environment variable.", sources: [] };
  }
  try {
    const fullPrompt = `${adviceTypePrompt}\n\nProduct/Process Description: "${productDescription}"\n\nPlease format your advice with clear headings and bullet points for readability. If providing web sources, ensure they are relevant and credible.`;
    
    const contents: Part[] = [{text: fullPrompt}];

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: contents,
      config: {
        tools: [{ googleSearch: {} }], // Enable Google Search grounding
        // Not using thinkingConfig: { thinkingBudget: 0 } to allow for higher quality responses
      }
    });

    const text = response.text;
    const sources = parseSources(response);
    
    return { text, sources };

  } catch (error: any) {
    console.error(`Error generating ${adviceTypePrompt.substring(0,20)} advice:`, error);
    let errorMessage = "An unexpected error occurred while fetching advice.";
    if (error.message) {
        errorMessage = error.message;
    }
    if (error.status && error.statusText) {
        errorMessage = `API Error ${error.status}: ${error.statusText}. ${error.message || ''}`;
    }
    // Check for specific Gemini API error details if available
    if (error.response && error.response.data && error.response.data.error) {
        errorMessage = `Gemini API Error: ${error.response.data.error.message}`;
    }
    return { text: `Failed to generate advice. ${errorMessage}`, sources: [] };
  }
};

export const getSustainabilityAdvice = async (productDescription: string): Promise<AdviceResult> => {
  const prompt = `Provide detailed and actionable advice on how to make the described product/production process more sustainable. Cover aspects like: 
- Raw material sourcing (e.g., recycled, renewable, ethically sourced alternatives)
- Manufacturing process improvements (e.g., energy efficiency, water conservation, waste minimization techniques, renewable energy adoption)
- Packaging solutions (e.g., biodegradable materials, recyclable designs, minimalism)
- Distribution and logistics strategies (e.g., carbon-neutral shipping, local sourcing optimization, efficient routing)
- End-of-life considerations (e.g., designing for recyclability, implementing take-back programs, promoting circular economy principles).`;
  return generateAdvice(productDescription, prompt);
};

export const getFinancialAdvice = async (productDescription: string): Promise<AdviceResult> => {
  const prompt = `Provide comprehensive financial advice related to implementing sustainable practices for the described product/production process. Include:
- Potential cost savings (e.g., from reduced energy/material consumption, lower waste disposal fees, optimized resource utilization)
- Investment opportunities (e.g., in green technologies, energy-efficient equipment, sustainability certifications, ROI analysis for these)
- Available financial incentives (e.g., grants, subsidies, tax credits for sustainability initiatives - mention general types if specific local ones are unknown)
- Market advantages (e.g., enhanced brand reputation, access to new eco-conscious customer segments, potential for premium pricing, competitive differentiation).`;
  return generateAdvice(productDescription, prompt);
};
    