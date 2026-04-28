export interface User {
  id: number;
  email: string;
  categories?: Category[];
  expenses?: Expense[];
}

export interface Category {
  id: number;
  name: string;
  color: string;
  userId: number;
  user?: User;
  expenses?: Expense[];
  budget?: Budget | null;
}

export interface Expense {
  id: number;
  amount: number;
  date: Date;
  description: string | null;
  categoryId: number;
  userId: number;
  category?: Category;
  user?: User;
}

export interface Budget {
  id: number;
  limitAmount: number;
  categoryId: number;
  category?: Category;
}
