// NREL API Service
const NREL_API_BASE_URL = 'https://developer.nrel.gov/api';
import { getMockUtilityData } from '../data/mockUtilityData.js';
const TARIFF_INR = import.meta.env.VITE_TARIFF_INR_PER_KWH;

// Get utility rates for a specific location
export const getUtilityRates = async (latitude, longitude, apiKey) => {
  const rate = Number(TARIFF_INR) || 7.5;
  return {
    utility_name: 'Domestic Tariff',
    residential: rate,
    commercial: rate,
    industrial: rate
  };
};

// Get solar radiation data for a location
export const getSolarData = async (latitude, longitude, apiKey) => {
  try {
    const response = await fetch(
      `${NREL_API_BASE_URL}/solar/solar_resource/v1.json?api_key=${apiKey}&lat=${latitude}&lon=${longitude}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.outputs;
  } catch (error) {
    console.error('Error fetching solar data:', error);
    throw error;
  }
};

// Mock data fallback for development
export const getMockUtilityRates = () => {
  const rate = Number(TARIFF_INR) || 7.5;
  return {
    utility_name: 'Domestic Tariff',
    residential: rate,
    commercial: rate,
    industrial: rate
  };
};

export default {
  getUtilityRates,
  getSolarData,
  getMockUtilityRates
};