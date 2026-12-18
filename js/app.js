// PS05: основы JavaScript. Каждый блок ниже соответствует секции на странице.

// ---------------------------------------------------------------- 1. Типы

const DEFAULT_RAW_VALUE = '42abc';
let lastConversion = null; // меняется после каждого нажатия

function convert(rawValue) {
  const trimmed = rawValue.trim();

  const asNumber = Number(trimmed);
  const asInt = Number.parseInt(trimmed, 10);
  const asFloat = Number.parseFloat(trimmed);
  const asBoolean = Boolean(trimmed);

  // Number.isNaN ловит только настоящий NaN, в отличие от глобального isNaN
  const isNaNResult = Number.isNaN(asNumber);

  lastConversion = {
    input: trimmed,
    typeofInput: typeof trimmed,
    number: isNaNResult ? 'NaN' : asNumber,
    parseInt: Number.isNaN(asInt) ? 'NaN' : asInt,
    parseFloat: Number.isNaN(asFloat) ? 'NaN' : asFloat,
    boolean: asBoolean,
    backToString: String(asNumber),
    strictEqualsNumber: trimmed === asNumber,
    isNaNFlag: isNaNResult
  };

  return lastConversion;
}

function renderCoercion(result) {
  return [
    'input        : ' + result.input + '  (typeof ' + result.typeofInput + ')',
    'Number()     : ' + result.number,
    'parseInt()   : ' + result.parseInt,
    'parseFloat() : ' + result.parseFloat,
    'Boolean()    : ' + result.boolean,
    'String()     : ' + result.backToString,
    'input === Number(input) : ' + result.strictEqualsNumber,
    'Number.isNaN(Number())  : ' + result.isNaNFlag
  ].join('\n');
}

// ------------------------------------------------- 2. ?? и ?. с коротким замыканием

function describeScore(rawScore) {
  const parsed = rawScore.trim() === '' ? undefined : Number(rawScore);

  // ?? подставляет значение только для null/undefined
  const score = parsed ?? 'no score';

  // ?. безопасно достаёт вложенное свойство
  const profile = parsed === undefined ? null : { name: 'guest', stats: { points: parsed } };
  const points = profile?.stats?.points;

  // короткое замыкание: запись в localStorage только если он вообще доступен
  let storageNote = 'localStorage is not available';
  if (window.localStorage) {
    window.localStorage.setItem('ps05-score', String(score));
    storageNote = 'saved to localStorage';
  }

  return [
    '?? fallback      : ' + score,
    'optional chaining: ' + points,
    'short-circuit    : ' + storageNote
  ].join('\n');
}

// --------------------------------------- 3. Guard clauses и switch

function planPrice(planName, seats) {
  // guard clause: ранний выход вместо вложенных if
  if (!Number.isInteger(seats) || seats < 1) {
    return { ok: false, error: 'Seats must be a whole number of at least 1.' };
  }
  if (seats > 500) {
    return { ok: false, error: 'For more than 500 seats write to sales directly.' };
  }

  let perSeat = 0;
  let label = '';

  switch (planName) {
    case 'free':
      perSeat = 0;
      label = 'free plan, up to 3 seats';
      break;
    case 'pro':
      perSeat = 12;
      label = 'pro plan, $12 per seat';
      break;
    case 'team':
      perSeat = 9;
      label = 'team plan, $9 per seat';
      break;
    case 'enterprise':
      perSeat = 7;
      label = 'enterprise plan, $7 per seat';
      break;
    default:
      return { ok: false, error: 'Unknown plan: ' + planName };
  }

  // для free считаем по фактическому количеству мест, но не больше 3
  const billable = planName === 'free' ? Math.min(seats, 3) : seats;

  return {
    ok: true,
    label: label,
    total: perSeat * billable
  };
}

// --------------------------------------- 4. Циклы и методы массивов

function analyseNumbers(text) {
  const items = text.split(',').map(function (part) { return part.trim(); }).filter(Boolean);

  const numbers = [];
  const invalid = [];

  // for...of идёт по значениям
  for (const item of items) {
    const value = Number(item);
    if (Number.isNaN(value)) {
      invalid.push(item);
    } else {
      numbers.push(value);
    }
  }

  if (numbers.length === 0) {
    return 'No valid numbers found.';
  }

  // for...in идёт по индексам/ключам, Object.hasOwn отсекает унаследованное
  let oddPositions = '';
  const sample = { first: numbers[0], second: numbers[1] };
  for (const key in sample) {
    if (Object.hasOwn(sample, key)) {
      oddPositions += key + '=' + sample[key] + ' ';
    }
  }

  const doubled = numbers.map(function (n) { return n * 2; });
  const bigOnes = numbers.filter(function (n) { return n >= 10; });
  const total = numbers.reduce(function (sum, n) { return sum + n; }, 0);

  return [
    'input      : [' + numbers.join(', ') + ']',
    'for...of   : max is ' + Math.max.apply(null, numbers),
    'for...in   : ' + oddPositions.trim(),
    'map x2     : [' + doubled.join(', ') + ']',
    'filter >=10: [' + bigOnes.join(', ') + ']',
    'reduce sum : ' + total,
    'average    : ' + (total / numbers.length),
    invalid.length > 0 ? 'ignored    : [' + invalid.join(', ') + ']' : 'ignored    : nothing'
  ].join('\n');
}

// --------------------------------------- 5. DOM и валидация формы

const form = document.getElementById('signupForm');
const formStatus = document.getElementById('formStatus');
const formOutput = document.getElementById('outForm');

function setError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + 'Error');
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  error.textContent = message;
  return !message;
}

function validateForm(data) {
  const checks = [];

  checks.push(setError('userName', data.userName.trim().length < 2
    ? 'Enter at least 2 characters.'
    : ''));

  // простая проверка email: есть @ и точка после него
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.userEmail.trim());
  checks.push(setError('userEmail', emailOk ? '' : 'Enter a valid email address.'));

  const age = Number(data.userAge);
  const ageOk = data.userAge !== '' && Number.isInteger(age) && age >= 16 && age <= 99;
  checks.push(setError('userAge', ageOk ? '' : 'Age must be a whole number from 16 to 99.'));

  checks.push(setError('userAgree', data.userAgree ? '' : 'Please accept the terms.'));

  return checks.every(Boolean);
}

function showJson(data) {
  formOutput.textContent = JSON.stringify(data, null, 2);
}

// ---------------------------------------------------------------- wiring

document.getElementById('btnCoercion').addEventListener('click', function () {
  const raw = document.getElementById('rawValue').value || DEFAULT_RAW_VALUE;
  document.getElementById('outCoercion').textContent = renderCoercion(convert(raw));
});

document.getElementById('btnNullish').addEventListener('click', function () {
  const raw = document.getElementById('userScore').value;
  document.getElementById('outNullish').textContent = describeScore(raw);
});

document.getElementById('btnPlan').addEventListener('click', function () {
  const plan = document.getElementById('planSelect').value;
  const seats = Number(document.getElementById('seatsInput').value);
  const result = planPrice(plan, seats);
  const target = document.getElementById('outPlan');
  target.textContent = result.ok
    ? result.label + '\ntotal: $' + result.total
    : 'error: ' + result.error;
});

document.getElementById('btnArrays').addEventListener('click', function () {
  const text = document.getElementById('numList').value;
  document.getElementById('outArrays').textContent = analyseNumbers(text);
});

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const data = {
    userName: document.getElementById('userName').value,
    userEmail: document.getElementById('userEmail').value,
    userAge: document.getElementById('userAge').value,
    userAgree: document.getElementById('userAgree').checked
  };

  if (!validateForm(data)) {
    formStatus.textContent = 'Please fix the highlighted fields.';
    formStatus.className = 'form-status bad';
    formOutput.textContent = '';
    return;
  }

  formStatus.textContent = 'Form is valid. JSON preview below.';
  formStatus.className = 'form-status ok';

  showJson({
    userName: data.userName.trim(),
    userEmail: data.userEmail.trim(),
    userAge: Number(data.userAge),
    userAgree: data.userAgree
  });
});

document.getElementById('btnReset').addEventListener('click', function () {
  ['userName', 'userEmail', 'userAge', 'userAgree'].forEach(function (id) {
    document.getElementById(id).setAttribute('aria-invalid', 'false');
    document.getElementById(id + 'Error').textContent = '';
  });
  formStatus.textContent = '';
  formStatus.className = 'form-status';
  formOutput.textContent = '';
});
