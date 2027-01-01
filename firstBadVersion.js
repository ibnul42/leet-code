/**
 * Definition for isBadVersion()
 *
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */

var isBadVersion = function (version) {
  const badVersion = 4;
  return version >= badVersion;
};
var solution = function (isBadVersion) {
  /**
   * @param {integer} n Total versions
   * @return {integer} The first bad version
   */
  return function (n) {
    let low = 1;
    let high = n;
    let result = n;
    while (low < high) {
      let mid = Math.floor(low + (high - low) / 2);
      if (isBadVersion(mid)) {
        result = mid;
        high = mid;
      } else {
        low = mid + 1;
      }
    }
    return result;
  };
};

// Example usage:
const firstBad = solution(isBadVersion);
console.log(firstBad(8)); // Output: 4
