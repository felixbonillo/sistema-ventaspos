export const formatUSD = (value) => {
  if (typeof value !== "number" || isNaN(value)) return "$0.00";
  return `$${value.toFixed(2)}`;
};

export const formatBS = (value) => {
  if (typeof value !== "number" || isNaN(value)) return "Bs0.00";
  return `Bs${value.toFixed(2)}`;
};
