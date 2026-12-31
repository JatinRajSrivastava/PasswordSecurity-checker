function checkPassword(password) {
  if (!password) {
    return { score: 0, status: 'Invalid', isValid: false };
  }

  const checks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;
  const status = score <= 2 ? 'Weak' : score <= 4 ? 'Moderate' : 'Strong';

  return {
    score,
    status,
    isValid: score === 5,
    failedRules: Object.keys(checks).filter((key) => !checks[key]),
  };
}

// Check again every time the user types
const input = document.getElementById('password');
input.addEventListener('input', () => {
  const r = checkPassword(input.value);
  const missing = r.failedRules && r.failedRules.length ? ' (missing: ' + r.failedRules.join(', ') + ')' : '';
  document.getElementById('result').textContent = input.value ? r.status + missing : '';
});
