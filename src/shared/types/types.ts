export type ProductsResp = {
  currentPage: number;
  limit: number;
  products: ProductType[];
  total: number;
  totalPages: number;
};

export type ProductType = {
  id: number;
  image: string;
  name: string;
  price: number;
};
