
import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { CopyIcon } from './icons/CopyIcon';
import { RefreshIcon } from './icons/RefreshIcon';

interface EmailOutputProps {
  email: string;
  isLoading: boolean;
  onGenerateAnother: () => void;
}

export const EmailOutput: React.FC<EmailOutputProps> = ({ email, isLoading, onGenerateAnother }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (email) {
      const subjectMatch = email.match(/Subject:\s*(.*)/);
      const emailSubject = subjectMatch ? subjectMatch[1] : 'Generated Email';
      const emailBody = subjectMatch ? email.substring(subjectMatch[0].length).trim() : email;
      
      setSubject(emailSubject);
      setBody(emailBody);
    }
  }, [email]);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (isLoading && !email) {
    return (
      <div className="w-full bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/80 text-center">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="h-4 bg-slate-200 rounded w-1/3"></div>
          <div className="h-3 bg-slate-200 rounded w-full"></div>
          <div className="h-3 bg-slate-200 rounded w-5/6"></div>
          <div className="h-3 bg-slate-200 rounded w-full"></div>
          <div className="h-3 bg-slate-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  if (!email) {
    return null;
  }

  return (
    <div className={`transition-opacity duration-700 ease-in-out ${email ? 'opacity-100' : 'opacity-0'}`}>
      <div className="w-full bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden">
        <div className="p-4 sm:p-6 bg-slate-50/70 border-b border-slate-200/80 flex justify-between items-center">
          <h3 className="font-semibold text-slate-800 truncate" title={subject}>{subject}</h3>
          <div className="flex items-center space-x-2">
             <Button onClick={handleCopy} variant="secondary">
              <CopyIcon className="w-4 h-4 mr-1.5" />
              {isCopied ? 'Copied!' : 'Copy Email'}
            </Button>
            <Button onClick={onGenerateAnother} variant="secondary" disabled={isLoading}>
              <RefreshIcon className="w-4 h-4 mr-1.5" />
              Another
            </Button>
          </div>
        </div>
        <div className="p-4 sm:p-6 text-slate-600 whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
          {body}
        </div>
      </div>
    </div>
  );
};
