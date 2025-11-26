import React from 'react';
import { FormInput } from './FormInput';

interface API {
  id: string;
  endpoint: string;
  method: string;
  headers: string;
  requestSchema: string;
  responseSchema: string;
}

interface APIBuilderProps {
  apis: API[];
  onUpdate: (apis: API[]) => void;
}

export const APIBuilder: React.FC<APIBuilderProps> = ({ apis, onUpdate }) => {
  const addAPI = () => {
    const newAPI: API = {
      id: Date.now().toString(),
      endpoint: '',
      method: 'GET',
      headers: '',
      requestSchema: '',
      responseSchema: ''
    };
    onUpdate([...apis, newAPI]);
  };

  const updateAPI = (id: string, field: keyof API, value: string) => {
    onUpdate(apis.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const removeAPI = (id: string) => {
    onUpdate(apis.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-4">
      {apis.map((api, idx) => (
        <div key={api.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-semibold text-gray-700">API {idx + 1}</h4>
            <button onClick={() => removeAPI(api.id)} className="text-red-500 hover:text-red-700">
              Remove
            </button>
          </div>
          <FormInput label="Endpoint URL" value={api.endpoint} onChange={(v) => updateAPI(api.id, 'endpoint', v)} placeholder="/api/endpoint" required />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Method</label>
            <select value={api.method} onChange={(e) => updateAPI(api.id, 'method', e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
              <option>PATCH</option>
            </select>
          </div>
          <FormInput label="Headers (JSON)" value={api.headers} onChange={(v) => updateAPI(api.id, 'headers', v)} placeholder='{"Content-Type": "application/json"}' />
          <FormInput label="Request Schema" value={api.requestSchema} onChange={(v) => updateAPI(api.id, 'requestSchema', v)} placeholder='{"field": "type"}' />
          <FormInput label="Response Schema" value={api.responseSchema} onChange={(v) => updateAPI(api.id, 'responseSchema', v)} placeholder='{"data": "object"}' />
        </div>
      ))}
      <button onClick={addAPI} className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        + Add API
      </button>
    </div>
  );
};
