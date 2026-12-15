/**
 * Supported AI model providers that can be plugged in during Step 3.
 */
export type AIProviderName = "gemini" | "openai";

/**
 * Input passed to any AI provider implementation.
 */
export interface AICompletionRequest {
  /** Optional instructions that guide the AI's role and tone. */
  systemPrompt?: string;
  /** The main prompt or user question sent to the model. */
  prompt: string;
  /** Optional upper limit on response length. */
  maxTokens?: number;
}

/**
 * Standardized response returned to API routes and UI components.
 */
export interface AICompletionResponse {
  /** Generated text returned by the AI model. */
  text: string;
  /** Which provider handled the request. */
  provider: AIProviderName;
}

/**
 * Modular contract that every AI adapter (Gemini, OpenAI, etc.) will implement.
 * Keeping this interface separate ensures UI and API routes do not depend on one SDK.
 */
export interface AIProvider {
  name: AIProviderName;
  generateText(request: AICompletionRequest): Promise<AICompletionResponse>;
}
