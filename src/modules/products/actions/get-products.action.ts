import { tesloApi } from '@/api/tesloApi';
import type { Product } from '../interfaces/product.interface';
import { getProductImageAction } from './get-product-image.action';


type ProductsResponse = {
  count: number;
  pages: number;
  products: Product[];
};

export const getProductsAction = async (page: number = 1, limit: number = 10) => {
  try {
    const { data } = await tesloApi.get<ProductsResponse>(
      `/products?limit=${limit}&offset=${(page - 1) * limit}`,
    );

    return data.products.map((product) => ({
      ...product,
      images: (product.images ?? []).map(getProductImageAction),
    }));
  } catch (error) {
    console.error(error);
    throw new Error('Error getting products');
  }
};