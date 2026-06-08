// api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getDefaultHeaders = async () => {
  try {
    const accessToken = await AsyncStorage.getItem('authToken');
    // console.log(accessToken,'accessToken')
    const defaultHeaders = {
      Authorization: `Bearer ${accessToken}`,
    };
    return defaultHeaders;
  } catch (error) {
    throw error;
  }
};

export const getRequest = async (endpoint, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.get(endpoint, {headers});
    return response.data;
  } catch (error) {
    if (error.response) {
    } else if (error.request) {
      console.error('getRequest: No response received:', error.request);
    } else {
      console.error('getRequest: Error setting up request:', error.message);
    }
    throw error;
  }
};

// --post api call:--
export const postRequest = async (endpoint, data, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.post(endpoint, data, {headers});
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const patchRequest = async (endpoint, data, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.patch(endpoint, data, {headers});
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const DeleteRequest = async (
  endpoint,
  data = {},
  customHeaders = {},
) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};

    const response = await axios.delete(endpoint, {
      headers,
      data, // Correct way to send data in DELETE request
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

// ---put api call

export const putRequest = async (endpoint, data, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.put(endpoint, data, {headers});
    return response.data;
  } catch (error) {
    throw error;
  }
};
