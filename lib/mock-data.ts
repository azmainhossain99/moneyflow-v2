export const mockUser = {
  id: "u1",
  name: "Soad Rahman",
  avatar: "SR",
  email: "soad@example.com",
};

export const mockAccounts = [
  { id: "a1", name: "Dutch Bangla Bank", type: "Bank", color: "#6c63ff", balance: 185400 },
  { id: "a2", name: "bKash", type: "Mobile Banking", color: "#00f5d4", balance: 12350 },
  { id: "a3", name: "Cash", type: "Cash", color: "#f59e0b", balance: 8200 },
  { id: "a4", name: "City Bank CC", type: "Credit Card", color: "#ff4d6d", balance: -24500 },
];

export const mockTransactions = [
  { id: "t1", type: "income", amount: 85000, note: "Monthly Salary", category: "Salary", categoryIcon: "💼", account: "Dutch Bangla Bank", date: "2025-06-01" },
  { id: "t2", type: "expense", amount: 18500, note: "Rent — Bashundhara", category: "Housing", categoryIcon: "🏠", account: "Dutch Bangla Bank", date: "2025-06-02" },
  { id: "t3", type: "expense", amount: 3200, note: "Pathao & Uber", category: "Transport", categoryIcon: "🚗", account: "bKash", date: "2025-06-04" },
  { id: "t4", type: "expense", amount: 7800, note: "Shajgoj & groceries", category: "Shopping", categoryIcon: "🛒", account: "City Bank CC", date: "2025-06-05" },
  { id: "t5", type: "income", amount: 12000, note: "Freelance project", category: "Freelance", categoryIcon: "💻", account: "Dutch Bangla Bank", date: "2025-06-07" },
  { id: "t6", type: "expense", amount: 1500, note: "Netflix + Spotify", category: "Entertainment", categoryIcon: "🎬", account: "City Bank CC", date: "2025-06-08" },
  { id: "t7", type: "expense", amount: 4200, note: "Dinner & hangouts", category: "Food", categoryIcon: "🍜", account: "Cash", date: "2025-06-09" },
  { id: "t8", type: "transfer", amount: 10000, note: "CC payment", category: "Transfer", categoryIcon: "🔄", account: "Dutch Bangla Bank", date: "2025-06-10" },
];

export const mockCashFlow = [
  { month: "Jan", income: 85000, expenses: 52000 },
  { month: "Feb", income: 85000, expenses: 61000 },
  { month: "Mar", income: 97000, expenses: 58000 },
  { month: "Apr", income: 85000, expenses: 49000 },
  { month: "May", income: 85000, expenses: 67000 },
  { month: "Jun", income: 97000, expenses: 35200 },
];

export const mockBudgets = [
  { id: "b1", category: "Housing", icon: "🏠", spent: 18500, limit: 20000, color: "#6c63ff" },
  { id: "b2", category: "Food", icon: "🍜", spent: 4200, limit: 8000, color: "#00f5d4" },
  { id: "b3", category: "Transport", icon: "🚗", spent: 3200, limit: 5000, color: "#f59e0b" },
  { id: "b4", category: "Shopping", icon: "🛒", spent: 7800, limit: 6000, color: "#ff4d6d" },
  { id: "b5", category: "Entertainment", icon: "🎬", spent: 1500, limit: 3000, color: "#a78bfa" },
];

export const mockGoals = [
  { id: "g1", name: "Emergency Fund", icon: "🛡️", current: 45000, target: 200000, color: "#6c63ff", deadline: "Dec 2025" },
  { id: "g2", name: "New Laptop", icon: "💻", current: 22000, target: 80000, color: "#00f5d4", deadline: "Sep 2025" },
  { id: "g3", name: "Cox's Bazar Trip", icon: "🏖️", current: 8500, target: 15000, color: "#f59e0b", deadline: "Aug 2025" },
];

export const mockCategoryBreakdown = [
  { name: "Housing", value: 18500, color: "#6c63ff" },
  { name: "Food", value: 4200, color: "#00f5d4" },
  { name: "Shopping", value: 7800, color: "#f59e0b" },
  { name: "Transport", value: 3200, color: "#ff4d6d" },
  { name: "Entertainment", value: 1500, color: "#a78bfa" },
];
