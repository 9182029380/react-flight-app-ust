/**
 * Custom useFetch Hook
 * Demonstrates useEffect + useReducer for complex state management
 * Handles loading states, errors, and data fetching
 */
import { useEffect, useReducer } from 'react';

// Reducer for managing fetch state - demonstrates useReducer usage
const fetchReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_INIT':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        data: action.payload
      };
    case 'FETCH_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
        data: null
      };
    case 'SET_DATA':
      return {
        ...state,
        data: action.payload
      };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};

// Initial state for the reducer
const initialState = {
  data: null,
  loading: false,
  error: null
};

/**
 * Custom hook for data fetching
 * @param {string} url - The URL to fetch data from
 * @param {object} options - Fetch options
 * @returns {object} - { data, loading, error, refetch, setData }
 */
const useFetch = (url, options = {}) => {
  // useReducer for complex state management instead of multiple useState
  const [state, dispatch] = useReducer(fetchReducer, initialState);
  
  // useEffect for side effects (data fetching)
  useEffect(() => {
    let isCancelled = false; // Cleanup flag to prevent state updates after unmount
    
    const fetchData = async () => {
      dispatch({ type: 'FETCH_INIT' });
      
      try {
        // Fetch data from the provided URL
        const response = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
            ...options.headers
          },
          ...options
        });
        
        // Check if the response is ok
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Only update state if component is still mounted
        if (!isCancelled) {
          dispatch({ type: 'FETCH_SUCCESS', payload: data });
        }
      } catch (error) {
        // Only update state if component is still mounted
        if (!isCancelled) {
          dispatch({ type: 'FETCH_ERROR', payload: error.message });
        }
      }
    };

    // Only fetch if URL is provided
    if (url) {
      fetchData();
    }

    // Cleanup function to prevent memory leaks
    return () => {
      isCancelled = true;
    };
  }, [url]); // Dependency array - re-run effect when URL changes

  // Manual refetch function
  const refetch = () => {
    if (url) {
      dispatch({ type: 'FETCH_INIT' });
      // Re-trigger the useEffect by creating a new fetch
      fetch(url, options)
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          dispatch({ type: 'FETCH_SUCCESS', payload: data });
        })
        .catch(error => {
          dispatch({ type: 'FETCH_ERROR', payload: error.message });
        });
    }
  };

  // Function to manually set data (useful for optimistic updates)
  const setData = (newData) => {
    dispatch({ type: 'SET_DATA', payload: newData });
  };

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    refetch,
    setData
  };
};

export default useFetch;