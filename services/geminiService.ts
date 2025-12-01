import { GoogleGenAI, GroundingMetadata } from "@google/genai";
import { SearchResult, ThinkingResult, GroundingSource, GroundingChunk } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses gemini-2.5-flash with Google Search to get real-time data.
 * Focuses on Prices, Reviews, Payouts, and Promos.
 */
export const searchFirmData = async (firmName: string): Promise<SearchResult> => {
  try {
    const prompt = `
      Search for the proprietary trading firm "${firmName}".
      I need a structured summary with the following sections:
      
      1. **Challenge Prices**: List the account sizes and their prices.
      2. **Real Reviews**: Summarize the sentiment from Trustpilot, Reddit, or other review sites. Mention pros and cons.
      3. **Payout Proofs**: Search for "payout certificates" or "payout proof" for this firm and describe what you find (e.g., do traders share certificates frequently?).
      4. **Active Discounts**: Look for current promo codes or discounts (e.g., 10% off, 20% off) and list them.

      Format the output in clear Markdown.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType is NOT allowed with googleSearch
        // responseSchema is NOT allowed with googleSearch
      },
    });

    const text = response.text || "No results found.";
    
    // Extract grounding metadata
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];
    const groundingSources: GroundingSource[] = groundingChunks
      .filter((chunk) => chunk.web?.uri && chunk.web?.title)
      .map((chunk) => ({
        title: chunk.web?.title || "Source",
        url: chunk.web?.uri || "#",
      }));

    // Remove duplicates based on URL
    const uniqueSources = Array.from(new Map(groundingSources.map(item => [item.url, item])).values());

    return {
      text,
      groundingSources: uniqueSources,
    };
  } catch (error) {
    console.error("Search Error:", error);
    throw new Error("Failed to search for firm data. Please try again.");
  }
};

/**
 * Uses gemini-3-pro-preview with Thinking Budget to analyze the firm deeply.
 * Focuses on risk, legitimacy, and hidden rules.
 */
export const analyzeFirmDeeply = async (firmName: string, searchContext?: string): Promise<ThinkingResult> => {
  try {
    const contextSnippet = searchContext ? `Here is some gathered context about the firm: \n${searchContext.substring(0, 1000)}...` : "";
    
    const prompt = `
      Act as a senior financial risk analyst for proprietary trading.
      Perform a deep dive analysis on the firm "${firmName}".
      
      ${contextSnippet}

      Consider:
      - The sustainability of their business model.
      - Hidden rules or "gotchas" often found in their Terms of Service (based on general industry knowledge of this specific firm or similar ones).
      - Red flags vs Green flags.
      - A final verdict: Is it worth the risk for a trader?

      Use your thinking capabilities to provide a nuanced, balanced, and critical perspective.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingBudget: 32768, // Max budget for deep analysis
        },
      },
    });

    return {
      text: response.text || "Analysis could not be generated.",
    };
  } catch (error) {
    console.error("Thinking Error:", error);
    throw new Error("Failed to generate deep analysis.");
  }
};