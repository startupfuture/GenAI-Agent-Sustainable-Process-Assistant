
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InputForm from './components/InputForm';
import AdviceCard from './components/AdviceCard';
import ErrorMessage from './components/ErrorMessage';
import { getSustainabilityAdvice, getFinancialAdvice } from './services/geminiService';
import { AdviceResult, Source } from './types';
import { LeafIcon, DollarIcon } from './constants';

const App: React.FC = () => {
  const [productDescription, setProductDescription] = useState<string>('');
  
  const [sustainabilityAdvice, setSustainabilityAdvice] = useState<string | null>(null);
  const [sustainabilitySources, setSustainabilitySources] = useState<Source[]>([]);
  const [isLoadingSustainability, setIsLoadingSustainability] = useState<boolean>(false);

  const [financialAdvice, setFinancialAdvice] = useState<string | null>(null);
  const [financialSources, setFinancialSources] = useState<Source[]>([]);
  const [isLoadingFinancial, setIsLoadingFinancial] = useState<boolean>(false);
  
  const [generalError, setGeneralError] = useState<string | null>(null);

  const handleFetchAdvice = useCallback(async () => {
    if (!productDescription.trim()) {
      setGeneralError("Please describe your product or process first.");
      return;
    }

    setIsLoadingSustainability(true);
    setIsLoadingFinancial(true);
    setGeneralError(null);
    setSustainabilityAdvice(null);
    setSustainabilitySources([]);
    setFinancialAdvice(null);
    setFinancialSources([]);

    try {
      // Fetch advice in parallel
      const [sustainabilityResult, financialResult] = await Promise.all([
        getSustainabilityAdvice(productDescription),
        getFinancialAdvice(productDescription)
      ]);

      setSustainabilityAdvice(sustainabilityResult.text);
      setSustainabilitySources(sustainabilityResult.sources);
      if (sustainabilityResult.text.startsWith("Failed to generate advice") || sustainabilityResult.text.startsWith("API Key not configured")) {
        // Set specific error or keep general one if already set
        setGeneralError(prevError => prevError || sustainabilityResult.text);
      }


      setFinancialAdvice(financialResult.text);
      setFinancialSources(financialResult.sources);
      if (financialResult.text.startsWith("Failed to generate advice") || financialResult.text.startsWith("API Key not configured")) {
         setGeneralError(prevError => prevError || financialResult.text);
      }

    } catch (error: any) {
      console.error("Error fetching advice:", error);
      setGeneralError(error.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoadingSustainability(false);
      setIsLoadingFinancial(false);
    }
  }, [productDescription]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto mb-8">
          <InputForm
            productDescription={productDescription}
            setProductDescription={setProductDescription}
            onSubmit={handleFetchAdvice}
            isLoading={isLoadingSustainability || isLoadingFinancial}
          />
        </div>

        {generalError && (
          <div className="max-w-3xl mx-auto mb-6">
            <ErrorMessage message={generalError} />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          <AdviceCard
            title="Sustainability Insights"
            icon={<LeafIcon className="w-7 h-7" />}
            advice={sustainabilityAdvice}
            sources={sustainabilitySources}
            isLoading={isLoadingSustainability}
          />
          <AdviceCard
            title="Financial Viability"
            icon={<DollarIcon className="w-7 h-7" />}
            advice={financialAdvice}
            sources={financialSources}
            isLoading={isLoadingFinancial}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
    