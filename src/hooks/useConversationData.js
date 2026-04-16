import { useState, useEffect } from "react";

export const useConversationData = (data, selectedCustomers, excludedSolutions = []) => {
  const [dataMap, setDataMap] = useState(new Map());
  const [allCustomers, setAllCustomers] = useState([]);

  // Process data and extract customers
  useEffect(() => {
    if (data && data.length > 0) {
      let dataMap = new Map();
      data.forEach((item) => {
        if (item?.botstudio?.results && item.botstudio.results.length > 0) {
          let botData = {};
          let sumData = 0;
          item.botstudio.results.forEach((result) => {
            if (result.num_conversations > 0) {
              botData[result.name] = result.num_conversations;
              sumData += result.num_conversations;
            }
          });

          dataMap.set(item.masterdata_solution.name, {
            sumData,
            data: botData,
          });
        }
      });

      setDataMap(dataMap);

      // Extract unique customers from the data
      const customers = Array.from(
        new Set(data.map((item) => item.masterdata_solution.name))
      );
      setAllCustomers(customers);
    }
  }, [data]);

  // Filter data based on selected customers and excluded solutions
  const filteredDataMap = new Map(
    Array.from(dataMap.entries()).filter(([customer]) => {
      // First apply inclusion filter (selected customers)
      const includeCustomer = selectedCustomers.length > 0 ? selectedCustomers.includes(customer) : true;
      // Then apply exclusion filter (excluded solutions)
      const notExcluded = !excludedSolutions.includes(customer);
      return includeCustomer && notExcluded;
    })
  );

  // Prepare chart data
  const chartData = Array.from(filteredDataMap.entries()).map(
    ([solutionName, results]) => ({
      solutionName,
      sumData: results.sumData,
    })
  );

  // Prepare data for the pie chart
  const pieChartData = Array.from(filteredDataMap.entries()).flatMap(
    ([solutionName, results]) =>
      Object.entries(results.data).map(([botName, numConversations]) => ({
        botName,
        numConversations,
      }))
  );

  // Calculate total conversations
  const totalConversations = Array.from(filteredDataMap.values()).reduce(
    (sum, { sumData }) => sum + sumData,
    0
  );

  return {
    dataMap: filteredDataMap,
    chartData,
    pieChartData,
    allCustomers,
    totalConversations,
  };
}; 