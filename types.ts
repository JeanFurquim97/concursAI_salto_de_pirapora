
export interface Category {
  id: string;
  name: string;
  topics: string[];
}

export interface Subject {
  id:string;
  name: string;
  program: string;
  categories: Category[];
}
