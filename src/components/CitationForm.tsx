import React, { useState } from 'react';
import { Plus, BookOpen, Globe, Newspaper, FileText } from 'lucide-react';
import { SourceDetails, CitationStyle } from '../types';

interface CitationFormProps {
  onSubmit: (sourceDetails: SourceDetails, style: CitationStyle) => void;
  isGenerating: boolean;
}

const sourceTypes = [
  { value: 'book', label: 'Book', icon: BookOpen },
  { value: 'journal', label: 'Journal Article', icon: FileText },
  { value: 'website', label: 'Website', icon: Globe },
  { value: 'newspaper', label: 'Newspaper', icon: Newspaper },
  { value: 'other', label: 'Other', icon: Plus },
] as const;

const citationStyles: { value: CitationStyle; label: string }[] = [
  { value: 'APA', label: 'APA (7th Edition)' },
  { value: 'MLA', label: 'MLA (9th Edition)' },
  { value: 'Chicago', label: 'Chicago (17th Edition)' },
];

export function CitationForm({ onSubmit, isGenerating }: CitationFormProps) {
  const [sourceDetails, setSourceDetails] = useState<SourceDetails>({
    type: 'book',
    title: '',
  });
  const [style, setStyle] = useState<CitationStyle>('APA');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceDetails.title.trim()) return;
    onSubmit(sourceDetails, style);
  };

  const updateField = (field: keyof SourceDetails, value: string) => {
    setSourceDetails(prev => ({ ...prev, [field]: value }));
  };

  const selectedSourceType = sourceTypes.find(type => type.value === sourceDetails.type)!;
  const Icon = selectedSourceType.icon;

  return (
    <form onSubmit={handleSubmit} className="card space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
          <Icon className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary">Generate Citation</span>
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Create Your Citation</h2>
        <p className="text-text-secondary">Fill in the source details and select your preferred citation style</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Source Type
          </label>
          <select
            value={sourceDetails.type}
            onChange={(e) => updateField('type', e.target.value)}
            className="input-field"
          >
            {sourceTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Citation Style
          </label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value as CitationStyle)}
            className="input-field"
          >
            {citationStyles.map(styleOption => (
              <option key={styleOption.value} value={styleOption.value}>
                {styleOption.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Title *
          </label>
          <input
            type="text"
            value={sourceDetails.title}
            onChange={(e) => updateField('title', e.target.value)}
            className="input-field"
            placeholder="Enter the title of the source"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Author(s)
            </label>
            <input
              type="text"
              value={sourceDetails.author || ''}
              onChange={(e) => updateField('author', e.target.value)}
              className="input-field"
              placeholder="Last, First M."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Publication Year
            </label>
            <input
              type="text"
              value={sourceDetails.year || ''}
              onChange={(e) => updateField('year', e.target.value)}
              className="input-field"
              placeholder="YYYY"
            />
          </div>
        </div>

        {sourceDetails.type !== 'website' && (
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Publication/Publisher
            </label>
            <input
              type="text"
              value={sourceDetails.publication || ''}
              onChange={(e) => updateField('publication', e.target.value)}
              className="input-field"
              placeholder="Publisher name or journal name"
            />
          </div>
        )}

        {sourceDetails.type === 'website' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Website URL
              </label>
              <input
                type="url"
                value={sourceDetails.url || ''}
                onChange={(e) => updateField('url', e.target.value)}
                className="input-field"
                placeholder="https://example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Access Date
              </label>
              <input
                type="date"
                value={sourceDetails.accessDate || ''}
                onChange={(e) => updateField('accessDate', e.target.value)}
                className="input-field"
              />
            </div>
          </div>
        )}

        {sourceDetails.type === 'journal' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Volume
              </label>
              <input
                type="text"
                value={sourceDetails.volume || ''}
                onChange={(e) => updateField('volume', e.target.value)}
                className="input-field"
                placeholder="Vol. number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Issue
              </label>
              <input
                type="text"
                value={sourceDetails.issue || ''}
                onChange={(e) => updateField('issue', e.target.value)}
                className="input-field"
                placeholder="Issue number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Pages
              </label>
              <input
                type="text"
                value={sourceDetails.pages || ''}
                onChange={(e) => updateField('pages', e.target.value)}
                className="input-field"
                placeholder="pp. 1-10"
              />
            </div>
          </div>
        )}

        {sourceDetails.type === 'journal' && (
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              DOI (if available)
            </label>
            <input
              type="text"
              value={sourceDetails.doi || ''}
              onChange={(e) => updateField('doi', e.target.value)}
              className="input-field"
              placeholder="10.1000/xyz123"
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isGenerating || !sourceDetails.title.trim()}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? 'Generating Citation...' : 'Generate Citation'}
      </button>
    </form>
  );
}