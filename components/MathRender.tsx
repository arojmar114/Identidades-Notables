import React from 'react';

interface MathRenderProps {
  expression: string;
  className?: string;
}

const MathRender: React.FC<MathRenderProps> = ({ expression, className = "" }) => {
  // Simple parser to handle ^ for superscripts
  // e.g. "x^2 + 2ab" -> <span>x<sup>2</sup> + 2ab</span>
  
  const parseMath = (text: string) => {
    const parts = text.split(/(\^[\w\d]+|\^[({].*?[})])/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('^')) {
        const content = part.replace(/[\^(){}]/g, '');
        return <sup key={index} className="text-[0.7em]">{content}</sup>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <span className={`font-mono inline-block ${className}`}>
      {parseMath(expression)}
    </span>
  );
};

export default MathRender;
