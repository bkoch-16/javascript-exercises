const removeFromArray = function(array, ...values) {


let i = 0
while (i < values.length) {
    let j = 0

    while (j < array.length) {
        if (array[j] === values[i]) {
            array.splice(j,1)
            i--
        }
        j++
    }
    i++
}       
return array
};

// Do not edit below this line
module.exports = removeFromArray;
