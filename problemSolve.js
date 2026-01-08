
// problem 1 

function reverseString(str){
 let reverseStr = str.split('').reverse().join('');

return reverseStr;
}

console.log(reverseString("hello"));

// problem 2

function totalVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";
  
    for (let aplha of str) {
      if (vowels.includes(aplha)) {
        count++;
      }
    }
  
    return count;
  }
  

  console.log(totalVowels("programming"));


//   problem 3

function Palindrome(str) {

    let reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
  }
  
  console.log(Palindrome("madam")); 
  console.log(Palindrome("hello")); 
  console.log(Palindrome("tree")); 

//   problem 4

function maxNumber(arr) {

    let max = arr[0];
  
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > max) {
        max = arr[i];
      }
    }
  
    return max;
  }
  
  // Example
  console.log(maxNumber([5, 1, 9, 3])); 
  
  
//   problem 5

function removeDuplicates(arr) {

    let newArr = [];
  
    for (let num of arr) {

      if (!newArr.includes(num)) {
        newArr.push(num);
      }
    }
  
    return newArr;
  }
  
  console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));


//   problem 6

function sumArray(arr) {

    let sum = 0;
  
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
  
    return sum;
  }
  
  
  console.log(sumArray([1, 2, 3, 4]));

//   problem 7

function findEven(arr) {
    let even = [];
  
    for (let num of arr) {
      if (num % 2 === 0) {
        even.push(num);
      }
    }
  
    return even;
  }
  
  console.log(findEven([1, 2, 3, 4, 5, 6]));

//   problem 8

function capitalizeWords(str) {
    let words = str.split(' ');
    let capitalized = [];
  
    for (let word of words) {
      capitalized.push(word[0].toUpperCase() + word.slice(1));
    }
  
    return capitalized.join(' ');
  }
  
  console.log(capitalizeWords("hello world")); 
  

//   problem 9
function factorialNumber(num) {

    let fnum = 1; 
  
    for (let i = 1; i <= num; i++) {

        fnum *= i; 
    }
  
    return fnum;
  }
  
 
  console.log(factorialNumber(5)); 



//   problem  10

function pingPong() {
    for (let i = 1; i <= 20; i++) {
      if (i % 3 === 0 && i % 5 === 0) {
        console.log("PingPong");
      } else if (i % 3 === 0) {
        console.log("Ping");
      } else if (i % 5 === 0) {
        console.log("Pong");
      } else {
        console.log(i);
      }
    }
  }
  
  pingPong();
  
  
  
  
  
  