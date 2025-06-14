"use client";

import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
  useCallback,
} from "react";
import { getCreditStatus, type CreditStatus } from "@/lib/services";
import { getCreditsSummary } from "@/lib/credits-service";
import { useCreditWebSocket, type CreditUsagePayload } from "@/hooks/useCreditWebSocket";
import { getUserData } from "@/app/(main)/agency/(auth)/helper";
import { User } from '@prisma/client'

interface FeatureUsage {
  [key: string]: number;
}

interface CreditsSummary {
  total_available: number;
  total_used: number;
  remaining: number;
  plan_name?: string;
  next_charge_date?: string;
  feature_usage: FeatureUsage;
}

interface CreditUsageLogPayload {
  id: string;
  userId: string;
  feature: string;
  subFeature?: string;
  creditsUsed: number;
  usedAt: string;
  campaignId?: string;
}

interface CreditsContextType {
  creditStatus: CreditStatus | null;
  creditsSummary: CreditsSummary | null;
  creditLogs: CreditUsageLogPayload[];
  error: string | null;
  wsCreditUsage: CreditUsagePayload | null;
  updateLogsFromWebSocket: (logs: CreditUsageLogPayload[]) => void;
  fetchCreditsSummary: () => Promise<void>;
}

const CreditsContext = createContext<CreditsContextType | undefined>(undefined);

export const CreditsProvider = ({ children }: { children: ReactNode }) => {
  const [creditStatus, setCreditStatus] = useState<CreditStatus | null>(null);
  const [creditsSummary, setCreditsSummary] = useState<CreditsSummary | null>(null);
  const [creditLogs, setCreditLogs] = useState<CreditUsageLogPayload[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { 
    creditStatus: wsCreditStatus, 
    creditUsage: wsCreditUsage,
    creditLogs: wsCreditLogs,
    warning: wsWarning,
    error: wsError
  } = useCreditWebSocket();
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const userData = getUserData();
    if (userData) {
      setUser(userData);
    }
    return () => {
      setUser(null);
    };
  }, []);

  const fetchCreditsSummary = useCallback(async () => {
    try {
      const summary = await getCreditsSummary();
      setCreditsSummary(summary);
    } catch (err) {
      console.error("Error fetching credits summary:", err);
      setError("Failed to fetch credits summary");
    }
  }, []);

  useEffect(() => {
    const loadInitialData = async () => {
      if (!user) return;
      try {
        const [status, summary] = await Promise.all([
          getCreditStatus(),
          getCreditsSummary()
        ]);
        setCreditStatus(status);
        setCreditsSummary(summary);
      } catch (err) {
        console.error("Error fetching initial data:", err);
        setError("Failed to fetch initial data");
      }
    };

    loadInitialData();
  }, [user]);

  useEffect(() => {
    if (wsCreditStatus) {
      setCreditStatus(wsCreditStatus);
    }
  }, [wsCreditStatus]);

  useEffect(() => {
    if (wsCreditLogs.length > 0) {
      updateLogsFromWebSocket(wsCreditLogs);
    }
  }, [wsCreditLogs]);

  useEffect(() => {
    if (wsWarning) {
      setError(wsWarning);
    }
  }, [wsWarning]);

  useEffect(() => {
    if (wsError) {
      setError(wsError);
      console.error("WebSocket error:", wsError);
    }
  }, [wsError]);


  const updateLogsFromWebSocket = useCallback((logs: CreditUsageLogPayload[]) => {
    setCreditLogs(prevLogs => {
      const existingIds = new Set(prevLogs.map(log => log.id));
      const newLogs = logs.filter(log => !existingIds.has(log.id));
      return [...newLogs, ...prevLogs];
    });
  }, []);

  return (
    <CreditsContext.Provider
      value={{
        creditStatus,
        creditsSummary,
        wsCreditUsage,
        creditLogs,
        error,
        updateLogsFromWebSocket,
        fetchCreditsSummary
      }}
    >
      {children}
    </CreditsContext.Provider>
  );
};

export const useCredits = () => {
  const context = useContext(CreditsContext);
  if (!context) {
    throw new Error("useCredits must be used within a CreditsProvider");
  }
  return context;
};

export default CreditsProvider;
