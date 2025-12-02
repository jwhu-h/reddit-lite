import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import SearchBar from '../../src/components/SearchBar/SearchBar';

const mockStore = configureStore([]);

describe('SearchBar Component', () => {
  let store;

  beforeEach(() => {
    store = mockStore({
      reddit: {
        searchTerm: '',
        selectedSubreddit: 'popular',
        selectedFilter: 'hot',
      },
    });
  });

  test('renders search input', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const searchInput = screen.getByPlaceholderText(/Search Reddit/i);
    expect(searchInput).toBeInTheDocument();
  });

  test('allows user to type in search input', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const searchInput = screen.getByPlaceholderText(/Search Reddit/i);
    fireEvent.change(searchInput, { target: { value: 'test query' } });
    
    expect(searchInput.value).toBe('test query');
  });

  test('dispatches search action on form submit', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const searchInput = screen.getByPlaceholderText(/Search Reddit/i);
    const form = searchInput.closest('form');

    fireEvent.change(searchInput, { target: { value: 'test query' } });
    fireEvent.submit(form);

    const actions = store.getActions();
    expect(actions.length).toBeGreaterThan(0);
  });

  test('shows clear button when search term exists', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const searchInput = screen.getByPlaceholderText(/Search Reddit/i);
    fireEvent.change(searchInput, { target: { value: 'test' } });

    const clearButton = screen.getByLabelText(/clear search/i);
    expect(clearButton).toBeInTheDocument();
  });
});
