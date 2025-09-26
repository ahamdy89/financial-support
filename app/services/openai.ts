import axios, { AxiosError } from "axios";

export interface OpenAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export interface TextGenerationRequest {
  fieldType:
    | "financialSituation"
    | "employmentCircumstances"
    | "applicationReason";
  userInput: string;
}

export interface TextGenerationResponse {
  success: boolean;
  text?: string;
  error?: string;
}

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
const OPENAI_MODEL = "gpt-3.5-turbo";
const REQUEST_TIMEOUT = 30000;

const getApiKey = (): string => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  return apiKey || null;
};

const getSystemPrompt = (
  fieldType: TextGenerationRequest["fieldType"]
): string => {
  const prompts = {
    financialSituation:
      "You are helping someone write about their current financial situation for a financial assistance application. Be empathetic, professional, and specific. Focus on concrete details about their financial hardship.",
    employmentCircumstances:
      "You are helping someone describe their employment circumstances for a financial assistance application. Be clear about their work status, challenges, and how it affects their financial situation.",
    applicationReason:
      "You are helping someone explain their reason for applying for financial assistance. Be honest, compelling, and explain why they need help and how it would benefit them.",
  };
  return prompts[fieldType];
};

const getUserPrompt = (
  fieldType: TextGenerationRequest["fieldType"],
  userInput: string
): string => {
  const basePrompts = {
    financialSituation:
      "Help me describe my current financial situation for a financial assistance application.",
    employmentCircumstances:
      "Help me describe my employment circumstances for a financial assistance application.",
    applicationReason:
      "Help me explain my reason for applying for financial assistance.",
  };

  const basePrompt = basePrompts[fieldType];
  return `${basePrompt} Here's what I want to include: "${userInput}"`;
};

export const generateTextSuggestion = async (
  request: TextGenerationRequest
): Promise<TextGenerationResponse> => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      return {
        success: false,
        error: "OpenAI API key not found.",
      };
    }

    const messages: OpenAIMessage[] = [
      { role: "system", content: getSystemPrompt(request.fieldType) },
      {
        role: "user",
        content: getUserPrompt(request.fieldType, request.userInput),
      },
    ];

    const response = await axios.post<OpenAIResponse>(
      OPENAI_API_URL,
      {
        model: OPENAI_MODEL,
        messages,
        max_tokens: 500,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        timeout: REQUEST_TIMEOUT,
      }
    );

    const generatedText = response.data.choices[0]?.message?.content?.trim();

    if (!generatedText) {
      return {
        success: false,
        error: "No text was generated. Please try again.",
      };
    }

    return { success: true, text: generatedText };
  } catch (error) {

    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;

      if (
        axiosError.code === "ECONNABORTED" ||
        axiosError.message.includes("timeout")
      ) {
        return {
          success: false,
          error: "Request timed out. Please try again.",
        };
      }

      if (axiosError.response?.status === 401) {
        return {
          success: false,
          error: "Invalid API key. Please check your OpenAI API configuration.",
        };
      }

      if (axiosError.response?.status === 429) {
        return {
          success: false,
          error: "Rate limit exceeded. Please wait a moment and try again.",
        };
      }

      if (axiosError.response?.status === 500) {
        return {
          success: false,
          error:
            "OpenAI service is temporarily unavailable. Please try again later.",
        };
      }

      return {
        success: false,
        error: `API request failed: ${axiosError.message}`,
      };
    }

    if (error instanceof Error) {
      return { success: false, error: error.message };
    }

    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
};
