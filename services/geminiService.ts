import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, Priority } from "../types";

// Initialize the client with the API key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    summaryPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of high-level decisions or distinct discussion points."
    },
    actionItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          task: { type: Type.STRING, description: "Clear, imperative task description." },
          owner: { type: Type.STRING, description: "Person responsible or 'Unassigned'." },
          priority: { 
            type: Type.STRING, 
            enum: ["High", "Medium", "Low"],
            description: "Urgency of the task." 
          },
          speaker: { type: Type.STRING, description: "Person who requested or mentioned the task." }
        },
        required: ["task", "owner", "priority", "speaker"]
      }
    }
  },
  required: ["summaryPoints", "actionItems"]
};

const SYSTEM_INSTRUCTION = `
You are an expert AI Meeting Analyst. Your task is to process raw meeting transcripts into a clear, structured, professional summary and actionable tasks.

Processing Guidelines:
1. Summarization:
   - Remove filler words ("um," "like," "you know") and small talk.
   - Group related points; summarize outcomes rather than play-by-play.
   - Focus on decisions, blockers, deadlines, and key discussion points.
   - Remove repetition and irrelevant conversation.

2. Action Item Extraction:
   - Distinguish owner vs. requestor: if someone requests a task but no one accepts it, owner = "Unassigned".
   - Capture dates exactly as stated (e.g., "next Friday").
   - Convert implicit commitments (e.g., "I'll handle that") into clear tasks.
   - Avoid duplicate tasks; include each task only once.
   - Assign priority: High, Medium, Low. Default to Medium if urgency is not indicated.

3. Speaker Awareness:
   - Preserve speaker names if identifiable. Otherwise, use "Unknown Speaker".
   - Include speaker info for clarity.
`;

export const analyzeTranscript = async (transcript: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: transcript,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      }
    });

    if (!response.text) {
      throw new Error("No response generated from the model.");
    }

    const data = JSON.parse(response.text);
    return data as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze the transcript. Please try again.");
  }
};