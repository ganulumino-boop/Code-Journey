// 1

function addition(a, b) {
  return a + b;
}

console.log(addition(10, 20)); // 30
console.log(addition(30, 20)); // 50
console.log(addition(10, 90)); // 100

// 2

function howManySeconds(hours) {
  return hours * 3600;
}

console.log(howManySeconds(12)); // 43200
console.log(howManySeconds(8)); // 28800
console.log(howManySeconds(3)); // 10800

//3

function convert(minutes) {
  return minutes * 60;
}

console.log(convert(30)); // 1800
console.log(convert(10)); // 600
console.log(convert(20)); // 1200

//4

function footballPoints(wins, draws, losses) {
  let points = wins * 3 + draws + losses * 0;
  return points;
}

console.log(footballPoints(4, 3, 1)); // 15
console.log(footballPoints(10, 5, 0)); // 35
console.log(footballPoints(11, 0, 9)); // 33

// 5

function bitwiseAND(n1, n2) {
  return n1 & n2;
}

function bitwiseOR(n1, n2) {
  return n1 | n2;
}

function bitwiseXOR(n1, n2) {
  return n1 ^ n2;
}

console.log(bitwiseAND(10, 20)); // 0
console.log(bitwiseOR(10, 20)); // 30
console.log(bitwiseXOR(10, 20)); // 30

// 6

function getFirstValue(arr) {
  return arr[0];
}

console.log(getFirstValue(["Saab", "Volvo", "BMW"])); // Saab
console.log(getFirstValue([3, 5, 1])); // 3
console.log(getFirstValue(["hello", "world", "welcome"])); // hello

// 7

function addition(num) {
  return (num += 1);
}

console.log(addition(5)); // 6
console.log(addition(100)); // 101
console.log(addition(99)); // 100

// 8

function lessThan100(a, b) {
  sumOfNum = a + b;

  if (sumOfNum < 100) {
    return true;
  } else {
    return false;
  }
}

console.log(lessThan100(10, 20)); // true
console.log(lessThan100(50, 60)); // false
console.log(lessThan100(20, 50)); // true

// 9

function isSameNum(num1, num2) {
  if (num1 === num2) {
    return true;
  } else {
    return false;
  }
}

console.log(isSameNum(30, 30)); // true
console.log(isSameNum(20, 40)); // false
console.log(isSameNum(50, 50)); // true

// 10

function matchHouses(step) {
  return step * 5 + 1;
}

console.log(matchHouses(5)); // 26
console.log(matchHouses(0)); // 0
console.log(matchHouses(10)); // 51
