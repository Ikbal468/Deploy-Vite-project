import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { searchAnime } from '../../api/jikan';

export interface AnimeItem {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
  synopsis: string;
}
interface Pagination {
  last_visible_page?: number;
  has_next_page?: boolean;
  current_page?: number;
}
interface SearchState {
  query: string;
  page: number;
  items: AnimeItem[];
  loading: boolean;
  error?: string | null;
  pagination?: Pagination | null;
}

const initialState: SearchState = {
  query: '',
  page: 1,
  items: [],
  loading: false,
  error: null,
  pagination: null
};

export const fetchSearch = createAsyncThunk(
  'search/fetchSearch',
  async ({ query, page, signal }: { query: string; page: number; signal?: AbortSignal }) => {
    const res = await searchAnime(query, page, signal);
    return res;
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchSearch.rejected, (state, action) => {
        state.loading = false;
        if (action.error.name !== 'AbortError') {
          state.error = action.error.message || 'Fetch failed';
        }
      });
  }
});

export const { setQuery, setPage } = searchSlice.actions;
export default searchSlice.reducer;
