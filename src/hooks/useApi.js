import { useState } from "react";

const API_BASE_URL = "http://localhost:8000/api";

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [monthlyLoading, setMonthlyLoading] = useState(false);
  const [quarterlyLoading, setQuarterlyLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchConversationData = async (startValue, endValue) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${API_BASE_URL}/data?startValue=${startValue.toISOString()}&endValue=${endValue.toISOString()}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  const fetchMonthlyData = async (startValue, endValue, excludedSolutions = []) => {
    setMonthlyLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({
        startValue: startValue.toISOString(),
        endValue: endValue.toISOString(),
      });
      
      // Add excluded solutions if any
      if (excludedSolutions.length > 0) {
        params.append('excludedSolutions', excludedSolutions.join(','));
      }
      
      const response = await fetch(`${API_BASE_URL}/monthly?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setMonthlyLoading(false);
      return data;
    } catch (err) {
      console.error("Error fetching monthly data:", err);
      setError(err.message);
      setMonthlyLoading(false);
      throw err;
    }
  };

  const fetchQuarterlyData = async (startValue, endValue, excludedSolutions = []) => {
    setQuarterlyLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({
        startValue: startValue.toISOString(),
        endValue: endValue.toISOString(),
      });
      
      // Add excluded solutions if any
      if (excludedSolutions.length > 0) {
        params.append('excludedSolutions', excludedSolutions.join(','));
      }
      
      const response = await fetch(`${API_BASE_URL}/quarterly?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setQuarterlyLoading(false);
      return data;
    } catch (err) {
      console.error("Error fetching quarterly data:", err);
      setError(err.message);
      setQuarterlyLoading(false);
      throw err;
    }
  };

  return {
    loading,
    monthlyLoading,
    quarterlyLoading,
    error,
    fetchConversationData,
    fetchMonthlyData,
    fetchQuarterlyData,
  };
}; 