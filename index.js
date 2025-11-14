const convertToCelsius = (Fahrenheit) => {
  let celsius = ((Fahrenheit - 32) * 5) / 9;
  return celsius;
};

const describeTemperature = (Fahrenheit) => {
  let celsius = convertToCelsius(Fahrenheit);
  if (celsius < 0) {
    return `very cold`;
  } else if (celsius < 20) {
    return `cold`;
  } else if (celsius < 30) {
    return `warm`;
  } else if (celsius < 40) {
    return `hot`;
  } else {
    return `very hot`;
  }
};

let userInput = prompt(`type a temperature in Fahrenheit:`);

let fahrenheitTemp = parseFloat(userInput);

let celsiusTemp = convertToCelsius(fahrenheitTemp);

let feeling = describeTemperature(fahrenheitTemp);

alert(`That is ${celsiusTemp.toFixed(2)}C, which feels, ${feeling}!`);
