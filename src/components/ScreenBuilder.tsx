import React from 'react';
import { FormInput } from './FormInput';

interface Screen {
  id: string;
  name: string;
  route: string;
  component: string;
  parameters: string;
}

interface ScreenBuilderProps {
  screens: Screen[];
  onUpdate: (screens: Screen[]) => void;
}

export const ScreenBuilder: React.FC<ScreenBuilderProps> = ({ screens, onUpdate }) => {
  const addScreen = () => {
    const newScreen: Screen = {
      id: Date.now().toString(),
      name: '',
      route: '',
      component: '',
      parameters: ''
    };
    onUpdate([...screens, newScreen]);
  };

  const updateScreen = (id: string, field: keyof Screen, value: string) => {
    onUpdate(screens.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeScreen = (id: string) => {
    onUpdate(screens.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-4">
      {screens.map((screen, idx) => (
        <div key={screen.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-semibold text-gray-700">Screen {idx + 1}</h4>
            <button onClick={() => removeScreen(screen.id)} className="text-red-500 hover:text-red-700">
              Remove
            </button>
          </div>
          <FormInput label="Name" value={screen.name} onChange={(v) => updateScreen(screen.id, 'name', v)} required />
          <FormInput label="Route" value={screen.route} onChange={(v) => updateScreen(screen.id, 'route', v)} placeholder="/screen-name" />
          <FormInput label="Component" value={screen.component} onChange={(v) => updateScreen(screen.id, 'component', v)} placeholder="ComponentName" />
          <FormInput label="Parameters (JSON)" value={screen.parameters} onChange={(v) => updateScreen(screen.id, 'parameters', v)} placeholder='{"key": "value"}' />
        </div>
      ))}
      <button onClick={addScreen} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        + Add Screen
      </button>
    </div>
  );
};
