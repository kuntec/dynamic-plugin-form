import React, { useState } from 'react';
import { PluginForm } from './PluginForm';
import { PluginDisplay } from './PluginDisplay';

const AppLayout: React.FC = () => {
  const [generatedPlugin, setGeneratedPlugin] = useState<any>(null);

  const handlePluginSubmit = (pluginData: any) => {
    const finalPlugin = {
      ...pluginData,
      createdAt: new Date().toISOString(),
      id: Date.now().toString()
    };
    setGeneratedPlugin(finalPlugin);
  };

  const downloadJSON = () => {
    if (!generatedPlugin) return;
    
    const dataStr = JSON.stringify(generatedPlugin, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${generatedPlugin.name.replace(/\s+/g, '-').toLowerCase()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    setGeneratedPlugin(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="bg-gradient-to-r from-blue-900 to-emerald-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Plugin Configuration Builder</h1>
          <p className="text-xl text-blue-100">Create dynamic plugins with screens, actions, and APIs</p>
        </div>
      </div>

      <div className="py-12 px-6">
        {!generatedPlugin ? (
          <PluginForm onSubmit={handlePluginSubmit} />
        ) : (
          <>
            <PluginDisplay plugin={generatedPlugin} onDownload={downloadJSON} />
            <div className="text-center mt-8">
              <button
                onClick={resetForm}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Create Another Plugin
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AppLayout;
