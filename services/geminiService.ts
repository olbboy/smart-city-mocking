import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDashboardInsights = async (metrics: any) => {
  try {
    const prompt = `
      You are an advanced AI analyst for a Smart City dashboard (C-VISION).
      Analyze the following operational metrics and provide 3 concise, actionable insights.
      Focus on efficiency, safety anomalies, or resource allocation.
      
      Metrics:
      ${JSON.stringify(metrics)}

      Return the response as a JSON array of objects with 'title' and 'description' keys.
      Do not include markdown code blocks.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return [
      { title: "Analysis Unavailable", description: "Could not generate insights at this time." }
    ];
  }
};

export const chatWithAssistant = async (history: { role: 'user' | 'model', text: string }[], newMessage: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      })),
      config: {
        systemInstruction: "You are C-VISION AI, a helpful assistant for smart city management. You help operators analyze incidents, suggest dispatch routes, and explain dashboard data. Keep answers professional, concise, and futuristic."
      }
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the city grid. Please try again.";
  }
};

export const generateComplexReport = async (incidentId: string, details: string) => {
    // Uses the Pro model for complex reasoning/reporting
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: `Generate a detailed incident report for Incident #${incidentId}. 
            Details: ${details}. 
            Include: Executive Summary, Timeline reconstruction, and Recommended Preventative Measures.
            Use a formal government report tone.`,
            config: {
                thinkingConfig: { thinkingBudget: 1024 } // Enable thinking for deeper analysis
            }
        });
        return response.text;
    } catch (e) {
        console.error(e);
        return "Failed to generate report.";
    }
}
