import React from 'react';

interface JSONPreviewProps {
  data: any;
  onCopy: () => void;
}

export const JSONPreview: React.FC<JSONPreviewProps> = ({ data, onCopy }) => {
  const jsonString = JSON.stringify(data, null, 2);

  return (
    <div className="bg-gray-900 rounded-lg p-6 relative">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold">JSON Preview</h3>
        <button
          onClick={onCopy}
          className="px-4 py-2 bg-emerald-600 text-white text-sm rounded hover:bg-emerald-700 transition"
        >
          Copy JSON
        </button>
      </div>
      <pre className="text-emerald-400 text-sm overflow-auto max-h-96 font-mono">
        {jsonString}
      </pre>
    </div>
  );
};
