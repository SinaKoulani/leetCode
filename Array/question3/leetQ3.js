var findMaxValue = function(nums) {
    let count = 0;
    let max = 0;

    for (let i = 0; i < nums.length; i++) {

        if (nums[i] === 1) {
            count++;
        } else {
            if (count > max) {
                max = count;
            }

            count = 0;
        }
    }

    if (count > max) {
        max = count;
    }

    return max;
};


let nums = [1,1,0,1,1,1];

let result = findMaxValue(nums);

console.log(result);