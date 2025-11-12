
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InputGroup } from './components/InputGroup';
import { SelectGroup } from './components/SelectGroup';
import { Button } from './components/Button';
import { EmailOutput } from './components/EmailOutput';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { generateEmail } from './services/geminiService';
import { TONE_STYLES, EMAIL_PURPOSES } from './constants';
import type { EmailFormData } from './types';

const App: React.FC = () => {
  const [formData, setFormData] = useState<EmailFormData>({
    yourName: '',
    recipientName: '',
    productDescription: '',
    emailPurpose: EMAIL_PURPOSES[0],
    toneStyle: TONE_STYLES[0],
  });
  const [generatedEmail, setGeneratedEmail] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSelectChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleGenerateEmail = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setGeneratedEmail('');
    try {
      const email = await generateEmail(formData);
      setGeneratedEmail(email);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [formData]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <Header />
      <main className="flex-grow w-full max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="space-y-8">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/80">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup
                label="Your Name / Company Name"
                name="yourName"
                value={formData.yourName}
                onChange={handleInputChange}
                placeholder="e.g., Alex from Innovate Inc."
              />
              <InputGroup
                label="Recipient Name / Company Name"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleInputChange}
                placeholder="e.g., Jane at Tech Solutions"
              />
              <div className="md:col-span-2">
                <InputGroup
                  label="Product or Service Description"
                  name="productDescription"
                  value={formData.productDescription}
                  onChange={handleInputChange}
                  placeholder="Describe what you offer, e.g., 'a cutting-edge project management SaaS'"
                  isTextarea={true}
                />
              </div>
              <SelectGroup
                label="Email Purpose"
                name="emailPurpose"
                value={formData.emailPurpose}
                onChange={handleSelectChange}
                options={EMAIL_PURPOSES}
              />
              <SelectGroup
                label="Tone Style"
                name="toneStyle"
                value={formData.toneStyle}
                onChange={handleSelectChange}
                options={TONE_STYLES}
              />
            </div>
          </div>
          <div className="text-center">
            <Button onClick={handleGenerateEmail} disabled={isLoading} size="large">
              <SparklesIcon className="w-5 h-5 mr-2" />
              {isLoading ? 'Generating...' : 'Generate Cold Email'}
            </Button>
          </div>
          
          {error && <p className="text-center text-red-500 mt-4">{error}</p>}
          
          <EmailOutput
            email={generatedEmail}
            isLoading={isLoading}
            onGenerateAnother={handleGenerateEmail}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
