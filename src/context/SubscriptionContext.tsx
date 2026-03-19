import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SubscriptionContextType {
  isSubscribed: boolean;
  selectedPlan: 'monthly' | 'yearly' | null;
  subscribe: (plan: 'monthly' | 'yearly') => void;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
  isSubscribed: false,
  selectedPlan: null,
  subscribe: () => {},
});

export const useSubscription = () => useContext(SubscriptionContext);

interface SubscriptionProviderProps {
  children: ReactNode;
}

export const SubscriptionProvider: React.FC<SubscriptionProviderProps> = ({ children }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly' | null>(null);

  const subscribe = (plan: 'monthly' | 'yearly') => {
    setSelectedPlan(plan);
    setIsSubscribed(true);
  };

  return (
    <SubscriptionContext.Provider value={{ isSubscribed, selectedPlan, subscribe }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
