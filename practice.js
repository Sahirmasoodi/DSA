function findSecondLargest(arr) {
  let firstLargest = -Infinity;
  let secondLargest = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > firstLargest) {
      secondLargest = firstLargest;
      firstLargest = arr[i];
    }
    if (secondLargest < arr[i] && arr[i] !== firstLargest) {
      secondLargest = arr[i];
    }
  }
  return secondLargest;
}
// console.log(findSecondLargest([2, 8, 9, 12, 34, 98, 51,3,65]));

function star(n) {
  let x = "";
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      x = x + " * ";
    }

    console.log(x);
    x = "";
  }
}
// console.log(star(5));

function countDigits(n) {
  if (n == 0) {
    return 1;
  }

  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count;
}
// console.log(countDigits(12345));

// function isPalindrome(){

// }
// console.log(isPalindrome());

function removeDuplicates(arr) {
  let n = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[n] < arr[i]) {
      ++n;
      arr[n] = arr[i];
    }
  }
  return n;
}
// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

var removeElement = function (nums, val) {
  let n = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[n] = nums[i];
      n++;
    }
  }

  return nums;
};
// console.log(removeElement([3, 3, 2, 2, 3], 3));

var reverseString = function (strs) {
  let n = 0;
  let m = strs.length - 1;
  while (n < m) {
    let temp = strs[n];
    strs[n] = strs[m];
    strs[m] = temp;
    n++;
    m--;
  }
  return strs;
};
// console.log(reverseString(["h", "e", "L","Z", "l", "o"]));

var maxProfit = function (prices) {
  let max = 0;
  let min = prices[0];
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] - min > max) {
      max = prices[i] - min;
    }
    if (prices[i] < min) {
      min = prices[i];
    }
  }
  return max;
};
// console.log(maxProfit([7, 1, 5, 3, 6, 4]));
// var merge = function (nums1, m, nums2, n) {
//   let num1Copy = nums1.slice(0, m);
//   let p1 = 0;
//   let p2 = 0;
//   for (let i = 0; i < m + n; i++) {
//     if (p2 >= n || (p1 < m && num1Copy[p1] < nums2[p2])) {
//       nums1[i] = num1Copy[p1];
//       p1++;
//     } else {
//       nums1[i] = nums2[p2];
//       p2++;
//     }
//   }
//   return nums1;
// };
var merge = function (nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;
  for (let i = m + n - 1; i >= 0; i--) {
    if (p2 < 0 || (p1 >= 0 && nums1[p1] > nums2[p2])) {
      nums1[i] = nums1[p1];
      p1--;
    } else {
      nums1[i] = nums2[p2];
      p2--;
    }
  }
  return nums1;
};
// console.log(merge([1, 1, 0, 0, 0, 0], 2, [3, 3, 3, 3], 4));

var moveZeroes = function (nums) {
  let p = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      let temp = nums[p];
      nums[p] = nums[i];
      nums[i] = temp;
      p++;
    }
  }
  return nums;
};
// console.log(moveZeroes([0, 1, 0, 3, 12]));
var findMaxConsecutiveOnes = function (nums) {
  let count = 0;
  let streak = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] == 1) {
      count++;
    }
    if (streak < count) {
      streak = count;
    }
    if (nums[i] !== 1) {
      count = 0;
    }
  }
  return streak;
};
// console.log(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1, 0, 1]));

var missingNumber = function (nums) {
  let result = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      result = result + nums[i];
    }
  }
  let n = 0;
  for (let i = 1; i <= nums.length; i++) {
    n = n + i;
  }
  return n - result;
};
// console.log(missingNumber([3, 0, 1]));

var singleNumber = function (nums) {
  // nums.sort((a, b) => a - b);
  // let i = 0;
  // while (i < nums.length) {
  //   if (nums[i] !== nums[i + 1]) {
  //     return nums[i];
  //   } else {
  //     i = i + 2;
  //   }
  // }
  // return nums;

  let xor = 0;
  for (let i = 0; i < nums.length; i++) {
    xor = xor ^ nums[i];
  }
  return xor;
};
// console.log(singleNumber([4, 1, 2, 1, 2]));

function sum(n) {
  if (n == 0) return 0;
  return n + sum(n - 1);
}
// console.log(sum(5));

function arraySum(arr, n) {
  if (n == 0) return arr[n];
  return arr[n] + arraySum(arr, n - 1);
}

// console.log(arraySum([5, 2, 6, 1, 3],[5, 2, 6, 1, 3].length - 1));

function factorial(n) {
  if (n == 1) return 1;
  return n * factorial(n - 1);
}
// console.log(factorial(5));

function powerOfTwo(n) {}
// console.log(powerOfTwo(14));

// function fib(n) {
//   if (n == 0) return 0;
//   if (n == 1) return 1;
//   return fib(n - 1) + fib(n - 2);
// }

var search = function (nums, target) {
  let i = 0;
  let j = nums.length - 1;
  while (i <= j) {
    let m = Math.floor((i + j) / 2);
    // console.log(m);

    if (target == nums[m]) {
      return m;
    } else if (target < nums[m]) {
      j = m - 1;
    } else {
      i = m + 1;
    }
  }
  return -1;
};
// console.log(search([-1, 0, 3, 4, 9, 10, 12], 9));

function bubble(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

// console.log(bubble([4, 5, 7, 1, 6, 2]));

function selection(arr) {
  for (let i = 0; i < arr.length; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[min] > arr[j]) {
        min = j;
      }
      let temp = arr[i];
      arr[i] = arr[min];
      arr[min] = temp;
    }
  }
  return arr;
}
// console.log(selection([4, 5, 7, 1, 6, 2]));

function insertion(arr) {
  for (let i = 1; i < arr.length; i++) {}

  return arr;
}
// console.log(insertion([4, 5, 7, 1, 6, 2]));

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
  let map = new Set();
  let curr = head;
  while (curr) {
    if (map.has(curr)) return true;
    map.add(curr);
    curr = curr.next;
  }
  return false;
};

function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}
var removeElements = function (head, val) {
  let sentinal = new ListNode(0, head);
  let curr = sentinal;
  while (curr && curr.next) {
    if (curr.next.val == val) {
      curr.next = curr.next.next;
    } else {
      curr = curr.next;
    }
  }
  return sentinal.next;
};

var removeNthFromEnd = function (head, n) {
  let sentinel = new ListNode();
  let length = 0;
  let curr = head;
  while (curr) {
    length++;
    curr = curr.next;
  }
  let l = length - n;
  console.log(l);
};

// console.log(Math.floor(12%3));

var findWordsContaining = function (words, x) {
  let arr = [];
  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words[i].length; j++) {
      if (words[i][j] == x) {
        arr.push(i);
        break;
      }
    }
  }
  return arr;
};
// console.log(findWordsContaining(["leet", "code"], "e"));
var numJewelsInStones = function (jewels, stones) {
  let map = new Set();
  let count = 0;
  for (let i = 0; i < jewels.length; i++) {
    map.add(jewels[i]);
  }
  for (let i = 0; i < stones.length; i++) {
    if (map.has(stones[i])) {
      count++;
    }
  }

  return count;
};

var maxFreqSum = function (s) {
  let map = {};
  for (let i = 0; i < s.length; i++) {
    if (map[s[i]]) {
      map[s[i]] = map[s[i]] + 1;
    } else {
      map[s[i]] = 1;
    }
  }

  let l1 = 0;
  let l2 = 0;

  for (let i in map) {
    if (["a", "e", "i", "o", "u"].includes(i)) {
      l1 = l1 < map[i] ? map[i] : l1;
    } else if (l2 < map[i]) {
      l2 = map[i];
    }
  }
  return l1 + l2;
};
// console.log(maxFreqSum("aeiaeia"));

var reverseStr = function (s, k) {
  s = s.split("");
  for (let i = 0; i < s.length; i = i + 2 * k) {
    let mid = Math.floor(k / 2);
    for (let j = 0; j < mid; j++) {
      let temp = s[i + j];
      s[i + j] = s[i + k - j - 1];
      s[i + k - j - 1] = temp;
    }
  }
  return s.join("");
};

var isPalindrome = function (s) {
  s = s.toLowerCase();
  let i = 0;
  let e = s.length - 1;
  while (i < e) {
    if (!s[i].match(/[a-z0-9]/)) {
      i++;
    } else if (!s[e].match(/[a-z0-9]/)) {
      e--;
    } else if (s[i] !== s[e]) {
      return false;
    } else {
      i++;
      e--;
    }
  }
  return true;
};
// console.log(isPalindrome("A man, a plan, a canal: Panama"));
// console.log(Math.floor("32476"/10));

var largestOddNumber = function (num) {
  if (num % 2 !== 0) return num;
  let n = num;
  for (let i = num.length - 1; i >= 0; i--) {
    if (num[i] % 2 == 0) {
      n = Math.floor(n / 10);
      console.log(i);
    } else {
      break;
    }
  }
  return `${n}`;
};
// console.log(largestOddNumber("3542272722120"));

var groupAnagrams = function (strs) {
  let map = {};
  for (let i = 0; i < strs.length; i++) {
    if (map[strs[i].split("").sort().join("")]) {
      map[strs[i].split("").sort().join("")] = [
        ...map[strs[i].split("").sort().join("")],
        strs[i],
      ];
    } else {
      map[strs[i].split("").sort().join("")] = [strs[i]];
    }
  }

  return Object.values(map);
};

// console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

var isValid = function (s) {
  let map = {
    "(": ")",
    "[": "]",
    "{": "}",
  };
  let stack = [];

  for (let i = 0; i < s.length; i++) {
    if (["(", "{", "["].includes(s[i])) {
      stack.push(s[i]);
    } else {
      let ele = stack.pop();
      if (map[ele] !== s[i]) {
        return false;
      }
    }
  }
  console.log(stack);
  return true;
};
// console.log(isValid("(({}))"));
var removeOuterParentheses = function (s) {
  let stack = [];
  let res = "";

  for (let i = 0; i < s.length; i++) {
    if (s[i] == "(") {
      stack.push(s[i]);
      if (stack.length > 1) res = res + s[i];
    } else {
      if (stack.length > 1) res = res + s[i];
      stack.pop();
    }
  }
  return res;
};
// console.log(removeOuterParentheses("(()())(())"));
var evalRPN = function (tokens) {
  let stack = [];
  for (let i = 0; i < tokens.length; i++) {
    if (!["+", "-", "/", "*"].includes(tokens[i])) {
      stack.push(Number(tokens[i]));
    } else {
      let a = stack.pop();
      let b = stack.pop();
      let res;
      switch (tokens[i]) {
        case "+":
          res = a + b;
          break;
        case "-":
          res = b - a;
          break;
        case "*":
          res = a * b;
          break;

        case "/":
          res = b / a;
          break;
      }
      stack.push(res);
    }
  }
  return stack.pop();
};
// var evalRPN = function (tokens) {
//   let stack = [];
//   for (let i = 0; i < tokens.length; i++) {
//     if (!["+", "-", "/", "*"].includes(tokens[i])) {
//       stack.push(Number(tokens[i]));
//     } else {
//       let a = stack.pop();
//       let b = stack.pop();
//       let res = eval(`${b}${tokens[i]}${a}`);
//       stack.push(Math.trunc(res));
//     }
//   }
//   return stack.pop();
// };
// console.log(evalRPN(["2", "1", "+", "3", "*"]));

var nextGreaterElement = function (nums1, nums2) {
  let res = [];

  for (let i = 0; i < nums1.length; i++) {
    let x = -1;
    let y = false;
    for (let j = 0; j < nums2.length; j++) {
      if (nums2[j] == nums1[i]) y = true;
      console.log(i, j, y);

      if (y && nums2[j] > nums1[i]) {
        x = nums2[j];
        break;
      }
    }
    res.push(x);
  }
  return res;
};
// var nextGreaterElement = function (nums1, nums2) {
//   let stack = [];

// };
// console.log(nextGreaterElement([2, 4], [1, 2, 3, 4]));

var isPerfectSquare = function (num) {
  for (let i = 0; i < num; i++) {
    let res = i * i;
    if (res == num) {
      return true;
    }
    if (res > num) return false;
  }
  return false;
};
// console.log(isPerfectSquare(8));

var nextGreaterElement = function (nums1, nums2) {
  let map = {};
  let s = [];
  s.push(nums2[nums2.length - 1]);
  map[nums2[nums2.length - 1]] = -1;

  for (let i = nums2.length - 2; i >= 0; i--) {
    if (nums2[i] < s[s.length - 1]) {
      map[nums2[i]] = s[s.length - 1];
      s.push(nums2[i]);
    } else {
      while (s.length) {
        if (s[s.length - 1] < nums2[i]) {
          s.pop();
        } else {
          map[nums2[i]] = s[s.length - 1];
          break;
        }
      }
      if (!s.length) map[nums2[i]] = -1;
      s.push(nums2[i]);
    }
  }
  for (let i = 0; i < nums1.length; i++) {
    if (map[nums1[i]]) {
      nums1[i] = map[nums1[i]];
    }
  }
  return nums1;
};
// console.log(nextGreaterElement([2, 4], [1, 2, 3, 4]));
// [4,1,2] [1,3,4,2,6]

var dailyTemperatures = function (t) {
  let n = t.length;
  let s = [];
  s.push(n - 1);
  let ans = Array(n).fill(0);
  for (let i = n - 2; i >= 0; i--) {
    while (s.length) {
      let top = s[s.length - 1];
      if (t[top] > t[i]) {
        ans[i] = top - i;
        break;
      } else {
        s.pop();
      }
    }
    s.push(i);
  }
  return ans;
};
// console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));
var nextGreaterElements2 = function (nums) {
  let arr = [...nums, ...nums];
  let n = arr.length;
  let stack = [];
  stack.push(arr[n - 1]);
  let ans = Array(n).fill(-1);
  ans[n - 1] = -1;

  for (let i = n - 2; i >= 0; i--) {
    while (stack.length) {
      let top = stack[stack.length - 1];
      if (top > arr[i]) {
        ans[i] = top;
        break;
      } else {
        stack.pop();
      }
    }
    stack.push(arr[i]);
  }

  return ans.slice(0, nums.length);
};
// console.log(nextGreaterElements2([1, 2, 3, 4, 3]));

var orangesRotting = function (grid) {
  let m = grid.length;
  let n = grid[0].length;

  let q = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] == 2) {
        q.push([i, j, 0]);
      }
    }
  }
  let maxMin = 0;
  while (q.length) {
    let [x, y, minutes] = q.shift();
    if (x < m - 1 && grid[x + 1][y] == 1) {
      grid[x + 1][y] = 2;
      q.push([x + 1, y, minutes + 1]);
    }
    if (x > 0 && grid[x - 1][y] == 1) {
      grid[x - 1][y] = 2;
      q.push([x - 1, y, minutes + 1]);
    }
    if (y < n - 1 && grid[x][y + 1] == 1) {
      grid[x][y + 1] = 2;
      q.push([x, y + 1, minutes + 1]);
    }
    if (y > 0 && grid[x][y - 1] == 1) {
      grid[x][y - 1] = 2;
      q.push([x, y - 1, minutes + 1]);
    }
    maxMin = Math.max(maxMin, minutes);
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] == 1) {
        return -1;
      }
    }
  }
  return maxMin;
};

// console.log(
//   orangesRotting([
//     [2, 1, 1],
//     [1, 1, 0],
//   ]),
// );
// var mySqrt = function (x) {
//     if(x==0) return 0
//     for (let i = 0; i <= x; i++) {
//         let y = i * i
//         if (y == x) {
//             return i
//         }
//         if (y > x) {
//             return i - 1
//         }
//     }
// };

var mySqrt = function (x) {
  if (x < 2) return x;
  let l = 2;
  let r = Math.floor(x / 2);
  while (l < r) {
    console.log(l, "==>", r);
    let m = Math.floor(l + r / 2);
    if (m * m == x) return m;
    else if (m * m > x) r = m - 1;
    else {
      l = m + 1;
    }
  }
  console.log("left", l);

  return r;
};
// console.log(mySqrt(4));

var search = function (nums, target) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    let m = Math.floor((l + r) / 2);
    if (nums[r] > nums[m]) {
      if (target > nums[m] && target <= nums[r]) {
        l = m + 1;
      } else {
        r = m - 1;
      }
    } else {
      if (target < nums[m] && target >= nums[l]) {
        r = m - 1;
      } else {
        l = m + 1;
      }
    }
  }
  return l;
};
// console.log(search([4, 5, 6, 7, 0, 1, 2], 0));

var findPeakElement = function (nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    let m = Math.floor((l + r) / 2);
    if (nums[m] > nums[m + 1]) {
      r = m;
    } else {
      l = m + 1;
    }
  }
  return l;
};
// console.log(findPeakElement([1,2,3,1]));
var findMin = function (nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    let m = Math.floor((l + r) / 2);
    if (nums[m] > nums[r]) {
      l = m + 1;
    } else {
      r = m;
    }
  }
  return nums[r];
};
// console.log(findMin([4, 5, 6, 7, 0, 1, 2]));

var searchRange = function (nums, target) {
  let ans = [];
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    let m = Math.floor((l + r) / 2);
    if (nums[m] < target) {
      l = m + 1;
    } else {
      r = m;
    }
  }
  ans.push(r);
  l = 0;
  r = nums.length - 1;
  while (l < r) {
    let m = Math.ceil((l + r) / 2);
    if (nums[m] > target) {
      r = m - 1;
    } else {
      l = m;
    }
  }
  ans.push(r);
  return ans;
};
// console.log(searchRange([5, 7, 7, 8, 8, 8, 10], 8));
var singleNonDuplicate = function (nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    let m = Math.floor((l + r) / 2);
    if (nums[m] == nums[m - 1]) {
      let count = m - 1 - l;
      if (count % 2 == 0) {
        l = m + 1;
      } else {
        r = m - 2;
      }
    } else if (nums[m] == nums[m + 1]) {
      let count = m - l;
      if (count % 2 == 0) {
        l = m + 2;
      } else {
        r = m - 1;
      }
    } else {
      return nums[m];
    }
  }
  return nums[l];
};
// console.log(singleNonDuplicate([1, 1, 2, 3, 3]));

var twoSum = function (nums, target) {
  let map = {};

  for (let i = 0; i < nums.length; i++) {
    map[nums[i]] = i;
  }
  console.log(map);

  for (let i = 0; i < nums.length; i++) {
    let m = target - nums[i];

    if (map[m] && map[m] !== i) {
      return [i, map[m]];
    }
  }
  return;
};

// console.log(twoSum([3, 3], 6));
var isSubsequence = function (s, t) {
  let x = 0;
  let y = 0;

  while (y < t.length) {
    if (s[x] == t[y]) {
      x++;
      y++;
    } else {
      y++;
    }
  }
  if (x == s.length) {
    return true;
  } else {
    return false;
  }
};
// console.log(isSubsequence("abcd", "ahbgdc"));

var strStr = function (haystack, needle) {
  let a = 0;
  let b = 0;
  while (a < haystack.length) {
    if (b == needle.length) {
      return a - b;
    } else if (haystack[a] == needle[b]) {
      a++;
      b++;
    } else {
      b = 0;
      a++;
    }
  }
  return -1;
};
// console.log(strStr("leetcode", "leeto"));
var maxArea = function (height) {
  let max = 0;
  let l = 0;
  let r = height.length - 1;
  while (l < r) {
    let area = (r - l) * Math.min(height[l], height[r]);
    if (area > max) {
      max = area;
    }
    if (height[l] < height[r]) {
      l++;
    } else {
      r--;
    }
  }
  return max;
};
// console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));

var trap = function (height) {
  let n = height.length;
  let maxL = [];
  maxL[0] = height[0];

  for (let i = 1; i < n; i++) {
    maxL[i] = Math.max(maxL[i - 1], height[i]);
  }
  let maxR = [];
  maxR[n - 1] = height[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    maxR[i] = Math.max(maxR[i + 1], height[i]);
  }

  let water = 0;
  for (let i = 0; i < n; i++) {
    let t = Math.min(maxL[i], maxR[i]) - height[i];
    water = water + Math.max(t, 0);
  }
  return water;
};
// console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));

var lengthOfLongestSubstring = function (s) {};
// console.log(lengthOfLongestSubstring("1R1T7"));

function binaryPathSum(root) {
  if (!root) return false;
  let ans = false;
  let traverse = (curr, currSum) => {
    let newSum = currSum + curr.val;
    if (!curr.left && !curr.right) {
      if (newSum === targetSum) {
        ans = ans || true;
      }
    }
    curr.left && traverse(curr.left, newSum);
    curr.right && traverse(curr.right, newSum);
  };
  traverse(root, 0);
  return ans;
}
var hasPathSum = function (root, targetSum) {
  if (!root) return false;
  let ans = false;
  function traversal(curr, sum) {
    let totalSum = curr.val + sum;
    if (!curr.left && !curr.right) {
      if (totalSum == targetSum) {
        ans = true;
      }
    }
    curr.left && traversal(curr.left, totalSum);
    curr.right && traversal(curr.right, totalSum);
  }
  traversal(root, 0);
  return ans;
};

var reverseVowels = function (s) {
  let arr = s.split("");
  let vowels = "aeiouAEIOU";
  let a = 0;
  let b = arr.length - 1;
  while (a < b) {
    while (a < b && !vowels.includes(arr[a])) {
      a++;
    }
    while (a < b && !vowels.includes(arr[b])) {
      b--;
    }
    let temp = arr[a];
    arr[a] = arr[b];
    arr[b] = temp;
    a++;
    b--;
  }
  return arr.join("");
};
// console.log(reverseVowels("IceCreAm"));

function findMissingNumber(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i + 1] - arr[i] > 1) {
      return arr[i] + 1;
    }
  }
}
// console.log(findMissingNumber([1, 2, 3, 5, 6, 7, 8]));
var lengthOfLongestSubstring = function (s) {
  let q = [];
  let max = 0;
  for (let i = 0; i < s.length; i++) {
    if (q.includes(s[i])) {
      let v = "";
      while (v !== s[i]) {
        v = q.shift();
      }
    }
    q.push(s[i]);
    max = Math.max(max, q.length);
  }
  return max;
};
// console.log(lengthOfLongestSubstring("abcabcbb"));

var findMedianSortedArrays = function (nums1, nums2) {
  let arr = new Array(nums1.length + nums2.length).fill(0);
  let x = 0;
  let a = 0;
  let b = 0;
  while (a < nums1.length && b < nums2.length) {
    if (nums1[a] <= nums2[b]) {
      arr[x] = nums1[a];
      a++;
    } else if (nums1[a] > nums2[b]) {
      arr[x] = nums2[b];
      b++;
    }

    x++;
  }
  while (a < nums1.length) {
    arr[x] = nums1[a];
    a++;
    x++;
  }
  while (b < nums2.length) {
    arr[x] = nums2[b];
    b++;
    x++;
  }
  console.log(arr);

  let ans = arr.length / 2;
  if (Number.isInteger(ans)) {
    return (arr[ans] + arr[ans - 1]) / 2;
  } else {
    return arr[Math.floor(ans)];
  }
};
// console.log(findMedianSortedArrays([1, 2, 3, 6, 7, 8], [2, 3, 4]));
function primeNumbers(a, b) {
  if (a > b || a < 0 || b < 0) return "Provide valid input";

  let ans = [];

  for (let i = a; i <= b; i++) {
    if (i < 2) continue;

    let isPrime = true;

    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      ans.push(i);
    }
  }

  return ans.join(",");
}

// console.log(primeNumbers(2, 15));

var lastStoneWeight = function (stones) {
  stones.sort((a, b) => b - a);
  while (stones.length > 1) {
    console.log(stones);

    let x = stones[0] - stones[1];
    console.log(x);

    stones.shift();
    stones.shift();
    if (x > 0) {
      stones.push(x);
      stones.sort((a, b) => b - a);
    }
  }

  return stones[0];
};
// console.log(lastStoneWeight([1, 3]));

var kthSmallest = function (matrix, k) {
  let arr = [];
  for (let i = 0; i < matrix.length; i++) {
    arr = [...arr, ...matrix[i]];
  }
  console.log(arr);
  return arr[k - 1];
};

// console.log(
//   kthSmallest(
//     [
//       [1, 5, 9],
//       [10, 11, 13],
//       [12, 13, 15],
//     ],
//     8,
//   ),
// );

var minAbsoluteDifference = function (nums) {
  let lastOne = -1;
  let lastTwo = -1;
  let minDiff = Infinity;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] == 1) {
      if (lastTwo !== -1) {
        minDiff = Math.min(minDiff, i - lastTwo);
      }
      lastOne = i;
    } else if (nums[i] == 2) {
      if (lastOne !== -1) {
        minDiff = Math.min(minDiff, i - lastOne);
      }
      lastTwo = i;
    }
  }
  return minDiff;
};
// console.log(minAbsoluteDifference([1, 0, 0, 2, 0, 1]));

var minDistinctFreqPair = function (nums) {
  let map = {};
  let x = Infinity;
  for (let i = 0; i < nums.length; i++) {
    map[nums[i]] = map[nums[i]] ? map[nums[i]] + 1 : 1;
    x = Math.min(nums[i], x);
  }
  let ans = [-1, -1];
  for (const key in map) {
    if (key > x && map[key] !== map[x]) {
      ans[0] = x;
      ans[1] = Number(key);
      break;
    }
  }
  return ans;
};
// console.log(minDistinctFreqPair([1, 1, 2, 2, 3, 4]));

var toggleLightBulbs = function (bulbs) {
  // let arr = [];
  // for (let i = 0; i < bulbs.length; i++) {
  //   if (arr.includes(bulbs[i])) {
  //     arr = arr.filter((a) => a !== bulbs[i]);
  //   } else {
  //     arr.push(bulbs[i]);
  //   }
  // }
  // return arr.sort((a, b) => a - b);
  let set = new Set();
  for (let i = 0; i < bulbs.length; i++) {
    if (set.has(bulbs[i])) {
      set.delete(bulbs[i]);
    } else {
      set.add(bulbs[i]);
    }
  }
  return set
    .keys()
    .toArray()
    .sort((a, b) => a - b);
};
// console.log(toggleLightBulbs([10, 30, 20, 10]));

// console.log(Math.round(15 / 10) * 10);
// console.log(15/10);

var accountBalanceAfterPurchase = function (purchaseAmount) {
  let remainder = purchaseAmount % 10;
  if (remainder >= 5) {
    purchaseAmount = purchaseAmount + 10 - remainder;
  } else {
    purchaseAmount = purchaseAmount - remainder;
  }
  return purchaseAmount;
};
// console.log(accountBalanceAfterPurchase(14));

var finalString = function (s) {
  let ans = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] == "i") {
      let a = 0;
      let b = ans.length - 1;
      while (a < b) {
        let temp = ans[a];
        ans[a] = ans[b];
        ans[b] = temp;
        a++;
        b--;
      }
    } else {
      ans.push(s[i]);
    }
  }
  return ans.join("");
};
// console.log(finalString("string"));

var smallestPalindrome = function (s) {
  let m = Math.floor(s.length / 2);

  let leftstr = s.slice(0, m).split("").sort().join("");
  let rightstr = leftstr.split("").reverse().join("");
  return leftstr + rightstr;
};
// console.log(smallestPalindrome("daccad"));

var maxLevel = function (x, fastRate, slowRate, t) {
  while (t > 0 && x < 100) {
    if (x < 70 && t - fastRate >= 0) {
      x++;
      t -= fastRate;
    } else if (x >= 70 && t - slowRate >= 0) {
      x++;
      t -= slowRate;
    } else {
      break;
    }
  }

  return x;
};
// console.log(maxLevel(70, 2, 5, 12));

var calculateScore = function (word, chars, limits) {
  let map = {};
  for (let i = 0; i < chars.length; i++) {
    map[chars[i]] = limits[i];
  }
  let score = 0;
  for (let i = 0; i < word.length; i++) {
    if (map[word[i]] > 0) {
      score++;
      map[word[i]]--;
    }
  }
  return score;
};
// console.log(calculateScore("aabbc", "abc", [2, 1, 3]));

var peakValleyDifference = function (nums) {
  let peakSum = 0;
  let valleySum = 0;
  for (let i = 1; i < nums.length - 1; i++) {
    if (nums[i - 1] < nums[i] && nums[i + 1] < nums[i]) {
      peakSum += nums[i];
    }
    if (nums[i - 1] > nums[i] && nums[i + 1] > nums[i]) {
      valleySum += nums[i];
    }
  }
  return peakSum - valleySum;
};
// console.log(peakValleyDifference([1, 5, 2, 4, 1, 3, 0]));

var subsets = function (nums) {
  let result = [];
  function backtrack(path, index) {
    result.push([...path]);
    for (let i = index; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(path, i + 1);
      path.pop();
    }
  }
  backtrack([], 0);
  return result;
};
// console.log(subsets([1, 2, 3]));

var combine = function (n, k) {
  let result = [];
  // let arr = [];
  // for (let i = 0; i < n; i++) {
  //   arr[i] = i + 1;
  // }

  // console.log(arr);

  function backtrack(path, index) {
    if (path.length == k) {
      result.push([...path]);
      return;
    }
    for (let i = index; i <= n; i++) {
      path.push(i);
      backtrack(path, i + 1);
      path.pop();
    }
  }
  backtrack([], 1);
  return result;
};
// console.log(combine(4, 2));

var permute = function (nums) {
  let result = [];
  function backtrack(path, index) {
    if (path.length == nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (!path.includes(nums[i])) {
        path.push(nums[i]);
        backtrack(path, i);
        path.pop();
      }
    }
  }
  backtrack([], 0);
  return result;
};
// console.log(permute([1, 2, 3]));

// console.log([[1],[1,2],[1,2,3]].includes([1]));

var subsetsWithDup = function (nums) {
  let result = [];
  function backtrack(path, index) {
    result.push([...path]);
    for (let i = index; i < nums.length; i++) {
      if (i > index && nums[i - 1] == nums[i]) continue;
      path.push(nums[i]);
      backtrack(path, i + 1);
      path.pop();
    }
  }
  backtrack([], 0);
  return result;
};
// console.log(subsetsWithDup([1, 2, 2]));

var combinationSum = function (candidates, target) {
  const result = [];
  function backtrack(remainingSum, path, index) {
    if (remainingSum == 0) {
      result.push([...path]);
    } else if (remainingSum < 0) {
      return;
    }
    for (let i = index; i < candidates.length; i++) {
      path.push(candidates[i]);
      backtrack(remainingSum - candidates[i], path, i);
      path.pop();
    }
  }
  backtrack(target, [], 0);
  return result;
};
// console.log(combinationSum([2, 3, 6, 7], 7));

var combinationSum2 = function (candidates, target) {
  let result = [];
  candidates.sort((a, b) => a - b);
  console.log(candidates);

  function backtrack(remainingSum, path, index) {
    if (remainingSum == 0) {
      result.push([...path]);
    }
    if (remainingSum < 0) {
      return;
    }

    for (let i = index; i < candidates.length; i++) {
      if (i > index && candidates[i - 1] === candidates[i]) continue;
      path.push(candidates[i]);
      backtrack(remainingSum - candidates[i], path, i + 1);
      path.pop();
    }
  }
  backtrack(target, [], 0);
  return result;
};
// console.log(combinationSum2([10, 1, 2, 7, 6, 1, 5], 8));

var combinationSum3 = function (k, n) {
  let result = [];
  function backtrack(remainingSum, path, index) {
    if (remainingSum == 0 && path.length == k) {
      result.push([...path]);
    }
    if (remainingSum < 0) {
      return;
    }
    for (let i = index; i < 10; i++) {
      path.push(i);
      backtrack(remainingSum - i, path, i + 1);
      path.pop();
    }
  }
  backtrack(n, [], 1);
  return result;
};

// console.log(combinationSum3(3, 7));

var permuteUnique = function (nums) {
  let result = [];
  function backtrack(path, choices) {
    if (path.length == nums.length) {
      result.push([...path]);
    }
    for (let i = 0; i < choices.length; i++) {
      if (choices[i] == choices[i - 1]) continue;
      path.push(choices[i]);
      backtrack(path, [...choices.slice(0, i), ...choices.slice(i + 1)]);
      path.pop();
    }
  }
  backtrack([], nums);
  return result;
};
// console.log(permuteUnique([1, 1, 2]));

var letterCombinations = function (digits) {
  let map = {
    2: "abc",
    3: "def",
    4: "ghi",
    5: "jkl",
    6: "mno",
    7: "pqrs",
    8: "tuv",
    9: "wxyz",
  };

  let result = [];
  function backtrack(path, index) {
    if (index == digits.length) {
      let x = [...path];
      result.push(x.join(""));
      return;
    }
    let choices = map[digits[index]];
    for (let i = 0; i < choices.length; i++) {
      path.push(choices[i]);
      backtrack(path, index + 1);
      path.pop();
    }
  }
  backtrack([], 0);
  return result;
};
// console.log(letterCombinations("23"));

var partition = function (s) {
  let result = [];
  function isPalindrome(str) {
    let a = 0;
    let b = str.length - 1;
    while (a < b) {
      if (str[a] == str[b]) {
        a++;
        b--;
      } else {
        return false;
      }
    }
    return true;
  }
  function backtrack(path, remainingString) {
    if (!remainingString) {
      result.push([...path]);
      return;
    }
    for (let i = 1; i <= remainingString.length; i++) {
      let choices = remainingString.slice(0, i);
      if (!isPalindrome(choices)) continue;
      path.push(choices);
      backtrack(path, remainingString.slice(i));
      path.pop();
    }
  }
  backtrack([], s);
  return result;
};
console.log(partition("aab"));
