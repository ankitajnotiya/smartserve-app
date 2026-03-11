import axios from 'axios';

// API Base URLs
const INDEED_API_URL = 'https://api.indeed.com/ads/apisearch';
const AMAZON_API_URL = 'https://fakestoreapi.com';
const ZOMATO_API_URL = 'https://developers.zomato.com/api/v2.1';

// Indeed API Configuration
export const fetchJobsFromIndeed = async (query: string = 'frontend', location: string = 'India') => {
  try {
    const response = await axios.get(INDEED_API_URL, {
      params: {
        publisher: 'YOUR_PUBLISHER_ID',
        q: query,
        l: location,
        format: 'json',
        v: '2',
        limit: 10,
      },
    });
    return response.data.results || [];
  } catch (error) {
    console.error('Indeed API Error:', error);
    return [];
  }
};

// Amazon (FakeStore) API for Products
export const fetchProductsFromAmazon = async () => {
  try {
    const response = await axios.get(`${AMAZON_API_URL}/products`);
    return response.data;
  } catch (error) {
    console.error('Amazon API Error:', error);
    return [];
  }
};

// Zomato API for Restaurants
export const fetchRestaurantsFromZomato = async (cityId: number = 1) => {
  try {
    const response = await axios.get(`${ZOMATO_API_URL}/search`, {
      headers: {
        'user-key': 'YOUR_ZOMATO_API_KEY',
      },
      params: {
        entity_id: cityId,
        entity_type: 'city',
        count: 10,
      },
    });
    return response.data.restaurants || [];
  } catch (error) {
    console.error('Zomato API Error:', error);
    return [];
  }
};

// Utility function for API calls
export const makeApiCall = async (url: string, options = {}) => {
  try {
    const response = await axios(url, options);
    return response.data;
  } catch (error) {
    console.error('API Call Error:', error);
    throw error;
  }
};
