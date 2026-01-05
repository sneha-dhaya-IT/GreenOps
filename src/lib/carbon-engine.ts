// Constants for Carbon Calculation
const SERVER_WATTAGE = 0.04; // 40W server instance in kW
const GLOBAL_GRID_INTENSITY = 475; // Average gCO2 per kWh

export const calculateCarbon = (executionTimeMs: number) => {
  const executionTimeHrs = executionTimeMs / (1000 * 60 * 60);
  const energyKwh = executionTimeHrs * SERVER_WATTAGE;
  const carbonGrams = energyKwh * GLOBAL_GRID_INTENSITY;
  
  return {
    carbonGrams: carbonGrams.toFixed(6),
    energyKwh: energyKwh.toFixed(8)
  };
};

export const getHotspotAnalysis = (logs: any[]) => {
  // Logic to find which endpoint is the "dirtiest"
  const totals = logs.reduce((acc, log) => {
    acc[log.endpoint] = (acc[log.endpoint] || 0) + log.execution_time_ms;
    return acc;
  }, {});
  return totals;
};