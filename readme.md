## 1. Two Sum

###### Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

###### You may assume that each input would have exactly one solution, and you may not use the same element twice.

###### You can return the answer in any order.

## 27. Remove Element

###### Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The relative order of the elements may be changed.

###### Since it is impossible to change the length of the array in some languages, you must instead have the result be placed in the first part of the array nums. More formally, if there are k elements after removing the duplicates, then the first k elements of nums should hold the final result. It does not matter what you leave beyond the first k elements.

###### Return k after placing the final result in the first k slots of nums.

###### Do not allocate extra space for another array. You must do this by modifying the input array in-place with O(1) extra memory.

## 26. Remove Duplicates from Sorted Array

###### Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same.

###### Since it is impossible to change the length of the array in some languages, you must instead have the result be placed in the first part of the array nums. More formally, if there are k elements after removing the duplicates, then the first k elements of nums should hold the final result. It does not matter what you leave beyond the first k elements.

###### Return k after placing the final result in the first k slots of nums.

###### Do not allocate extra space for another array. You must do this by modifying the input array in-place with O(1) extra memory.

## 9. Palindrome Number

###### Given an integer x, return true if x is palindrome integer.

###### An integer is a palindrome when it reads the same backward as forward.

###### For example, 121 is a palindrome while 123 is not.

## 69. Sqrt(x)

###### Given a non-negative integer x, compute and return the square root of x.

###### Since the return type is an integer, the decimal digits are truncated, and only the integer part of the result is returned.

###### Note: You are not allowed to use any built-in exponent function or operator, such as pow(x, 0.5) or x \*\* 0.5.

## 58. Length of Last Word

###### Given a string s consisting of some words separated by some number of spaces, return the length of the last word in the string.

###### A word is a maximal substring consisting of non-space characters only.

## 28. Implement strStr()

###### Implement strStr().

###### Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.

###### Clarification:

###### What should we return when needle is an empty string? This is a great question to ask during an interview.

###### For the purpose of this problem, we will return 0 when needle is an empty string. This is consistent to C's strstr() and Java's indexOf().

## 1342. Number of Steps to Reduce a Number to Zero

###### Given an integer num, return the number of steps to reduce it to zero.

###### In one step, if the current number is even, you have to divide it by 2, otherwise, you have to subtract 1 from it.

## 66. Plus One

###### You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading 0's.

###### Increment the large integer by one and return the resulting array of digits.

## 7. Reverse Integer

###### Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.

###### Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

## 1480. Running Sum of 1d Array

###### Given an array nums. We define a running sum of an array as runningSum[i] = sum(nums[0]…nums[i]).

###### Return the running sum of nums.

## 724. Find Pivot Index

###### Given an array of integers nums, calculate the pivot index of this array.

###### The pivot index is the index where the sum of all the numbers strictly to the left of the index is equal to the sum of all the numbers strictly to the index's right.

###### If the index is on the left edge of the array, then the left sum is 0 because there are no elements to the left. This also applies to the right edge of the array.

###### Return the leftmost pivot index. If no such index exists, return -1.

## 205. Isomorphic Strings

###### Given two strings s and t, determine if they are isomorphic.

###### Two strings s and t are isomorphic if the characters in s can be replaced to get t.

###### All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself.

## 392. Is Subsequence

###### A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., "ace" is a subsequence of "abcde" while "aec" is not).

# LeetCode 75

## 1768. Merge Strings Alternately

###### You are given two strings word1 and word2. Merge the strings by adding letters in alternating order, starting with word1. If a string is longer than the other, append the additional letters onto the end of the merged string.

###### Return the merged string.

# 1071. Greatest Common Divisor of Strings

###### For two strings s and t, we say "t divides s" if and only if s = t + ... + t (i.e., t is concatenated with itself one or more times).

###### Given two strings str1 and str2, return the largest string x such that x divides both str1 and str2.

# 605. Can Place Flowers

###### You have a long flowerbed in which some of the plots are planted, and some are not. However, flowers cannot be planted in adjacent plots.

###### Given an integer array flowerbed containing 0's and 1's, where 0 means empty and 1 means not empty, and an integer n, return true if n new flowers can be planted in the flowerbed without violating the no-adjacent-flowers rule and false otherwise.

# 345. Reverse Vowels of a String

###### Given a string s, reverse only all the vowels in the string and return it.

###### The vowels are 'a', 'e', 'i', 'o', and 'u', and they can appear in both lower and upper cases, more than once.

# 151. Reverse Words in a String

###### Given an input string s, reverse the order of the words.

###### A word is defined as a sequence of non-space characters. The words in s will be separated by at least one space.

###### Return a string of the words in reverse order concatenated by a single space.

###### Note that s may contain leading or trailing spaces or multiple spaces between two words. The returned string should only have a single space separating the words. Do not include any extra spaces.

# 238. Product of Array Except Self

###### Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].

###### The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

###### You must write an algorithm that runs in O(n) time and without using the division operation.

# 334. Increasing Triplet Subsequence

###### Given an integer array nums, return true if there exists a triple of indices (i, j, k) such that i < j < k and nums[i] < nums[j] < nums[k]. If no such indices exists, return false.

# 30 Days of JavaScript

# 2667. Create Hello World Function

###### Write a function createHelloWorld. It should return a new function that always returns "Hello World".

# 2620. Counter

###### Given an integer n, return a counter function. This counter function initially returns n and then returns 1 more than the previous value every subsequent time it is called (n, n + 1, n + 2, etc).

# 2704. To Be Or Not To Be

###### Write a function expect that helps developers test their code. It should take in any value val and return an object with the following two functions.

###### toBe(val) accepts another value and returns true if the two values === each other. If they are not equal, it should throw an error "Not Equal".

###### notToBe(val) accepts another value and returns true if the two values !== each other. If they are equal, it should throw an error "Equal".

# 2635. Apply Transform Over Each Element in Array

###### Given an integer array arr and a mapping function fn, return a new array with a transformation applied to each element.

###### The returned array should be created such that returnedArray[i] = fn(arr[i], i).

###### Please solve it without the built-in Array.map method.

# 2634. Filter Elements from Array

###### Given an integer array arr and a filtering function fn, return a filtered array filteredArr.

###### The fn function takes one or two arguments:

###### arr[i] - number from the arr

###### i - index of arr[i]

###### filteredArr should only contain the elements from the arr for which the expression fn(arr[i], i) evaluates to a ###### truthy value. A truthy value is a value where Boolean(value) returns true.

###### Please solve it without the built-in Array.filter method.

# 2626. Array Reduce Transformation

###### Given an integer array nums, a reducer function fn, and an initial value init, return the final result obtained by executing the fn function on each element of the array, sequentially, passing in the return value from the calculation on the preceding element.

###### This result is achieved through the following operations: val = fn(init, nums[0]), val = fn(val, nums[1]), val = fn(val, nums[2]), ... until every element in the array has been processed. The ultimate value of val is then returned.

###### If the length of the array is 0, the function should return init.

###### Please solve it without using the built-in Array.reduce method.

# 2629. Function Composition

###### Given an array of functions [f1, f2, f3, ..., fn], return a new function fn that is the function composition of the array of functions.

###### The function composition of [f(x), g(x), h(x)] is fn(x) = f(g(h(x))).

###### The function composition of an empty list of functions is the identity function f(x) = x.

###### You may assume each function in the array accepts one integer as input and returns one integer as output.

# 2703. Return Length of Arguments Passed

###### Write a function argumentsLength that returns the count of arguments passed to it.

# 2703. Return Length of Arguments Passed

###### Write a function argumentsLength that returns the count of arguments passed to it.

# 2666. Allow One Function Call

###### Given a function fn, return a new function that is identical to the original function except that it ensures fn is called at most once.

###### The first time the returned function is called, it should return the same result as fn.

###### Every subsequent time it is called, it should return undefined.

# 2623. Memoize

###### Given a function fn, return a memoized version of that function.

###### A memoized function is a function that will never be called twice with the same inputs. Instead it will return a cached value.

###### You can assume there are 3 possible input functions: sum, fib, and factorial.

###### sum accepts two integers a and b and returns a + b. Assume that if a value has already been cached for the arguments (b, a) where a != b, it cannot be used for the arguments (a, b). For example, if the arguments are (3, 2) and (2, 3), two separate calls should be made.

###### fib accepts a single integer n and returns 1 if n <= 1 or fib(n - 1) + fib(n - 2) otherwise.

###### factorial accepts a single integer n and returns 1 if n <= 1 or factorial(n - 1) \* n otherwise.

# 2723. Add Two Promises

###### Given two promises promise1 and promise2, return a new promise. promise1 and promise2 will both resolve with a number. The returned promise should resolve with the sum of the two numbers.

# 2621. Sleep

###### Given a positive integer millis, write an asynchronous function that sleeps for millis milliseconds. It can resolve any value.

# 2715. Timeout Cancellation

###### Given a function fn, an array of arguments args, and a timeout t in milliseconds, return a cancel function cancelFn.

###### After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.

###### setTimeout(cancelFn, cancelTimeMs)

###### Initially, the execution of the function fn should be delayed by t milliseconds.

###### If, before the delay of t milliseconds, the function cancelFn is invoked, it should cancel the delayed execution of fn. Otherwise, if cancelFn is not invoked within the specified delay t, fn should be executed with the provided args as arguments.

# 2725. Interval Cancellation

###### Given a function fn, an array of arguments args, and an interval time t, return a cancel function cancelFn.

###### After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.

###### setTimeout(cancelFn, cancelTimeMs)

###### The function fn should be called with args immediately and then called again every t milliseconds until cancelFn is called at cancelTimeMs ms.

# 2637. Promise Time Limit

###### Given an asynchronous function fn and a time t in milliseconds, return a new time limited version of the input function. fn takes arguments provided to the time limited function.

###### The time limited function should follow these rules:

###### If the fn completes within the time limit of t milliseconds, the time limited function should resolve with the result.

###### If the execution of the fn exceeds the time limit, the time limited function should reject with the string "Time Limit Exceeded".

# 2622. Cache With Time Limit

###### Write a class that allows getting and setting key-value pairs, however a time until expiration is associated with each key.

###### The class has three public methods:

###### set(key, value, duration): accepts an integer key, an integer value, and a duration in milliseconds. Once the duration has elapsed, the key should be inaccessible. The method should return true if the same un-expired key already exists and false otherwise. Both the value and duration should be overwritten if the key already exists.

###### get(key): if an un-expired key exists, it should return the associated value. Otherwise it should return -1.

###### count(): returns the count of un-expired keys.

# 2627. Debounce

###### Given a function fn and a time in milliseconds t, return a debounced version of that function.

###### A debounced function is a function whose execution is delayed by t milliseconds and whose execution is cancelled if it is called again within that window of time. The debounced function should also receive the passed parameters.

###### For example, let's say t = 50ms, and the function was called at 30ms, 60ms, and 100ms.

###### The first 2 function calls would be cancelled, and the 3rd function call would be executed at 150ms.

###### If instead t = 35ms, The 1st call would be cancelled, the 2nd would be executed at 95ms, and the 3rd would be executed at 135ms.

# 2721. Execute Asynchronous Functions in Parallel

###### Given an array of asynchronous functions functions, return a new promise promise. Each function in the array accepts no arguments and returns a promise. All the promises should be executed in parallel.

###### promise resolves:

###### When all the promises returned from functions were resolved successfully in parallel. The resolved value of promise should be an array of all the resolved values of promises in the same order as they were in the functions. The promise should resolve when all the asynchronous functions in the array have completed execution in parallel.

###### promise rejects:

###### When any of the promises returned from functions were rejected. promise should also reject with the reason of the first rejection.

###### Please solve it without using the built-in Promise.all function.

# 2727. Is Object Empty

###### Given an object or an array, return if it is empty.

###### An empty object contains no key-value pairs.

###### An empty array contains no elements.

###### You may assume the object or array is the output of JSON.parse.

# 2677. Chunk Array

###### Given an array arr and a chunk size size, return a chunked array.

###### A chunked array contains the original elements in arr, but consists of subarrays each of length size. The length of the last subarray may be less than size if arr.length is not evenly divisible by size.

###### You may assume the array is the output of JSON.parse. In other words, it is valid JSON.

###### Please solve it without using lodash's \_.chunk function.

# 2619. Array Prototype Last

###### Write code that enhances all arrays such that you can call the array.last() method on any array and it will return the last element. If there are no elements in the array, it should return -1.

###### You may assume the array is the output of JSON.parse.

# 2631. Group By

###### Write code that enhances all arrays such that you can call the array.groupBy(fn) method on any array and it will return a grouped version of the array.

###### A grouped array is an object where each key is the output of fn(arr[i]) and each value is an array containing all items in the original array which generate that key.

###### The provided callback fn will accept an item in the array and return a string key.

###### The order of each value list should be the order the items appear in the array. Any order of keys is acceptable.

###### Please solve it without lodash's \_.groupBy function.

# 2724. Sort By

###### Given an array arr and a function fn, return a sorted array sortedArr. You can assume fn only returns numbers and those numbers determine the sort order of sortedArr. sortedArr must be sorted in ascending order by fn output.

###### You may assume that fn will never duplicate numbers for a given array.

# 2722. Join Two Arrays by ID

###### Given two arrays arr1 and arr2, return a new array joinedArray. All the objects in each of the two inputs arrays will contain an id field that has an integer value.

###### joinedArray is an array formed by merging arr1 and arr2 based on their id key. The length of joinedArray should be the length of unique values of id. The returned array should be sorted in ascending order based on the id key.

###### If a given id exists in one array but not the other, the single object with that id should be included in the result array without modification.

###### If two objects share an id, their properties should be merged into a single object:

###### If a key only exists in one object, that single key-value pair should be included in the object.

###### If a key is included in both objects, the value in the object from arr2 should override the value from arr1.

# 2625. Flatten Deeply Nested Array

###### Given a multi-dimensional array arr and a depth n, return a flattened version of that array.

###### A multi-dimensional array is a recursive data structure that contains integers or other multi-dimensional arrays.

###### A flattened array is a version of that array with some or all of the sub-arrays removed and replaced with the actual elements in that sub-array. This flattening operation should only be done if the current depth of nesting is less than n. The depth of the elements in the first array are considered to be 0.

###### Please solve it without the built-in Array.flat method.

# 2695. Array Wrapper

###### Create a class ArrayWrapper that accepts an array of integers in its constructor. This class should have two features:

###### When two instances of this class are added together with the + operator, the resulting value is the sum of all the elements in both arrays.

###### When the String() function is called on the instance, it will return a comma separated string surrounded by brackets. For example, [1,2,3].

# 2726. Calculator with Method Chaining

###### Design a Calculator class. The class should provide the mathematical operations of addition, subtraction, multiplication, division, and exponentiation. It should also allow consecutive operations to be performed using method chaining. The Calculator class constructor should accept a number which serves as the initial value of result.

# 283. Move Zeroes

###### Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.

###### Note that you must do this in-place without making a copy of the array.

# 643. Maximum Average Subarray I

###### You are given an integer array nums consisting of n elements, and an integer k.

###### Find a contiguous subarray whose length is equal to k that has the maximum average value and return this value. Any answer with a calculation error less than 10-5 will be accepted.

# 443. String Compression

###### Given an array of characters chars, compress it using the following algorithm:

###### Begin with an empty string s. For each group of consecutive repeating characters in chars:

###### If the group's length is 1, append the character to s.

###### Otherwise, append the character followed by the group's length.

###### The compressed string s should not be returned separately, but instead, be stored in the input character array chars. Note that group lengths that are 10 or longer will be split into multiple characters in chars.

###### After you are done modifying the input array, return the new length of the array.

###### You must write an algorithm that uses only constant extra space.

# 1679. Max Number of K-Sum Pairs

###### You are given an integer array nums and an integer k.

###### In one operation, you can pick two numbers from the array whose sum equals k and remove them from the array.

###### Return the maximum number of operations you can perform on the array.

# 2215. Find the Difference of Two Arrays

###### Given two 0-indexed integer arrays nums1 and nums2, return a list answer of size 2 where:

###### answer[0] is a list of all distinct integers in nums1 which are not present in nums2.

###### answer[1] is a list of all distinct integers in nums2 which are not present in nums1.

###### Note that the integers in the lists may be returned in any order.

# 152. Maximum Product Subarray

###### Given an integer array nums, find a subarray that has the largest product, and return the product.

###### The test cases are generated so that the answer will fit in a 32-bit integer.

# 628. Maximum Product of Three Numbers

###### Given an integer array nums, find three numbers whose product is maximum and return the maximum product.

# 2390. Removing Stars From a String

###### You are given a string s, which contains stars \*.

###### In one operation, you can:

- Choose a star in s.
- Remove the closest non-star character to its left, as well as remove the star itself.

###### Return the string after all stars have been removed.

###### Note:

- The input will be generated such that the operation is always possible.
- It can be shown that the resulting string will always be unique.

# 5. Longest Palindromic Substring

###### Given a string s, return the longest palindromic substring in s.

# 80. Remove Duplicates from Sorted Array II

###### Given an integer array nums sorted in non-decreasing order, remove some duplicates in-place such that each unique element appears at most twice. The relative order of the elements should be kept the same.

###### Since it is impossible to change the length of the array in some languages, you must instead have the result be placed in the first part of the array nums. More formally, if there are k elements after removing the duplicates, then the first k elements of nums should hold the final result. It does not matter what you leave beyond the first k elements.

###### Return k after placing the final result in the first k slots of nums.

###### Do not allocate extra space for another array. You must do this by modifying the input array in-place with O(1) extra memory.

# 169. Majority Element

###### Given an array nums of size n, return the majority element.

###### The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.

# 189. Rotate Array

###### Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

# 121. Best Time to Buy and Sell Stock

###### You are given an array prices where prices[i] is the price of a given stock on the ith day.

###### You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

###### Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

# 55. Jump Game

###### You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position.

###### Return true if you can reach the last index, or false otherwise.

# 125. Valid Palindrome

###### A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

###### Given a string s, return true if it is a palindrome, or false otherwise.

# 167. Two Sum II - Input Array Is Sorted

###### Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.

###### Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2.

###### The tests are generated such that there is exactly one solution. You may not use the same element twice.

###### Your solution must use only constant extra space.

# 209. Minimum Size Subarray Sum

###### Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.

# 3. Longest Substring Without Repeating Characters

###### Given a string s, find the length of the longest substring without duplicate characters.

# 383. Ransom Note

###### Given two strings ransomNote and magazine, return true if ransomNote can be constructed by using the letters from magazine and false otherwise.

###### Each letter in magazine can only be used once in ransomNote.

# 290. Word Pattern

###### Given a pattern and a string s, find if s follows the same pattern.

###### Here follow means a full match, such that there is a bijection between a letter in pattern and a non-empty word in s. Specifically:

###### Each letter in pattern maps to exactly one unique word in s.
###### Each unique word in s maps to exactly one letter in pattern.
###### No two letters map to the same word, and no two words map to the same letter.

# 20. Valid Parentheses

###### Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

###### An input string is valid if:

###### Open brackets must be closed by the same type of brackets.
###### Open brackets must be closed in the correct order.
###### Every close bracket has a corresponding open bracket of the same type.

# 150. Evaluate Reverse Polish Notation

###### You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation.

###### Evaluate the expression. Return an integer that represents the value of the expression.

###### Note that:

###### The valid operators are '+', '-', '*', and '/'.
###### Each operand may be an integer or another expression.
###### The division between two integers always truncates toward zero.
###### There will not be any division by zero.
###### The input represents a valid arithmetic expression in a reverse polish notation.
###### The answer and all the intermediate calculations can be represented in a 32-bit integer.

# 242. Valid Anagram

###### Given two strings s and t, return true if t is an anagram of s, and false otherwise.

# 219. Contains Duplicate II

###### Given an integer array nums and an integer k, return true if there are two distinct indices i and j in the array such that nums[i] == nums[j] and abs(i - j) <= k.

# 202. Happy Number

###### Write an algorithm to determine if a number n is happy.

###### A happy number is a number defined by the following process:

###### Starting with any positive integer, replace the number by the sum of the squares of its digits.
###### Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.
###### Those numbers for which this process ends in 1 are happy.
###### Return true if n is a happy number, and false if not.

# 128. Longest Consecutive Sequence

###### Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.

###### You must write an algorithm that runs in O(n) time.

# 71. Simplify Path

###### You are given an absolute path for a Unix-style file system, which always begins with a slash '/'. Your task is to transform this absolute path into its simplified canonical path.

###### The rules of a Unix-style file system are as follows:

###### A single period '.' represents the current directory.
###### A double period '..' represents the previous/parent directory.
###### Multiple consecutive slashes such as '//' and '///' are treated as a single slash '/'.
###### Any sequence of periods that does not match the rules above should be treated as a valid directory or file name. For example, '...' and '....' are valid directory or file names.
###### The simplified canonical path should follow these rules:

###### The path must start with a single slash '/'.
###### Directories within the path must be separated by exactly one slash '/'.
###### The path must not end with a slash '/', unless it is the root directory.
###### The path must not have any single or double periods ('.' and '..') used to denote current or parent directories.
###### Return the simplified canonical path.

# 14. Longest Common Prefix

###### Write a function to find the longest common prefix string amongst an array of strings.

###### If there is no common prefix, return an empty string "".

# 122. Best Time to Buy and Sell Stock II

###### You are given an integer array prices where prices[i] is the price of a given stock on the ith day.

###### On each day, you may decide to buy and/or sell the stock. You can only hold at most one share of the stock at any time. However, you can sell and buy the stock multiple times on the same day, ensuring you never hold more than one share of the stock.

###### Find and return the maximum profit you can achieve.

# 274. H-Index

###### Given an array of integers citations where citations[i] is the number of citations a researcher received for their ith paper, return the researcher's h-index.

###### According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of h such that the given researcher has published at least h papers that have each been cited at least h times.

# 100. Same Tree

###### Given the roots of two binary trees p and q, write a function to check if they are the same or not.

###### Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

# 83. Remove Duplicates from Sorted List

###### Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.

# 22. Generate Parentheses

###### Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.

# 278. First Bad Version

###### You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version of your product fails the quality check. Since each version is developed based on the previous version, all the versions after a bad version are also bad.

###### Suppose you have n versions [1, 2, ..., n] and you want to find out the first bad one, which causes all the following ones to be bad.

###### You are given an API bool isBadVersion(version) which returns whether version is bad. Implement a function to find the first bad version. You should minimize the number of calls to the API.