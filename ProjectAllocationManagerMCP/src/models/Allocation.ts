export interface Allocation {
  id: string;
  engineerId: string;
  projectId: string;
  allocationPercentage: number;
  startDate: Date;
  endDate: Date | null;
}
