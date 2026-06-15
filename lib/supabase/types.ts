export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string | null;
          avatar_url: string | null;
          currency: string;
          created_at: string;
        };
        Insert: {
          id: string;
          name?: string | null;
          avatar_url?: string | null;
          currency?: string;
          created_at?: string;
        };
        Update: {
          name?: string | null;
          avatar_url?: string | null;
          currency?: string;
        };
      };
      accounts: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          type: string;
          color: string;
          opening_balance: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          type: string;
          color?: string;
          opening_balance?: number;
          created_at?: string;
        };
        Update: {
          name?: string;
          type?: string;
          color?: string;
          opening_balance?: number;
        };
      };
      categories: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          icon: string;
          type: "income" | "expense";
          is_default: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          icon?: string;
          type: "income" | "expense";
          is_default?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          icon?: string;
          type?: "income" | "expense";
        };
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          account_id: string;
          to_account_id: string | null;
          type: "income" | "expense" | "transfer";
          amount: number;
          fee_amount: number;
          category_id: string | null;
          note: string | null;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          account_id: string;
          to_account_id?: string | null;
          type: "income" | "expense" | "transfer";
          amount: number;
          fee_amount?: number;
          category_id?: string | null;
          note?: string | null;
          date: string;
          created_at?: string;
        };
        Update: {
          account_id?: string;
          to_account_id?: string | null;
          type?: "income" | "expense" | "transfer";
          amount?: number;
          fee_amount?: number;
          category_id?: string | null;
          note?: string | null;
          date?: string;
        };
      };
      budgets: {
        Row: {
          id: string;
          user_id: string;
          category_id: string;
          limit_amount: number;
          period: "monthly" | "weekly";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          category_id: string;
          limit_amount: number;
          period?: "monthly" | "weekly";
          created_at?: string;
        };
        Update: {
          limit_amount?: number;
          period?: "monthly" | "weekly";
        };
      };
      goals: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          icon: string;
          color: string;
          target_amount: number;
          current_amount: number;
          deadline: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          icon?: string;
          color?: string;
          target_amount: number;
          current_amount?: number;
          deadline?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          icon?: string;
          color?: string;
          target_amount?: number;
          current_amount?: number;
          deadline?: string | null;
        };
      };
      loans: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          type: "given" | "taken";
          amount: number;
          interest_rate: number;
          start_date: string;
          due_date: string | null;
          note: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          type: "given" | "taken";
          amount: number;
          interest_rate?: number;
          start_date: string;
          due_date?: string | null;
          note?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          amount?: number;
          interest_rate?: number;
          due_date?: string | null;
          note?: string | null;
        };
      };
    };
  };
}

// Convenience types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Account = Database["public"]["Tables"]["accounts"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type Transaction = Database["public"]["Tables"]["transactions"]["Row"];
export type Budget = Database["public"]["Tables"]["budgets"]["Row"];
export type Goal = Database["public"]["Tables"]["goals"]["Row"];
export type Loan = Database["public"]["Tables"]["loans"]["Row"];
