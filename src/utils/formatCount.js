// Cifras de 1000 o más en miles con un decimal: 8439 -> "8.4k"
const formatCount = (value) => {
  if (value >= 1000) {
    return `${Math.round(value / 100) / 10}k`;
  }

  return String(value);
};

export default formatCount;
