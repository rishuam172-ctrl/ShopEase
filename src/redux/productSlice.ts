import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://api.escuelajs.co/api/v1";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (
    {
      limit = 100,
      offset = 0,
    }: {
      limit?: number;
      offset?: number;
    } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/products?limit=${limit}&offset=${offset}`,
      );

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchProductsByTitle = createAsyncThunk(
  "products/fetchProductsByTitle",
  async (title: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/products/?title=${title}`);

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchProductsByPrice = createAsyncThunk(
  "products/fetchProductsByPrice",
  async (
    {
      price_min,
      price_max,
    }: {
      price_min: number;
      price_max: number;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/products/?price_min=${price_min}&price_max=${price_max}`,
      );

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

// Filter by category
export const fetchProductsByCategory = createAsyncThunk(
  "products/fetchProductsByCategory",
  async (
    {
      categorySlug,
    }: {
      categorySlug: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/products/?categorySlug=${categorySlug}`,
      );

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/products/${id}`);

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/categories?limit=5&offset=0`,
      );

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  items: [],
  selectedProduct: null,
  categories: [],
  loading: false,
  selectedProductLoading: false,
  categoriesLoading: false,
  error: null as string | null,
  activeCategory: null as string | null,
  pagination: {
    limit: 20,
    offset: 0,
  },
};

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearCategory: (state) => {
      state.activeCategory = null;
    },

    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },

    setOffset: (state, action) => {
      state.pagination.offset = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.activeCategory = null;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(fetchProductsByTitle.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      .addCase(fetchProductsByPrice.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.items = action.payload;
        state.activeCategory = action.meta.arg.categorySlug;
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const { clearCategory, clearSelectedProduct, setOffset } =
  productSlice.actions;

export default productSlice.reducer;
