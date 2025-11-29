
for (let index = 1; index <= 15; index++) {
    if (index > 5) {
        console.log(index + "დიდია 5ზე");

    } else {
        console.log(index)
    }
}
let numbers = [3, 6, 9, 12, 15];
for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] % 2 === 0)
        console.log(numbers[index])
}


let text = "human"
let count = 0
for (let index = 0; index < text.length; index++) {
    if (text[index] === "a")
        count = count + 1;
    console.log("a", index);
}
console.log("სულ a ების რაოდენობა", count)


let texts = ["red, green, blue, yellow"];
for (let index = 0; index < texts.length; index++) {
    if (texts[index] > 5)
        console.log();

}
// for (let index = 1; index <= 50; index++) {
//     if (index % 7 === 0) {
//         console.log("გაყოფადია 7ზე ");
//     } else { console.log(index); }
// }

let nums = [4, 8, 12, 16, 20];
for (let index = 0; index < nums.length; index++) {
    console.log(nums[index] / 2);

}
let word = "javascript"
for (let index = 0; index < word.length; index++) {
    if (word[index] === "j") {
        break;
    }
    console.log(word[index])
}

let numbs = [5, 10, 15, 20, 25];
for (let index = 0; index < numbs.length; index++) {
    console.log(numbs[index] / 5);

}

let words = "hello word"
for (let index = 0; index < words.length; index++) {
    if (words[index] === "o") {
        continue;
    }
    console.log(words[index]);

}
for (let index = 1; index <= 10; index++) {
    console.log("10 *"[index]);

}
let numbers1 = [2, 7, 4, 9, 5];
for (let index = 0; index < numbers1.length; index++) {
    if (numbers1[index] > 4)
        console.log(numbers1[index] * "3");

}

for (let index = 1; index <= 30; index++) {
    if ([index] > 10) {
        console.log("მეტია 10 ზე");
    }
    console.log([index]);
}

let text1 = "frontend";
for (let index = 0; index < text1.length; index++) {
    if (text1[index] === "e")
        console.log([index], "ნაპოვნია e");

}



let numbs1 = [100, 200, 300, 400, 500];
for (let index = 0; index < numbs1.length; index++) {
    if (numbs1[index] < 250) {
        console.log(numbs1[index]);

    }
}