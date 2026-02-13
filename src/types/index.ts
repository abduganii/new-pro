export type TResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit?: number;
};

export type TSelectOption = {
  value: string;
  label: string;
};

export type TFile = {
  id: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  link: string;
  key?: string;
};
export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    phone: string;
    fullName: string;
    role: {
      id: string;
      name: string;
      description: string;
    };
  };
}


export interface ITable {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  isSelected: boolean;
}
