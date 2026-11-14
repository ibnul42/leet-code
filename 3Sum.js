/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
  nums.sort((a, b) => a - b);
  console.log("NUMS:", nums);
  for (let i = 0; i < nums.length; i++) {
    const target = nums[i];
    for (let j = 0; j < nums.length - 1; j++) {
      if (j === i) continue;
      if (nums[j] + nums[j + 1] + target === 0) {
        console.log(nums[i], nums[j], nums[j + 1],"index: ", i,j,j+1);
      }
    }
  }
};

// Example usages:
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // Output: [[-1,-1,2],[-1,0,1]]
// console.log(threeSum([])); // Output: []
