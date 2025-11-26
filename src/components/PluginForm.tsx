import React, { useState } from 'react';
import { FormInput } from './FormInput';
import { FormTextarea } from './FormTextarea';
import { ScreenBuilder } from './ScreenBuilder';
import { ActionBuilder } from './ActionBuilder';
import { APIBuilder } from './APIBuilder';
import { JSONPreview } from './JSONPreview';

interface PluginData {
  name: string;
  description: string;
  version: string;
  author: string;
  screens: any[];
  actions: any[];
  apis: any[];
}

interface PluginFormProps {
  onSubmit: (data: PluginData) => void;
}

export const PluginForm: React.FC<PluginFormProps> = ({ onSubmit }) => {
  const [pluginName, setPluginName] = useState('');
  const [description, setDescription] = useState('');
  const [version, setVersion] = useState('1.0.0');
  const [author, setAuthor] = useState('');
  const [screens, setScreens] = useState<any[]>([]);
  const [actions, setActions] = useState<any[]>([]);
  const [apis, setApis] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('metadata');
  const [showPreview, setShowPreview] = useState(false);

  const pluginData: PluginData = {
    name: pluginName,
    description,
    version,
    author,
    screens: screens.map(({ id, ...rest }) => rest),
    actions: actions.map(({ id, ...rest }) => rest),
    apis: apis.map(({ id, ...rest }) => rest)
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(pluginData);
  };

  const copyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(pluginData, null, 2));
    alert('JSON copied to clipboard!');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex border-b mb-6">
              {['metadata', 'screens', 'actions', 'apis'].map(tab => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium capitalize ${
                    activeTab === tab
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'metadata' && (
              <div>
                <FormInput label="Plugin Name" value={pluginName} onChange={setPluginName} required placeholder="My Awesome Plugin" />
                <FormTextarea label="Description" value={description} onChange={setDescription} placeholder="Describe your plugin..." rows={4} />
                <FormInput label="Version" value={version} onChange={setVersion} placeholder="1.0.0" />
                <FormInput label="Author" value={author} onChange={setAuthor} placeholder="Your Name" />
              </div>
            )}

            {activeTab === 'screens' && <ScreenBuilder screens={screens} onUpdate={setScreens} />}
            {activeTab === 'actions' && <ActionBuilder actions={actions} onUpdate={setActions} />}
            {activeTab === 'apis' && <APIBuilder apis={apis} onUpdate={setApis} />}

            <div className="mt-6 flex gap-4">
              <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
                Generate Plugin
              </button>
              <button type="button" onClick={() => setShowPreview(!showPreview)} className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
                {showPreview ? 'Hide' : 'Show'} Preview
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          {showPreview && <JSONPreview data={pluginData} onCopy={copyJSON} />}
        </div>
      </div>
    </form>
  );
};
