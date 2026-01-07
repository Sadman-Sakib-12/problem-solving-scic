//  problem-1
function reverseString(str) {
    return str.split('').reverse().join('');
}

// problem-2

function countVowels(str) {
    let count = 0;
    let vowels = "aeiou";

    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

// problem-3

function isPalindrome(str) {
    let reversed = str.split('').reverse().join('');
    return str === reversed;
}

// problem-4

function findMax(arr) {
    let max = arr[0];

    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

// problem-5

function removeDuplicates(arr) {
    let unique = [];

    for (let num of arr) {
        if (!unique.includes(num)) {
            unique.push(num);
        }
    }
    return unique;
}

// problem-6

function sumArray(arr) {
    let sum = 0;

    for (let num of arr) {
        sum += num;
    }
    return sum;
}

// problem-7

function findEven(arr) {
    let even = [];

    for (let num of arr) {
        if (num % 2 === 0) {
            even.push(num);
        }
    }
    return even;
}

// problem-8

function capitalizeWords(str) {
    let words = str.split(" ");
    let result = [];

    for (let word of words) {
        result.push(word[0].toUpperCase() + word.slice(1));
    }
    return result.join(" ");
}

// problem-9

function factorial(num) {
    let result = 1;

    for (let i = 1; i <= num; i++) {
        result *= i;
    }
    return result;
}

// problem-10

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
