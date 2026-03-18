// Напиши функцію logItems(array), яка отримує масив і використовує цикл for,
//  який для кожного елемента масиву буде виводити в консоль повідомлення в форматі [номер елемента] - [значення елемента].

const logItems = (array) => {
  // let sum
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }

  // return sum
};

console.log(logItems(["poly", "ajax", "max"]));

// Напиши скрипт підрахунку вартості гравіювання прикрас. Для цього створи функцію calculateEngravingPrice(message, pricePerWord)
//  приймаючу рядок (в рядку будуть тільки слова і прогалини) і ціну гравіювання одного слова, і повертає ціну гравіювання всіх слів в рядку.

const calculateEngravingPrice = (message, pricePerWord) => {
  let sum = 0
  const arrMessage = message.split(" ")
  sum = arrMessage.length * pricePerWord
  return sum
}

// console.log(calculateEngravingPrice(prompt("Введіть рядок слів, яких треба награвіювати"), Number(prompt("Введіть ціну одного слова"))))

// Напиши функцію findLongestWord(string), яка приймає параметром довільний рядок
// (в рядку будуть тільки слова і прогалини) і повертає найдовше слово в цьому рядку.

const findLongestWord = (string) => {
  const arr = string.split(" ");
  console.log(arr)
  let maxNumber = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > maxNumber.length) {
      maxNumber = arr[i];
    }
  }
  return maxNumber;
};
console.log(findLongestWord(prompt("Напишіть слова через 1 пробіл")));

// Напиши функцію formatString(string) яка приймає рядок і форматує його якщо необхідно.

// Якщо довжина рядка не перевищує 40 символів, функція повертає її в початковому вигляді.
// Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець рядка три крапки '...', після чого повертає укорочену версію.

const formatString = (string) => {
  // const arrString = string.split("");
  if (string.length > 40) {
     const fullString = string.slice(0, 40);
    return `${fullString}...`;
  } else {
    return string;
  }
};

// console.log(formatString(prompt("Введіть будь-який рядок").trim()));

// Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок.
//  Функція перевіряє її на вміст слів spam і sale. Якщо знайшли заборонене слово,
//  то функція повертає true, якщо заборонених слів немає функція повертає false.
// Слова в рядку можуть бути в довільному регістрі.

const checkForSpam = (message) => {
  if (message.includes("spam")) {
    return "true";
  } else if (message.includes("sale")) {
    return "true";
  } else {
    return "false";
  }
};

console.log(checkForSpam(prompt("Введіть рядок").toLocaleLowerCase().trim()));



// Напиши скрипт з наступним функціоналом:

// При завантаженні сторінки користувачеві пропонується в prompt ввести число. Введення зберігається в змінну input і додається в масив чисел numbers.
// Операція введення числа користувачем і збереження в масив триває до тих пор, пір, поки користувач не натисне Cancel в prompt.
// Після того як користувач припинив введення натиснувши Cancel, якщо масив не порожній, 
// необхідно порахувати суму всіх елементів масиву і записати її в змінну total. Використовуй цикл for або for...of. 
// Після чого в консоль виведи рядок 'Загальна сума чисел дорівнює [сума]'.

// 🔔 Робити перевірку того, що користувач ввів саме число, а не довільний набір символів,
//  не обов'язково. Якщо хочеш, в разі некоректного введення, показуй alert з текстом 'Було введено не число, 
// попробуйте ще раз', при цьому результат promptзаписувати в масив чисел не потрібно, після чого знову користувачеві пропонується ввести число в prompt.

// let input;
// const numbers = [];
// let total = 0;


const doCheck = (input) => {
  if (input !== "") {
    const numbers = input.split("")
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
      total += Number(numbers[i])
    }
    console.log(`Загальна сума чисел дорівнює ${total}`)
  }
 
}

doCheck(prompt("Введіть число"))