import React from 'react';
import MathRender from './MathRender';
import { IdentityType } from '../types';

interface ReferenceCardProps {
  title: string;
  type: IdentityType;
  formula: string;
  example: string;
  description: string;
}

const ReferenceCard: React.FC<ReferenceCardProps> = ({ title, formula, example, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm mb-4">{description}</p>
        
        <div className="bg-indigo-50 rounded-lg p-4 mb-4 border border-indigo-100">
          <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wide">Fórmula</span>
          <div className="text-xl md:text-2xl text-indigo-900 mt-1 font-medium">
            <MathRender expression={formula} />
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Ejemplo</span>
          <div className="text-lg text-slate-800 mt-1">
            <MathRender expression={example} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferenceCard;
