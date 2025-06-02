"use client";

import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { getCreditsSummary, getCreditsLogs } from "@/lib/credits-service"; // adjust path!


interface FeatureUsage {
  [key: string]: number;
}

interface CreditsSummary {
  total_available: number;
  total_used: number;
  remaining: number;
  feature_usage: FeatureUsage;
}


interface CreditsContextType {
  creditsSummary: CreditsSummary | null;
  loading: boolean;
  error: string | null;
  fetchCreditsSummary: () => Promise<void>;
}


const CreditsContext = createContext<CreditsContextType | undefined>(undefined);


export const CreditsProvider = ({ children }: { children: ReactNode }) => {
  const [creditsSummary, setCreditsSummary] = useState<CreditsSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const fetchCreditsSummary = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCreditsSummary();
      setCreditsSummary(data);
    } catch (err) {
      console.error("Error fetching credits summary:", err);
      setError("Failed to fetch credits summary.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchCreditsSummary();
  }, []);

  return (
    <CreditsContext.Provider
      value={{
        creditsSummary,
        loading,
        error,
        fetchCreditsSummary
      }}
    >
      {children}
    </CreditsContext.Provider>
  );
};

// 5️⃣ Custom Hook
export const useCredits = () => {
  const context = useContext(CreditsContext);
  if (!context) {
    throw new Error("useCredits must be used within a CreditsProvider");
  }
  return context;
};

export default CreditsProvider;
