const { formatDate } = require('./helpers');

function validateEntry(entry) {
  if (!entry || typeof entry !== 'object') return false;
  
  try {
    // Validate date
    formatDate(entry.date);
    
    // Validate time logged (positive number)
    if (typeof entry.time_logged !== 'number' || entry.time_logged <= 0) {
      return false;
    }
    
    // Validate notes (if present)
    if (entry.notes && typeof entry.notes !== 'string') {
      return false;
    }
    
    // Validate tags (if present)
    if (entry.tags && (!Array.isArray(entry.tags) || 
        entry.tags.some(tag => typeof tag !== 'string'))) {
      return false;
    }
    
    return true;
  } catch (e) {
    return false;
  }
}

function validateUser(user) {
  if (!user || typeof user !== 'object') return false;
  
  // Validate name
  if (typeof user.name !== 'string' || user.name.trim() === '') {
    return false;
  }
  
  // Validate target skill
  if (typeof user.target_skill !== 'string' || user.target_skill.trim() === '') {
    return false;
  }
  
  // Validate target hours
  if (typeof user.target_hours !== 'number' || user.target_hours <= 0) {
    return false;
  }
  
  // Validate dates
  try {
    formatDate(user.start_date);
    if (user.target_date) formatDate(user.target_date);
  } catch (e) {
    return false;
  }
  
  return true;
}

module.exports = {
  validateEntry,
  validateUser
};