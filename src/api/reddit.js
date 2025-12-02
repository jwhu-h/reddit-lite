import axios from 'axios';

// Use CORS proxy to bypass CORS restrictions in development
const CORS_PROXY = 'https://corsproxy.io/?';
const REDDIT_BASE_URL = 'https://www.reddit.com';

// Rate limiting: Reddit allows 10 requests per minute for unauthenticated requests
class RateLimiter {
  constructor(maxRequests = 10, windowMs = 60000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = [];
  }

  async throttle() {
    const now = Date.now();
    this.requests = this.requests.filter(time => now - time < this.windowMs);
    
    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0];
      const waitTime = this.windowMs - (now - oldestRequest);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      return this.throttle();
    }
    
    this.requests.push(now);
  }
}

const rateLimiter = new RateLimiter(10, 60000);

// Create axios instance
const redditAPI = axios.create({
  timeout: 10000,
});

// Add request interceptor for rate limiting
redditAPI.interceptors.request.use(async (config) => {
  await rateLimiter.throttle();
  return config;
});

// Add response interceptor for better error handling
redditAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please check your internet connection.');
    }
    if (error.response?.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment.');
    }
    if (error.response?.status === 403) {
      throw new Error('Access forbidden. Please try again later.');
    }
    throw error;
  }
);

// Get posts from a subreddit
export const getSubredditPosts = async (subreddit = 'popular', filter = 'hot', after = null) => {
  try {
    const params = new URLSearchParams({ 
      limit: 25,
      raw_json: 1
    });
    if (after) params.append('after', after);
    
    const url = `${CORS_PROXY}${encodeURIComponent(`${REDDIT_BASE_URL}/r/${subreddit}/${filter}.json?${params.toString()}`)}`;
    const response = await redditAPI.get(url);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching subreddit posts:', error);
    throw new Error('Failed to load posts. Please try again.');
  }
};

// Search for posts
export const searchPosts = async (query, after = null) => {
  try {
    const params = new URLSearchParams({ 
      q: query, 
      limit: 25,
      type: 'link',
      sort: 'relevance',
      raw_json: 1
    });
    if (after) params.append('after', after);
    
    const url = `${CORS_PROXY}${encodeURIComponent(`${REDDIT_BASE_URL}/search.json?${params.toString()}`)}`;
    const response = await redditAPI.get(url);
    return response.data.data;
  } catch (error) {
    console.error('Error searching posts:', error);
    throw new Error('Search failed. Please try again.');
  }
};

// Get post comments
export const getPostComments = async (permalink) => {
  try {
    const url = `${CORS_PROXY}${encodeURIComponent(`${REDDIT_BASE_URL}${permalink}.json?raw_json=1`)}`;
    const response = await redditAPI.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw new Error('Failed to load comments. Please try again.');
  }
};

// Get available subreddits
export const getPopularSubreddits = () => {
  return [
    { name: 'popular', display: 'Popular' },
    { name: 'all', display: 'All' },
    { name: 'pics', display: 'Pics' },
    { name: 'funny', display: 'Funny' },
    { name: 'gaming', display: 'Gaming' },
    { name: 'aww', display: 'Aww' },
    { name: 'worldnews', display: 'World News' },
    { name: 'todayilearned', display: 'TIL' },
    { name: 'science', display: 'Science' },
    { name: 'technology', display: 'Technology' },
  ];
};

export default redditAPI;