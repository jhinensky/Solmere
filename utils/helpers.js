function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

function formatDate(date) {
  if (!date) return getCurrentDate();
  if (date instanceof Date) return date.toISOString().split('T')[0];
  if (typeof date === 'string') {
    // Validate string format (YYYY-MM-DD)
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return date;
    }
    // Try to parse other formats
    const parsed = new Date(date);
    if (!isNaN(parsed)) return parsed.toISOString().split('T')[0];
  }
  throw new Error('Invalid date format');
}

function daysBetween(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diff = end - start;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function minutesToHours(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
}

module.exports = {
  getCurrentDate,
  formatDate,
  daysBetween,
  minutesToHours
};