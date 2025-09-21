import React, { useState } from 'react';
import { Sparkles, Copy, Save, Check, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { generateCitation } from '../utils/citationGenerator';

const CitationGenerator = ({ onCitationGenerated, currentProject }) => {
  const [style, setStyle] = useState('APA');
  const [sourceType, setSourceType] = useState('journal');
  const [formData, setFormData] = useState({
    author: '',
    title: '',
    year: '',
    journal: '',
    volume: '',
    issue: '',
    pages: '',
    url: '',
    doi: '',
    publisher: '',
    city: ''
  });
  const [generatedCitation, setGeneratedCitation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [paid, setPaid] = useState(false);

  const { createSession } = usePaymentContext();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleGenerateCitation = async () => {
    if (!formData.author || !formData.title) {
      setError('Author and title are required fields.');
      return;
    }

    if (!paid) {
      try {
        await createSession();
        setPaid(true);
      } catch (err) {
        setError('Payment required to generate citation. Please connect your wallet and try again.');
        return;
      }
    }

    setIsGenerating(true);
    setError('');

    try {
      const citation = await generateCitation(formData, style, sourceType);
      setGeneratedCitation(citation);
    } catch (err) {
      setError('Failed to generate citation. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (generatedCitation) {
      await navigator.clipboard.writeText(generatedCitation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = () => {
    if (generatedCitation) {
      const citation = {
        citationId: Date.now().toString(),
        sourceDetails: formData,
        citedStyle: style,
        formattedCitation: generatedCitation,
        timestamp: new Date().toISOString(),
        sourceType
      };
      onCitationGenerated(citation);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const getFieldsForSourceType = () => {
    const baseFields = ['author', 'title', 'year'];
    
    switch (sourceType) {
      case 'journal':
        return [...baseFields, 'journal', 'volume', 'issue', 'pages', 'doi'];
      case 'book':
        return [...baseFields, 'publisher', 'city'];
      case 'website':
        return [...baseFields, 'url'];
      default:
        return baseFields;
    }
  };

  const getFieldLabel = (field) => {
    const labels = {
      author: 'Author(s)',
      title: 'Title',
      year: 'Year',
      journal: 'Journal Name',
      volume: 'Volume',
      issue: 'Issue',
      pages: 'Pages',
      doi: 'DOI',
      publisher: 'Publisher',
      city: 'City',
      url: 'URL'
    };
    return labels[field] || field;
  };

  const fieldsToShow = getFieldsForSourceType();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-text-primary mb-4">Generate Citation</h2>
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
          Enter your source details below and let AI generate a perfectly formatted citation for you.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Input Form */}
        <div className="card space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-text-primary">Source Information</h3>
            
            {/* Style and Source Type Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="input-group">
                <label className="block text-sm font-medium text-text-primary">Citation Style</label>
                <select 
                  value={style} 
                  onChange={(e) => setStyle(e.target.value)}
                  className="input"
                >
                  <option value="APA">APA</option>
                  <option value="MLA">MLA</option>
                  <option value="Chicago">Chicago</option>
                </select>
              </div>
              
              <div className="input-group">
                <label className="block text-sm font-medium text-text-primary">Source Type</label>
                <select 
                  value={sourceType} 
                  onChange={(e) => setSourceType(e.target.value)}
                  className="input"
                >
                  <option value="journal">Journal Article</option>
                  <option value="book">Book</option>
                  <option value="website">Website</option>
                </select>
              </div>
            </div>

            {/* Dynamic Fields */}
            <div className="space-y-4">
              {fieldsToShow.map(field => (
                <div key={field} className="input-group">
                  <label className="block text-sm font-medium text-text-primary">
                    {getFieldLabel(field)}
                    {['author', 'title'].includes(field) && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  <input
                    type="text"
                    value={formData[field]}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className="input"
                    placeholder={`Enter ${getFieldLabel(field).toLowerCase()}`}
                  />
                </div>
              ))}
            </div>

            {error && (
              <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-md">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-700">{error}</span>
              </div>
            )}

            <button
              onClick={handleGenerateCitation}
              disabled={isGenerating}
              className="w-full btn btn-primary flex items-center justify-center space-x-2 py-3"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isGenerating ? 'Generating...' : paid ? 'Generate Citation' : 'Generate Citation ($0.50)'}</span>
            </button>
          </div>
        </div>

        {/* Generated Citation */}
        <div className="card space-y-4">
          <h3 className="text-xl font-bold text-text-primary">Generated Citation</h3>
          
          {generatedCitation ? (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-md border-l-4 border-primary">
                <p className="text-sm text-text-primary leading-relaxed">
                  {generatedCitation}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCopy}
                  className="btn btn-secondary flex items-center justify-center space-x-2 flex-1"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
                
                <button
                  onClick={handleSave}
                  className="btn btn-primary flex items-center justify-center space-x-2 flex-1"
                >
                  {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                  <span>{saved ? 'Saved!' : `Save to ${currentProject?.projectName || 'Project'}`}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">Your generated citation will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CitationGenerator;