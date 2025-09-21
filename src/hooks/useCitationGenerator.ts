import { useState, useCallback } from 'react';
import OpenAI from 'openai';
import { Citation, SourceDetails, CitationStyle } from '../types';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useCitationGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateCitation = useCallback(async (
    sourceDetails: SourceDetails,
    style: CitationStyle,
    projectId: string
  ): Promise<Citation> => {
    setIsGenerating(true);
    setError(null);

    try {
      const prompt = `Generate a ${style} style citation for the following source:
Type: ${sourceDetails.type}
Author: ${sourceDetails.author || 'N/A'}
Title: ${sourceDetails.title}
Publication: ${sourceDetails.publication || 'N/A'}
Year: ${sourceDetails.year || 'N/A'}
URL: ${sourceDetails.url || 'N/A'}
Pages: ${sourceDetails.pages || 'N/A'}
Volume: ${sourceDetails.volume || 'N/A'}
Issue: ${sourceDetails.issue || 'N/A'}
DOI: ${sourceDetails.doi || 'N/A'}
Access Date: ${sourceDetails.accessDate || 'N/A'}

Please provide only the formatted citation text in ${style} style, nothing else.`;

      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert academic citation formatter. Generate precise, accurate citations in the requested academic style (APA, MLA, or Chicago). Return only the formatted citation text.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.1,
      });

      const formattedCitation = completion.choices[0]?.message?.content?.trim() || '';

      if (!formattedCitation) {
        throw new Error('Failed to generate citation');
      }

      const citation: Citation = {
        citationId: `cit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        projectId,
        sourceDetails,
        citationStyle: style,
        formattedCitation,
        timestamp: new Date(),
      };

      return citation;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate citation';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return {
    generateCitation,
    isGenerating,
    error,
  };
}