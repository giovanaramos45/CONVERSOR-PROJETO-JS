// Seleciona os elementos do DOM
const inputCurrency = document.querySelector(".input-currency");
const currencySelect = document.querySelector(".currency-select");
const convertButton = document.querySelector(".convert-button");
const currencyValueToConvert = document.querySelector(
  ".currency-value-to-convert"
);
const currencyValueConverted = document.querySelector(
  ".currency-value-converted"
);
const currencyName = document.querySelector(".currency-name");

// Taxas de câmbio (1 BRL = X em moeda estrangeira)
const exchangeRates = {
  dolar: 0.186, // 1 BRL = 0.19 USD
  euro: 0.159, // 1 BRL = 0.18 EUR
};

// Função para formatar valor em moeda brasileira
function formatBRL(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

// Função para formatar valor em moeda estrangeira
function formatCurrency(value, currency) {
  const currencySymbol = currency === "dolar" ? "US$" : "€";
  const formattedValue = value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currencySymbol} ${formattedValue}`;
}

// Função de conversão
function convertCurrency() {
  // Remove caracteres especiais e converte para número
  let inputValue = inputCurrency.value
    .replace(/[^\d.,]/g, "")
    .replace(",", ".");
  inputValue = parseFloat(inputValue);

  // Validação
  if (isNaN(inputValue) || inputValue <= 0) {
    currencyValueToConvert.textContent = "R$ 0,00";
    currencyValueConverted.textContent = "US$ 0,00";
    return;
  }

  const selectedCurrency = currencySelect.value;
  const rate = exchangeRates[selectedCurrency];

  // Calcula o valor convertido (BRL → moeda estrangeira)
  const convertedValue = inputValue * rate;

  // Atualiza os valores exibidos
  currencyValueToConvert.textContent = formatBRL(inputValue);
  currencyValueConverted.textContent = formatCurrency(
    convertedValue,
    selectedCurrency
  );

  // Atualiza o nome da moeda
  const currencyNames = {
    dolar: "Dólar",
    euro: "Euro",
  };
  currencyName.textContent = currencyNames[selectedCurrency];
}

// Eventos
convertButton.addEventListener("click", convertCurrency);
inputCurrency.addEventListener("keypress", (event) => {
  if (event.key === "Enter") convertCurrency();
});
currencySelect.addEventListener("change", convertCurrency);
inputCurrency.addEventListener("input", convertCurrency);
