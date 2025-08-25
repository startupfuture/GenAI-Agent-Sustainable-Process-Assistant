
import React from 'react';
import { LightBulbIcon } from '../constants';

interface InputFormProps {
  productDescription: string;
  setProductDescription: (description: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({
  productDescription,
  setProductDescription,
  onSubmit,
  isLoading,
}) => {
  return (
    <div className="bg-white p-6 shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold text-slate-700 mb-4">Describe Your Product or Process</h2>
      <textarea
        className="w-full h-40 p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow duration-150 ease-in-out resize-y"
        placeholder="e.g., Manufacturing process for cotton t-shirts, packaging for electronic gadgets, logistics for a food delivery service..."
        value={productDescription}
        onChange={(e) => setProductDescription(e.target.value)}
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading || !productDescription.trim()}
        className="mt-4 w-full flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <LightBulbIcon className="w-5 h-5 mr-2" />
        {isLoading ? 'Analyzing...' : 'Get Sustainability & Financial Advice'}
      </button>
    </div>
  );
};

export default InputForm;
    