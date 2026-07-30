function A(nums) {
    let answer = [];

    for (let i = 0; i < nums.length; i++) {
        answer.push(nums[i]);
    }

    for (let i = 0; i < nums.length; i++) {
        answer.push(nums[i]);
    }

    return answer;
}

let result = A([1, 2, 3]);

console.log(result);