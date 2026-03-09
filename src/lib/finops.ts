// Average AWS EC2 cost per hour for a medium instance
const CLOUD_COST_PER_HOUR = 0.0832; 

export function calculateCost(executionTimeMs: number) {
  const hours = executionTimeMs / (1000 * 60 * 60);
  const cost = hours * CLOUD_COST_PER_HOUR;

  // Project this to a yearly cost if this traffic continues
  const projectedYearly = cost * 365 * 24; 

  return {
    cost: cost.toFixed(6),
    yearly: projectedYearly.toFixed(2)
  };
}