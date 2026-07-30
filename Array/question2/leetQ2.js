function shuffle(nums) {
    let answer = [];

    let n = nums.length / 2;

    let x = nums.slice(0, n);
    let y = nums.slice(n);

    for (let i = 0; i < n; i++) {
        answer.push(x[i]);
        answer.push(y[i]);
    }

    return answer;
}


let nums = ["x1", "x2", "x3", "y1", "y2", "y3"];

let result = shuffle(nums);

console.log(result);