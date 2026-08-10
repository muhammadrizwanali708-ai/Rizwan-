/**
 * Formats a numeric value into Pakistani Rupee (PKR) string representation.
 * Example: 2499 -> "Rs. 2,499"
 */
export const formatPKR = (amount: number): string => {
  const rounded = Math.round(amount);
  return `Rs. ${rounded.toLocaleString('en-PK')}`;
};

/**
 * Common cities in Pakistan for delivery
 */
export const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Sukkur',
  'Abbottabad',
  'Mardan'
];
