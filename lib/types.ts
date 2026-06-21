export type Cycle = "monthly" | "yearly" | "weekly";

export type CategoryId =
  | "streaming"
  | "fitness"
  | "saas"
  | "music"
  | "cloud"
  | "news"
  | "other";

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  cycle: Cycle;
  category: CategoryId;
}
