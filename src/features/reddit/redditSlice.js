import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getSubredditPosts, searchPosts, getPostComments } from '../../api/reddit';

// Async thunks
export const fetchPosts = createAsyncThunk(
  'reddit/fetchPosts',
  async ({ subreddit, filter, after }) => {
    const data = await getSubredditPosts(subreddit, filter, after);
    return data;
  }
);

export const fetchSearchResults = createAsyncThunk(
  'reddit/fetchSearchResults',
  async ({ query, after }) => {
    const data = await searchPosts(query, after);
    return data;
  }
);

export const fetchComments = createAsyncThunk(
  'reddit/fetchComments',
  async (permalink) => {
    const data = await getPostComments(permalink);
    return data;
  }
);

const initialState = {
  posts: [],
  selectedPost: null,
  comments: [],
  isLoading: false,
  error: null,
  searchTerm: '',
  selectedSubreddit: 'popular',
  selectedFilter: 'hot',
  after: null,
  hasMore: true,
  darkMode: false,
};

const redditSlice = createSlice({
  name: 'reddit',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSelectedSubreddit: (state, action) => {
      state.selectedSubreddit = action.payload;
      state.posts = [];
      state.after = null;
      state.hasMore = true;
    },
    setSelectedFilter: (state, action) => {
      state.selectedFilter = action.payload;
      state.posts = [];
      state.after = null;
      state.hasMore = true;
    },
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload;
    },
    clearSelectedPost: (state) => {
      state.selectedPost = null;
      state.comments = [];
    },
    clearError: (state) => {
      state.error = null;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        const newPosts = action.payload.children.map(child => child.data);
        state.posts = state.after ? [...state.posts, ...newPosts] : newPosts;
        state.after = action.payload.after;
        state.hasMore = action.payload.after !== null;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      // Search posts
      .addCase(fetchSearchResults.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSearchResults.fulfilled, (state, action) => {
        state.isLoading = false;
        const newPosts = action.payload.children.map(child => child.data);
        state.posts = state.after ? [...state.posts, ...newPosts] : newPosts;
        state.after = action.payload.after;
        state.hasMore = action.payload.after !== null;
      })
      .addCase(fetchSearchResults.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      // Fetch comments
      .addCase(fetchComments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.isLoading = false;
        // Reddit returns [post, comments] array
        if (action.payload && action.payload.length > 1) {
          state.comments = action.payload[1].data.children.map(child => child.data);
        }
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  setSearchTerm,
  setSelectedSubreddit,
  setSelectedFilter,
  setSelectedPost,
  clearSelectedPost,
  clearError,
  toggleDarkMode,
} = redditSlice.actions;

export default redditSlice.reducer;
