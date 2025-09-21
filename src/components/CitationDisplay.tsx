import React, { useState } from 'react';
import { Copy, Check, Save, Download } from 'lucide-react';
import { Citation } from '../types';

interface CitationDisplayProps {
  citation: Citation;
  onSave?: (citation: Citation) => void;
  showSaveButton?: boolean;
}

export function CitationDisplay({ citation, onSave, showSaveButton = true }: CitationDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citation.formattedCitation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy citation:', err);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(citation);
    }
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {citation.citationStyle} Citation
          </h3>
          <p className="text-sm text-text-secondary">
            Generated on {citation.timestamp.toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="btn-ghost flex items-center space-x-1"
            title="Copy citation"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span className="text-sm">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          
          {showSaveButton && onSave && (
            <button
              onClick={handleSave}
              className="btn-secondary flex items-center space-x-1"
              title="Save to project"
            >
              <Save className="h-4 w-4" />
              <span className="text-sm">Save</span>
            </button>
          )}
        </div>
      </div>

      <div className="bg-gray-50 rounded-md p-4 border-l-4 border-l-primary">
        <p className="text-text-primary leading-relaxed font-mono text-sm">
          {citation.formattedCitation}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <h4 className="text-sm font-medium text-text-primary mb-2">Source Details:</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-text-secondary">Type:</span>
            <span className="ml-2 text-text-primary capitalize">{citation.sourceDetails.type}</span>
          </div>
          <div>
            <span className="text-text-secondary">Title:</span>
            <span className="ml-2 text-text-primary">{citation.sourceDetails.title}</span>
          </div>
          {citation.sourceDetails.author && (
            <div>
              <span className="text-text-secondary">Author:</span>
              <span className="ml-2 text-text-primary">{citation.sourceDetails.author}</span>
            </div>
          )}
          {citation.sourceDetails.year && (
            <div>
              <span className="text-text-secondary">Year:</span>
              <span className="ml-2 text-text-primary">{citation.sourceDetails.year}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}