export type StatisticsData = {
  farmers: number;
  agronomists: number;
  areaManagers: number;
  regions: number;
  districts: number;
  areas: number;
  fields: number;
  diseases: number;
  pests: number;
  drugs: number;
  crops: number;
  treatments: number;
  consultations: number;
  allFieldsArea: number;
};
export type RegionsStatisticsData = {
  id: number;
  name: string;
  createdAt: Date | null;
  updatedAt: Date | null;
  location: string | null;
  amount: number;
};

export type StatisticsQuery = {
  region?: number;
};
