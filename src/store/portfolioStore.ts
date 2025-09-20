import { create } from 'zustand';

export interface PortfolioData {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  school: string;
  gpa: number;
  specialAbilities: string;
  applicationReason: string;
  selectedMajor: string;
  university: string;
  studentImage?: string;
  activityImages?: string[];
  awardImages?: string[];
  portfolioImages?: string[];
  createdAt: Date;
}

interface PortfolioStore {
  portfolios: PortfolioData[];
  addPortfolio: (portfolio: Omit<PortfolioData, 'id' | 'createdAt'>) => void;
  getPortfolioById: (id: string) => PortfolioData | undefined;
  getAllPortfolios: () => PortfolioData[];
  updatePortfolio: (id: string, portfolio: Partial<PortfolioData>) => void;
  deletePortfolio: (id: string) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  portfolios: [],
  
  addPortfolio: (portfolio) => {
    const newPortfolio: PortfolioData = {
      ...portfolio,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    };
    set((state) => ({
      portfolios: [...state.portfolios, newPortfolio],
    }));
  },
  
  getPortfolioById: (id) => {
    return get().portfolios.find((portfolio) => portfolio.id === id);
  },
  
  getAllPortfolios: () => {
    return get().portfolios;
  },
  
  updatePortfolio: (id, updatedPortfolio) => {
    set((state) => ({
      portfolios: state.portfolios.map((portfolio) =>
        portfolio.id === id ? { ...portfolio, ...updatedPortfolio } : portfolio
      ),
    }));
  },
  
  deletePortfolio: (id) => {
    set((state) => ({
      portfolios: state.portfolios.filter((portfolio) => portfolio.id !== id),
    }));
  },
}));