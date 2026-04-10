/**
 * TimeFi Utils - Utility Functions
 * 
 * Common utility functions for TimeFi ecosystem
 */

// Format timestamp to human readable
function formatTimestamp(timestamp) {
  return new Date(timestamp).toLocaleString();
}

// Calculate time remaining
function calculateTimeRemaining(endTime) {
  const now = Date.now();
  const remaining = endTime - now;
  
  if (remaining <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }
  
  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  
  return { days, hours, minutes, seconds, total: remaining };
}

// Validate address format
function validateAddress(address) {
  return typeof address === 'string' && address.length > 0;
}

// Format amount with decimals
function formatAmount(amount, decimals = 6) {
  return Number(amount).toFixed(decimals);
}

// Parse amount string to number
function parseAmount(amountStr) {
  const num = parseFloat(amountStr);
  return isNaN(num) ? 0 : num;
}

// Generate unique ID
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Sleep utility
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Retry function with delay
async function retry(fn, maxRetries = 3, delay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await sleep(delay);
    }
  }
}

module.exports = {
  formatTimestamp,
  calculateTimeRemaining,
  validateAddress,
  formatAmount,
  parseAmount,
  generateId,
  sleep,
  retry
};