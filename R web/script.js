const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

const form = document.getElementById('converter-form');
const resultDiv = document.getElementById('result');
const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const swapBtn = document.getElementById('swap-btn');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  convertCurrency();
});

swapBtn.addEventListener('click', () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});

async function convertCurrency() {
  const amount = parseFloat(document.getElementById('amount').value);
  if (!amount || amount <= 0) {
    resultDiv.innerHTML = "<span style='color:#ff3555;font-weight:700;'>Please enter a valid amount.</span>";
    return;
  }
  const from = fromSelect.value;
  const to = toSelect.value;

  resultDiv.innerHTML = "<span style='color:#a56eff'>🔄 Converting...</span>";

  try {
    const response = await fetch(API_URL + from);
    const data = await response.json();

    if (!data.rates) {
      resultDiv.innerHTML = "<span style='color:#ff3555;'>Error fetching conversion rates.</span>";
      return;
    }

    const rate = data.rates[to];
    if (!rate) {
      resultDiv.innerHTML = "<span style='color:#ff3555;'>Currency not supported.</span>";
      return;
    }
    const converted = (amount * rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    resultDiv.innerHTML = `
      <span style="color:#a56eff;font-size:1.03em">${amount} ${from}</span>
      <br>=<br> 
      <span style="color:#ff7d5a;font-size:1.17em">${converted} ${to}</span>
    `;
  } catch (err) {
    resultDiv.innerHTML = "<span style='color:#ff3555;'>Conversion failed. Try again.</span>";
  }
}

