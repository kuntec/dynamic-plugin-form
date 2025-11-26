import React from 'react';

interface PluginDisplayProps {
  plugin: any;
  onDownload: () => void;
}

export const PluginDisplay: React.FC<PluginDisplayProps> = ({ plugin, onDownload }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto mt-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{plugin.name}</h2>
          <p className="text-gray-600">{plugin.description}</p>
          <div className="flex gap-4 mt-3 text-sm text-gray-500">
            <span>Version: {plugin.version}</span>
            <span>Author: {plugin.author}</span>
          </div>
        </div>
        <button
          onClick={onDownload}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-semibold"
        >
          Download JSON
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-blue-600">{plugin.screens.length}</div>
          <div className="text-sm text-gray-600">Screens</div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-emerald-600">{plugin.actions.length}</div>
          <div className="text-sm text-gray-600">Actions</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-purple-600">{plugin.apis.length}</div>
          <div className="text-sm text-gray-600">APIs</div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-6">
        <h3 className="text-white font-semibold mb-4">Generated JSON</h3>
        <pre className="text-emerald-400 text-sm overflow-auto max-h-96 font-mono">
          {JSON.stringify(plugin, null, 2)}
        </pre>
      </div>
    </div>
  );
};
