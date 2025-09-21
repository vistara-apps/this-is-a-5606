import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateCitation(formData, style, sourceType) {
  const prompt = `Generate a ${style} style citation for the following ${sourceType}:

Author(s): ${formData.author}
Title: ${formData.title}
Year: ${formData.year}
${sourceType === 'journal' ? `Journal: ${formData.journal}` : ''}
${sourceType === 'journal' && formData.volume ? `Volume: ${formData.volume}` : ''}
${sourceType === 'journal' && formData.issue ? `Issue: ${formData.issue}` : ''}
${sourceType === 'journal' && formData.pages ? `Pages: ${formData.pages}` : ''}
${sourceType === 'journal' && formData.doi ? `DOI: ${formData.doi}` : ''}
${sourceType === 'book' && formData.publisher ? `Publisher: ${formData.publisher}` : ''}
${sourceType === 'book' && formData.city ? `City: ${formData.city}` : ''}
${sourceType === 'website' && formData.url ? `URL: ${formData.url}` : ''}

Please provide only the properly formatted citation text, nothing else.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert academic citation formatter. Generate accurate citations following the exact formatting rules for the specified style. Only return the citation text, no explanations or additional content."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.1,
    });

    return completion.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error generating citation:', error);
    
    // Fallback: Generate a basic citation manually
    return generateFallbackCitation(formData, style, sourceType);
  }
}

function generateFallbackCitation(formData, style, sourceType) {
  const { author, title, year, journal, volume, issue, pages, publisher, city, url, doi } = formData;
  
  switch (style) {
    case 'APA':
      if (sourceType === 'journal') {
        let citation = `${author} (${year}). ${title}. ${journal}`;
        if (volume) citation += `, ${volume}`;
        if (issue) citation += `(${issue})`;
        if (pages) citation += `, ${pages}`;
        if (doi) citation += `. https://doi.org/${doi}`;
        return citation + '.';
      } else if (sourceType === 'book') {
        return `${author} (${year}). ${title}. ${publisher ? publisher + '.' : ''}`;
      } else if (sourceType === 'website') {
        return `${author} (${year}). ${title}. ${url ? `Retrieved from ${url}` : ''}`;
      }
      break;
      
    case 'MLA':
      if (sourceType === 'journal') {
        let citation = `${author}. "${title}." ${journal}`;
        if (volume) citation += ` vol. ${volume}`;
        if (issue) citation += `, no. ${issue}`;
        if (year) citation += `, ${year}`;
        if (pages) citation += `, pp. ${pages}`;
        return citation + '.';
      } else if (sourceType === 'book') {
        return `${author}. ${title}. ${publisher}, ${year}.`;
      } else if (sourceType === 'website') {
        return `${author}. "${title}." Web. ${year}. ${url || ''}.`;
      }
      break;
      
    case 'Chicago':
      if (sourceType === 'journal') {
        let citation = `${author}. "${title}." ${journal}`;
        if (volume) citation += ` ${volume}`;
        if (issue) citation += `, no. ${issue}`;
        if (year) citation += ` (${year})`;
        if (pages) citation += `: ${pages}`;
        if (doi) citation += `. https://doi.org/${doi}`;
        return citation + '.';
      } else if (sourceType === 'book') {
        return `${author}. ${title}. ${city ? city + ': ' : ''}${publisher}, ${year}.`;
      } else if (sourceType === 'website') {
        return `${author}. "${title}." Accessed ${new Date().toLocaleDateString()}. ${url || ''}.`;
      }
      break;
  }
  
  return `${author} (${year}). ${title}.`;
}