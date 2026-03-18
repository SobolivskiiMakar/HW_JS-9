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














// Напиши функцію findLongestWord(string), яка приймає параметром довільний рядок
// (в рядку будуть тільки слова і прогалини) і повертає найдовше слово в цьому рядку.

const findLongestWord = (string) => {
  const arr = string.split(" ");
  console.log(arr)
  let maxNumber = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > maxNumber) {
      maxNumber = arr[i];
    }
  }
  return maxNumber;
};
console.log(findLongestWord(prompt("Напишіть слова через 1 пробіл")));
