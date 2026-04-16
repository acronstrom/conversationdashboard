export const exportToCSV = (dataMap) => {
  const csvRows = [];
  csvRows.push("Solution Name,Total Conversations,Bot Name,Conversations");

  Array.from(dataMap.entries()).forEach(([solutionName, results]) => {
    Object.entries(results.data).forEach(([botName, numConversations]) => {
      csvRows.push(
        `${solutionName},${results.sumData},${botName},${numConversations}`
      );
    });
  });

  const csvContent = csvRows.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "conversation_data.csv";
  link.click();

  URL.revokeObjectURL(url);
};

// Export customer list as CSV
export const exportCustomersToCSV = (customers, includeStats = false, dataMap = null) => {
  const csvRows = [];
  
  if (includeStats && dataMap) {
    csvRows.push("Customer Name,Total Conversations,Number of Bots");
    customers.forEach(customer => {
      const customerData = dataMap.get(customer);
      const totalConversations = customerData?.sumData || 0;
      const numBots = customerData?.data ? Object.keys(customerData.data).length : 0;
      csvRows.push(`${customer},${totalConversations},${numBots}`);
    });
  } else {
    csvRows.push("Customer Name");
    customers.forEach(customer => {
      csvRows.push(customer);
    });
  }

  const csvContent = csvRows.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `customer_list_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();

  URL.revokeObjectURL(url);
};

// Copy customer list to clipboard
export const copyCustomersToClipboard = async (customers, format = "plain") => {
  let content;
  
  switch (format) {
    case "json":
      content = JSON.stringify(customers, null, 2);
      break;
    case "numbered":
      content = customers.map((customer, index) => `${index + 1}. ${customer}`).join("\n");
      break;
    case "plain":
    default:
      content = customers.join("\n");
      break;
  }

  try {
    await navigator.clipboard.writeText(content);
    return { success: true, message: "Customer list copied to clipboard!" };
  } catch (error) {
    console.error("Failed to copy to clipboard:", error);
    return { success: false, message: "Failed to copy to clipboard. Please try again." };
  }
};

// Export customer list as JSON file
export const exportCustomersToJSON = (customers, includeStats = false, dataMap = null) => {
  let jsonData;
  
  if (includeStats && dataMap) {
    jsonData = {
      exportDate: new Date().toISOString(),
      totalCustomers: customers.length,
      customers: customers.map(customer => {
        const customerData = dataMap.get(customer);
        return {
          name: customer,
          totalConversations: customerData?.sumData || 0,
          bots: customerData?.data || {},
          numberOfBots: customerData?.data ? Object.keys(customerData.data).length : 0
        };
      })
    };
  } else {
    jsonData = {
      exportDate: new Date().toISOString(),
      totalCustomers: customers.length,
      customers: customers
    };
  }

  const jsonContent = JSON.stringify(jsonData, null, 2);
  const blob = new Blob([jsonContent], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `customer_list_${new Date().toISOString().split('T')[0]}.json`;
  link.click();

  URL.revokeObjectURL(url);
}; 