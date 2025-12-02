import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Post from '../../src/components/Post/Post';

const mockStore = configureStore([]);

describe('Post Component', () => {
  const mockPost = {
    id: '123',
    title: 'Test Post Title',
    author: 'testuser',
    subreddit: 'test',
    created_utc: Date.now() / 1000,
    score: 100,
    num_comments: 25,
    thumbnail: 'https://example.com/image.jpg',
    selftext: 'This is test content',
    permalink: '/r/test/comments/123/test_post',
  };

  let store;

  beforeEach(() => {
    store = mockStore({
      reddit: {
        selectedPost: null,
      },
    });
  });

  test('renders post title', () => {
    render(
      <Provider store={store}>
        <Post post={mockPost} />
      </Provider>
    );

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
  });

  test('renders post metadata', () => {
    render(
      <Provider store={store}>
        <Post post={mockPost} />
      </Provider>
    );

    expect(screen.getByText(/r\/test/)).toBeInTheDocument();
    expect(screen.getByText(/u\/testuser/)).toBeInTheDocument();
  });

  test('dispatches action when clicked', () => {
    render(
      <Provider store={store}>
        <Post post={mockPost} />
      </Provider>
    );

    const postElement = screen.getByRole('button');
    fireEvent.click(postElement);

    const actions = store.getActions();
    expect(actions.length).toBeGreaterThan(0);
  });

  test('renders post excerpt when selftext exists', () => {
    render(
      <Provider store={store}>
        <Post post={mockPost} />
      </Provider>
    );

    expect(screen.getByText(/This is test content/)).toBeInTheDocument();
  });
});
