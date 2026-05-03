/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const geminiService = {
  async generateProductDescription(productName: string, fabric: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Act as an expert B2B e-commerce copywriter. Generate a compelling, SEO-optimized product description 
        for a high-quality bulk hosiery product named "${productName}" made of "${fabric}". 
        Manufactured by Sagun Readymade Udhyog in Biratnagar, Nepal. 
        Highlight 30+ years of manufacturing experience, fabric quality, and wholesale pricing.
        Keep it professional and concise.`,
      });
      return response.text || "Description coming soon...";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Expertly crafted hosiery from Sagun Readymade Udhyog. Quality guaranteed.";
    }
  },

  async answerB2BQuery(query: string, context?: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are the AI Sales Assistant for Sagun Readymade Udhyog, a premier hosiery manufacturer in Nepal since 1994.
          Your goal is to help B2B and B2C customers. 
          Provide technical details about fabrics, explain wholesale tier pricing, and guide users to the "Custom Order Desk" for bespoke designs.
          Mention our location in Biratnagar when relevant. Be professional, warm, and efficiency-focused.`,
        },
        contents: `${context ? `Context: ${context}\n` : ""}User Query: ${query}`,
      });
      return response.text || "I'd be happy to help with your inquiry. Could you please provide more details?";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I apologize, I'm having trouble connecting. Please use our contact form for inquiries.";
    }
  }
};
