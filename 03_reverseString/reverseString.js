const reverseString = function(string) {
const reverseOrder = []
let len = string.length
let output = ""
for (let i = 1; i <= len; i++) {
    reverseOrder[len - i] = string.at(i-1)
}
for (let j = 0; j < len; j++) {
    output += reverseOrder[j]
}
return output
};

// Do not edit below this line
module.exports = reverseString;
