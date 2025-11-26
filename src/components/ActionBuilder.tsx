import React from 'react';
import { FormInput } from './FormInput';

interface Action {
  id: string;
  name: string;
  trigger: string;
  handler: string;
  validation: string;
}

interface ActionBuilderProps {
  actions: Action[];
  onUpdate: (actions: Action[]) => void;
}

export const ActionBuilder: React.FC<ActionBuilderProps> = ({ actions, onUpdate }) => {
  const addAction = () => {
    const newAction: Action = {
      id: Date.now().toString(),
      name: '',
      trigger: '',
      handler: '',
      validation: ''
    };
    onUpdate([...actions, newAction]);
  };

  const updateAction = (id: string, field: keyof Action, value: string) => {
    onUpdate(actions.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const removeAction = (id: string) => {
    onUpdate(actions.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-4">
      {actions.map((action, idx) => (
        <div key={action.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-semibold text-gray-700">Action {idx + 1}</h4>
            <button onClick={() => removeAction(action.id)} className="text-red-500 hover:text-red-700">
              Remove
            </button>
          </div>
          <FormInput label="Name" value={action.name} onChange={(v) => updateAction(action.id, 'name', v)} required />
          <FormInput label="Trigger Type" value={action.trigger} onChange={(v) => updateAction(action.id, 'trigger', v)} placeholder="onClick, onSubmit, etc." />
          <FormInput label="Handler Function" value={action.handler} onChange={(v) => updateAction(action.id, 'handler', v)} placeholder="handleAction" />
          <FormInput label="Validation Rules" value={action.validation} onChange={(v) => updateAction(action.id, 'validation', v)} placeholder='{"required": true}' />
        </div>
      ))}
      <button onClick={addAction} className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">
        + Add Action
      </button>
    </div>
  );
};
