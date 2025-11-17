// Hardcoded data for demonstration purposes
// This simulates what the API would return for different locations

export const mockUtilityData = {
  "New York": {
    utility_name: "Con Edison",
    residential: 0.18,
    commercial: 0.15,
    industrial: 0.12
  },
  "California": {
    utility_name: "Pacific Gas & Electric",
    residential: 0.22,
    commercial: 0.18,
    industrial: 0.14
  },
  "Texas": {
    utility_name: "Oncor Electric Delivery",
    residential: 0.12,
    commercial: 0.10,
    industrial: 0.08
  },
  "Florida": {
    utility_name: "Florida Power & Light",
    residential: 0.13,
    commercial: 0.11,
    industrial: 0.09
  }
};

export const getMockUtilityData = (location) => {
  // Default to NYC rates if no location specified
  const locationKey = location || "New York";
  return mockUtilityData[locationKey] || mockUtilityData["New York"];
};

// Simulated API response format
export const createMockApiResponse = (location) => {
  const data = getMockUtilityData(location);
  return {
    inputs: {
      lat: "40.7128",
      lon: "-74.0060"
    },
    errors: [],
    warnings: [],
    version: "3.1.0",
    metadata: {
      sources: ["NREL API Simulation"]
    },
    outputs: data
  };
};

export default {
  mockUtilityData,
  getMockUtilityData,
  createMockApiResponse
};