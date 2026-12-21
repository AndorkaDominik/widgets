// Napi LeetCode: a problem from the chosen topics each day, read with its solutions from doocs/leetcode (a free, open collection on GitHub, CC BY-SA 4.0).
// The problem on top (number, title, task, an example as a test case), the solution in a dark editor panel that opens on a tap, in the chosen language.
// Topics in 3 groups: data structures, algorithms, and frontend (JavaScript) and backend (SQL, threads). Earlier problems are kept in a history.
// [LeetCode number, title as doocs names its folder, difficulty, topics as base-36 indexes into CATS], each checked to have a page there.
const LIST = [[1,"Two Sum",0,"01"],[2,"Add Two Numbers",1,"4f"],[3,"Longest Substring Without Repeating Characters",1,"02b"],[4,"Median of Two Sorted Arrays",2,"17"],[5,"Longest Palindromic Substring",1,"26a"],[7,"Reverse Integer",1,"f"],[9,"Palindrome Number",0,"f"],[11,"Container With Most Water",1,"1ac"],[12,"Integer to Roman",1,"02f"],[13,"Roman to Integer",0,"02f"],[15,"3Sum",1,"1a"],[17,"Letter Combinations of a Phone Number",1,"02d"],[19,"Remove Nth Node From End of List",1,"4a"],[20,"Valid Parentheses",0,"23"],[21,"Merge Two Sorted Lists",0,"4"],[22,"Generate Parentheses",1,"26d"],[23,"Merge k Sorted Lists",2,"48"],[25,"Reverse Nodes in k-Group",2,"4"],[26,"Remove Duplicates from Sorted Array",0,"1a"],[33,"Search in Rotated Sorted Array",1,"17"],[34,"Find First and Last Position of Element in Sorted Array",1,"17"],[35,"Search Insert Position",0,"17"],[36,"Valid Sudoku",1,"01"],[39,"Combination Sum",1,"1d"],[40,"Combination Sum II",1,"1d"],[42,"Trapping Rain Water",2,"136a"],[45,"Jump Game II",1,"16c"],[46,"Permutations",1,"1d"],[48,"Rotate Image",1,"1f"],[49,"Group Anagrams",1,"012"],[50,"Pow(x, n)",1,"f"],[51,"N-Queens",2,"1d"],[53,"Maximum Subarray",1,"16"],[54,"Spiral Matrix",1,"1"],[55,"Jump Game",1,"16c"],[56,"Merge Intervals",1,"1"],[62,"Unique Paths",1,"6f"],[64,"Minimum Path Sum",1,"16"],[66,"Plus One",0,"1f"],[69,"Sqrt(x)",0,"7f"],[70,"Climbing Stairs",0,"6f"],[72,"Edit Distance",1,"26"],[74,"Search a 2D Matrix",1,"17"],[75,"Sort Colors",1,"1a"],[76,"Minimum Window Substring",2,"02b"],[77,"Combinations",1,"d"],[78,"Subsets",1,"1de"],[79,"Word Search",1,"12d"],[84,"Largest Rectangle in Histogram",2,"13"],[88,"Merge Sorted Array",0,"1a"],[90,"Subsets II",1,"1de"],[91,"Decode Ways",1,"26"],[94,"Binary Tree Inorder Traversal",0,"35"],[98,"Validate Binary Search Tree",1,"5"],[100,"Same Tree",0,"5"],[101,"Symmetric Tree",0,"5"],[102,"Binary Tree Level Order Traversal",1,"5"],[104,"Maximum Depth of Binary Tree",0,"5"],[105,"Construct Binary Tree from Preorder and Inorder Traversal",1,"015"],[108,"Convert Sorted Array to Binary Search Tree",0,"15"],[110,"Balanced Binary Tree",0,"5"],[112,"Path Sum",0,"5"],[118,"Pascal's Triangle",0,"16"],[121,"Best Time to Buy and Sell Stock",0,"16"],[122,"Best Time to Buy and Sell Stock II",1,"16c"],[124,"Binary Tree Maximum Path Sum",2,"56"],[125,"Valid Palindrome",0,"2a"],[128,"Longest Consecutive Sequence",1,"019"],[130,"Surrounded Regions",1,"19"],[131,"Palindrome Partitioning",1,"26d"],[133,"Clone Graph",1,"09"],[134,"Gas Station",1,"1c"],[136,"Single Number",0,"1e"],[138,"Copy List with Random Pointer",1,"04"],[139,"Word Break",1,"0126"],[141,"Linked List Cycle",0,"04a"],[142,"Linked List Cycle II",1,"04a"],[143,"Reorder List",1,"34a"],[144,"Binary Tree Preorder Traversal",0,"35"],[146,"LRU Cache",1,"04"],[150,"Evaluate Reverse Polish Notation",1,"13f"],[152,"Maximum Product Subarray",1,"16"],[153,"Find Minimum in Rotated Sorted Array",1,"17"],[155,"Min Stack",1,"3"],[160,"Intersection of Two Linked Lists",0,"04a"],[162,"Find Peak Element",1,"17"],[167,"Two Sum II - Input Array Is Sorted",1,"17a"],[169,"Majority Element",0,"01"],[172,"Factorial Trailing Zeroes",1,"f"],[175,"Combine Two Tables",0,"j"],[176,"Second Highest Salary",1,"k"],[177,"Nth Highest Salary",1,"k"],[178,"Rank Scores",1,"k"],[180,"Consecutive Numbers",1,"k"],[181,"Employees Earning More Than Their Managers",0,"j"],[182,"Duplicate Emails",0,"j"],[183,"Customers Who Never Order",0,"j"],[184,"Department Highest Salary",1,"k"],[185,"Department Top Three Salaries",2,"k"],[189,"Rotate Array",1,"1af"],[190,"Reverse Bits",0,"e"],[191,"Number of 1 Bits",0,"e"],[196,"Delete Duplicate Emails",0,"j"],[197,"Rising Temperature",0,"j"],[198,"House Robber",1,"16"],[199,"Binary Tree Right Side View",1,"5"],[200,"Number of Islands",1,"19"],[202,"Happy Number",0,"0af"],[203,"Remove Linked List Elements",0,"4"],[204,"Count Primes",1,"1f"],[205,"Isomorphic Strings",0,"02"],[206,"Reverse Linked List",0,"4"],[207,"Course Schedule",1,"9"],[209,"Minimum Size Subarray Sum",1,"17b"],[210,"Course Schedule II",1,"9"],[213,"House Robber II",1,"16"],[215,"Kth Largest Element in an Array",1,"18"],[216,"Combination Sum III",1,"1d"],[217,"Contains Duplicate",0,"01"],[219,"Contains Duplicate II",0,"01b"],[226,"Invert Binary Tree",0,"5"],[230,"Kth Smallest Element in a BST",1,"5"],[231,"Power of Two",0,"ef"],[232,"Implement Queue using Stacks",0,"3"],[234,"Palindrome Linked List",0,"34a"],[235,"Lowest Common Ancestor of a Binary Search Tree",1,"5"],[236,"Lowest Common Ancestor of a Binary Tree",1,"5"],[238,"Product of Array Except Self",1,"1"],[239,"Sliding Window Maximum",2,"18b"],[240,"Search a 2D Matrix II",1,"17"],[242,"Valid Anagram",0,"02"],[262,"Trips and Users",2,"k"],[268,"Missing Number",0,"017ef"],[278,"First Bad Version",0,"7"],[283,"Move Zeroes",0,"1a"],[287,"Find the Duplicate Number",1,"17ae"],[290,"Word Pattern",0,"02"],[295,"Find Median from Data Stream",2,"8a"],[300,"Longest Increasing Subsequence",1,"167"],[303,"Range Sum Query - Immutable",0,"1"],[322,"Coin Change",1,"16"],[328,"Odd Even Linked List",1,"4"],[338,"Counting Bits",0,"6e"],[344,"Reverse String",0,"2a"],[347,"Top K Frequent Elements",1,"018"],[349,"Intersection of Two Arrays",0,"017a"],[355,"Design Twitter",1,"048"],[367,"Valid Perfect Square",0,"7f"],[371,"Sum of Two Integers",1,"ef"],[374,"Guess Number Higher or Lower",0,"7"],[383,"Ransom Note",0,"02"],[387,"First Unique Character in a String",0,"02"],[392,"Is Subsequence",0,"26a"],[394,"Decode String",1,"23"],[409,"Longest Palindrome",0,"02c"],[416,"Partition Equal Subset Sum",1,"16"],[417,"Pacific Atlantic Water Flow",1,"19"],[424,"Longest Repeating Character Replacement",1,"02b"],[438,"Find All Anagrams in a String",1,"02b"],[448,"Find All Numbers Disappeared in an Array",0,"01"],[455,"Assign Cookies",0,"1ac"],[461,"Hamming Distance",0,"e"],[496,"Next Greater Element I",0,"013"],[509,"Fibonacci Number",0,"6f"],[511,"Game Play Analysis I",0,"j"],[518,"Coin Change II",1,"16"],[543,"Diameter of Binary Tree",0,"5"],[547,"Number of Provinces",1,"9"],[550,"Game Play Analysis IV",1,"k"],[560,"Subarray Sum Equals K",1,"01"],[567,"Permutation in String",1,"02ab"],[570,"Managers with at Least 5 Direct Reports",1,"k"],[572,"Subtree of Another Tree",0,"5"],[577,"Employee Bonus",0,"j"],[584,"Find Customer Referee",0,"j"],[585,"Investments in 2016",1,"k"],[586,"Customer Placing the Largest Number of Orders",0,"j"],[595,"Big Countries",0,"j"],[596,"Classes With at Least 5 Students",0,"j"],[601,"Human Traffic of Stadium",2,"k"],[602,"Friend Requests II Who Has the Most Friends",1,"k"],[605,"Can Place Flowers",0,"1c"],[607,"Sales Person",0,"j"],[608,"Tree Node",1,"k"],[610,"Triangle Judgement",0,"j"],[617,"Merge Two Binary Trees",0,"5"],[619,"Biggest Single Number",0,"j"],[620,"Not Boring Movies",0,"j"],[621,"Task Scheduler",1,"018c"],[622,"Design Circular Queue",1,"14"],[626,"Exchange Seats",1,"k"],[627,"Swap Sex of Employees",0,"j"],[637,"Average of Levels in Binary Tree",0,"5"],[643,"Maximum Average Subarray I",0,"1b"],[678,"Valid Parenthesis String",1,"236c"],[682,"Baseball Game",0,"13"],[684,"Redundant Connection",1,"9"],[695,"Max Area of Island",1,"19"],[700,"Search in a Binary Search Tree",0,"5"],[703,"Kth Largest Element in a Stream",0,"58"],[704,"Binary Search",0,"17"],[739,"Daily Temperatures",1,"13"],[743,"Network Delay Time",1,"89"],[746,"Min Cost Climbing Stairs",0,"16"],[763,"Partition Labels",1,"02ac"],[844,"Backspace String Compare",0,"23a"],[846,"Hand of Straights",1,"01c"],[853,"Car Fleet",1,"13"],[875,"Koko Eating Bananas",1,"17"],[876,"Middle of the Linked List",0,"4a"],[973,"K Closest Points to Origin",1,"18f"],[977,"Squares of a Sorted Array",0,"1a"],[981,"Time Based Key-Value Store",1,"027"],[994,"Rotting Oranges",1,"19"],[997,"Find the Town Judge",0,"019"],[1004,"Max Consecutive Ones III",1,"17b"],[1045,"Customers Who Bought All Products",1,"k"],[1046,"Last Stone Weight",0,"18"],[1050,"Actors and Directors Who Cooperated At Least Three Times",0,"j"],[1068,"Product Sales Analysis I",0,"j"],[1070,"Product Sales Analysis III",1,"k"],[1075,"Project Employees I",0,"j"],[1084,"Sales Analysis III",0,"j"],[1114,"Print in Order",0,"l"],[1115,"Print FooBar Alternately",1,"l"],[1116,"Print Zero Even Odd",1,"l"],[1117,"Building H2O",1,"l"],[1141,"User Activity for the Past 30 Days I",0,"j"],[1143,"Longest Common Subsequence",1,"26"],[1148,"Article Views I",0,"j"],[1158,"Market Analysis I",1,"k"],[1164,"Product Price at a Given Date",1,"k"],[1174,"Immediate Food Delivery II",1,"k"],[1179,"Reformat Department Table",0,"j"],[1193,"Monthly Transactions I",1,"k"],[1195,"Fizz Buzz Multithreaded",1,"l"],[1204,"Last Person to Fit in the Bus",1,"k"],[1207,"Unique Number of Occurrences",0,"01"],[1211,"Queries Quality and Percentage",0,"j"],[1251,"Average Selling Price",0,"j"],[1280,"Students and Examinations",0,"j"],[1321,"Restaurant Growth",1,"k"],[1327,"List the Products Ordered in a Period",0,"j"],[1341,"Movie Rating",1,"k"],[1378,"Replace Employee ID With The Unique Identifier",0,"j"],[1393,"Capital GainLoss",1,"k"],[1407,"Top Travellers",0,"j"],[1480,"Running Sum of 1d Array",0,"1"],[1484,"Group Sold Products By The Date",0,"j"],[1517,"Find Users With Valid E-Mails",0,"j"],[1527,"Patients With a Condition",0,"j"],[1581,"Customer Who Visited but Did Not Make Any Transactions",0,"j"],[1587,"Bank Account Summary II",0,"j"],[1633,"Percentage of Users Attended a Contest",0,"j"],[1661,"Average Time of Process per Machine",0,"j"],[1667,"Fix Names in a Table",0,"j"],[1683,"Invalid Tweets",0,"j"],[1693,"Daily Leads and Partners",0,"j"],[1729,"Find Followers Count",0,"j"],[1731,"The Number of Employees Which Report to Each Employee",0,"j"],[1741,"Find Total Time Spent by Each Employee",0,"j"],[1757,"Recyclable and Low Fat Products",0,"j"],[1768,"Merge Strings Alternately",0,"2a"],[1789,"Primary Department for Each Employee",0,"j"],[1795,"Rearrange Products Table",0,"j"],[1873,"Calculate Special Bonus",0,"j"],[1890,"The Latest Login in 2020",0,"j"],[1907,"Count Salary Categories",1,"k"],[1934,"Confirmation Rate",1,"k"],[1965,"Employees With Missing Information",0,"j"],[1971,"Find if Path Exists in Graph",0,"9"],[1978,"Employees Whose Manager Left the Company",0,"j"],[2356,"Number of Unique Subjects Taught by Each Teacher",0,"j"],[2390,"Removing Stars From a String",1,"23"],[2618,"Check if Object Instance of Class",1,"i"],[2619,"Array Prototype Last",0,"i"],[2620,"Counter",0,"g"],[2621,"Sleep",0,"h"],[2622,"Cache With Time Limit",1,"h"],[2623,"Memoize",1,"g"],[2624,"Snail Traversal",1,"i"],[2625,"Flatten Deeply Nested Array",1,"i"],[2626,"Array Reduce Transformation",0,"i"],[2627,"Debounce",1,"h"],[2629,"Function Composition",0,"g"],[2630,"Memoize II",2,"g"],[2631,"Group By",1,"i"],[2634,"Filter Elements from Array",0,"i"],[2635,"Apply Transform Over Each Element in Array",0,"i"],[2637,"Promise Time Limit",1,"h"],[2648,"Generate Fibonacci Sequence",0,"i"],[2649,"Nested Array Generator",1,"i"],[2650,"Design Cancellable Function",2,"h"],[2665,"Counter II",0,"g"],[2666,"Allow One Function Call",0,"g"],[2667,"Create Hello World Function",0,"g"],[2677,"Chunk Array",0,"i"],[2693,"Call Function with Custom Context",1,"g"],[2694,"Event Emitter",1,"i"],[2695,"Array Wrapper",0,"g"],[2703,"Return Length of Arguments Passed",0,"g"],[2704,"To Be Or Not To Be",0,"g"],[2705,"Compact Object",1,"i"],[2715,"Timeout Cancellation",0,"h"],[2721,"Execute Asynchronous Functions in Parallel",1,"h"],[2722,"Join Two Arrays by ID",1,"i"],[2723,"Add Two Promises",0,"h"],[2724,"Sort By",0,"i"],[2725,"Interval Cancellation",0,"h"],[2726,"Calculator with Method Chaining",0,"g"],[2727,"Is Object Empty",0,"i"],[3220,"Odd and Even Transactions",1,"k"],[3374,"First Letter Capitalization II",2,"k"],[3421,"Find Students Who Improved",1,"k"],[3436,"Find Valid Emails",0,"j"],[3451,"Find Invalid IP Addresses",2,"k"],[3465,"Find Products with Valid Serial Numbers",0,"j"],[3475,"DNA Pattern Recognition",1,"k"],[3482,"Analyze Organization Hierarchy",2,"k"],[3497,"Analyze Subscription Conversion",1,"k"],[3521,"Find Product Recommendation Pairs",1,"k"],[3554,"Find Category Recommendation Pairs",2,"k"],[3564,"Seasonal Sales Analysis",1,"k"],[3570,"Find Books with No Available Copies",0,"j"],[3580,"Find Consistently Improving Employees",1,"k"],[3586,"Find COVID Recovery Patients",1,"k"],[3601,"Find Drivers with Improved Fuel Efficiency",1,"k"],[3611,"Find Overbooked Employees",1,"k"],[3617,"Find Students with Study Spiral Pattern",2,"k"],[3626,"Find Stores with Inventory Imbalance",1,"k"],[3642,"Find Books with Polarized Opinions",1,"k"],[3657,"Find Loyal Customers",1,"k"],[3673,"Find Zombie Sessions",2,"k"],[3705,"Find Golden Hour Customers",1,"k"],[3716,"Find Churn Risk Customers",1,"k"],[3764,"Most Common Course Pairs",2,"k"],[3793,"Find Users with High Token Usage",0,"j"],[3808,"Find Emotionally Consistent Users",1,"k"],[3832,"Find Users with Persistent Behavior Patterns",2,"k"]];
// The topics, by their place in base 36 (0...9, a...l), and the 3 groups that the settings show.
const CATS = [["hash", "Hash"], ["array", "Tömb"], ["string", "String"], ["stack", "Verem"], ["list", "Lista"], ["tree", "Fa"], ["dp", "DP"], ["search", "Keresés"], ["heap", "Kupac"], ["graph", "Gráf"],
  ["twoptr", "2 mutató"], ["window", "Ablak"], ["greedy", "Mohó"], ["backtrack", "Backtrack"], ["bit", "Bitek"], ["math", "Matek"],
  ["closure", "Closure"], ["async", "Aszinkron"], ["object", "Objektum"], ["sql", "SQL alap"], ["sqlpro", "SQL profi"], ["thread", "Szálak"]];
const GROUPS = [["Adatszerkezet", "012345"], ["Algoritmus", "6798ab"], ["Technikák", "cdef"], ["Frontend", "ghi"], ["Backend", "jkl"]].map(([name, s]) => [name, [...s].map(ch => CATS[parseInt(ch, 36)][0])]);
const CAT_NAME = Object.fromEntries(CATS), catOf = ch => CATS[parseInt(ch, 36)][0], WEB = [...GROUPS[3][1], ...GROUPS[4][1]];
// The most telling topic first, for the line over the title.
const PRI = [..."lkjhgibd79856cae43f201"].map(catOf);
const OLD_CATS = CATS.slice(0, 8).map(c => c[0]), NEW_CATS = CATS.slice(8).map(c => c[0]);
const LANGS = { java: { name: "Java", tag: "JAVA" }, ts: { name: "TypeScript", tag: "TS" }, py: { name: "Python", tag: "PY" }, cs: { name: "C#", tag: "C#" }, sql: { name: "SQL", tag: "SQL" }, js: { name: "JavaScript", tag: "JS" } };
const ORDER = ["java", "ts", "py", "cs"], FALLBACK = ["sql", "ts", "js", "java", "py", "cs"];
const DIFF = [["Könnyű", "#5FD38A"], ["Közepes", "#FFA94D"], ["Nehéz", "#FF6B6B"]];
const pad = n => String(n).padStart(4, "0");
const pageUrl = ([n, title]) => { const b = Math.floor(n / 100) * 100;
  return "https://raw.githubusercontent.com/doocs/leetcode/main/solution/" + pad(b) + "-" + pad(b + 99) + "/" + encodeURIComponent(pad(n) + "." + title) + "/README_EN.md"; };
const doocsUrl = n => "https://leetcode.doocs.org/en/lc/" + n + "/";
const leetUrl = slug => "https://leetcode.com/problems/" + slug + "/";
const urlOf = c => c.slug ? leetUrl(c.slug) : doocsUrl(c.n);

// Reading 1 page: the title, difficulty, tags, task, first example, and the first solution with its code.
const unHtml = s => String(s || "").replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<sub>(.*?)<\/sub>/g, "$1").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")
  .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const unTex = s => String(s || "").replace(/\\textit\{(.*?)\}/g, "$1").replace(/\\text\{(.*?)\}/g, "$1").replace(/\\to/g, "→").replace(/\\leq?/g, "≤").replace(/\\geq?/g, "≥").replace(/\\times/g, "×")
  .replace(/\\log/g, "log").replace(/\\cdot/g, "·").replace(/\\[a-zA-Z]+/g, "").replace(/[{}$]/g, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
// A text cut at a word to at most max letters, with "…" when something is left out.
const clip = (s, max) => { s = String(s || ""); if (s.length <= max) return s; const x = s.slice(0, max - 1); return x.slice(0, Math.max(x.lastIndexOf(" "), 1)).replace(/[,;:.]$/, "") + "…"; };
// Code-like values have no spaces to cut at: they are cut at a letter.
const cut = (s, max) => { s = String(s || ""); return s.length <= max ? s : s.slice(0, max - 1) + "…"; };
// A value in lines of at most n letters, broken after a comma where it can, in at most k lines.
const wrap = (s, n, k) => { const out = []; let rest = String(s || "");
  while (rest && out.length < k) { if (rest.length <= n) { out.push(rest); rest = ""; break; }
    let at = rest.lastIndexOf(",", n - 1) + 1; if (at < n / 2) at = n; out.push(rest.slice(0, at)); rest = rest.slice(at); }
  if (rest) out[out.length - 1] = out[out.length - 1].slice(0, n - 1) + "…"; return out; };
const readPage = text => {
  const front = text.split("---")[1] || "", diff = ["Easy", "Medium", "Hard"].indexOf((front.match(/difficulty: (\w+)/) || [])[1]);
  const tags = [...front.matchAll(/^\s+- (.+)$/gm)].map(m => m[1].trim()), db = tags.includes("Database");
  const head = text.match(/^# \[(\d+)\. (.+?)\]\(https:\/\/leetcode\.com\/problems\/([\w-]+)/m);
  const descHtml = (text.split("<!-- description:start -->")[1] || "").split("<!-- description:end -->")[0];
  // SQL tasks open with their tables: the task starts at "Write a solution".
  let desc = unHtml((db ? descHtml.replace(/<pre>[\s\S]*?<\/pre>/g, " ") : descHtml).split(/<p>(?:&nbsp;|\s)*<\/p>|<strong class="example">|<strong>Example/)[0]);
  const at = desc.search(/Write an? (solution|SQL query|query)/); if (db && at > 0) desc = desc.slice(at);
  const ex = db ? null : descHtml.match(/Input:<\/strong>\s*(?:<code>)?([\s\S]*?)(?:<\/code>|\n)[\s\S]*?Output:<\/strong>\s*(?:<code>)?([\s\S]*?)(?:<\/code>|\n|<\/pre>)/);
  const sol = (text.split("<!-- solution:start -->")[1] || "").split("<!-- solution:end -->")[0];
  const name = ((sol.match(/^### Solution 1:?\s*(.*)$/m) || [])[1] || "").trim();
  const prose = sol.replace(/<!-- thinking:start -->[\s\S]*?<!-- thinking:end -->/, "").split("<!-- tabs:start -->")[0].replace(/^###.*$/m, "");
  const paras = prose.split(/\n\s*\n/).map(x => x.trim()).filter(x => x && !x.startsWith("<!--") && !x.startsWith(">"));
  const cx = prose.match(/time complexity is \$?(O\([^$]*?\))\$?[\s\S]*?space complexity is \$?(O\([^$]*?\))\$?/);
  const code = {}; for (const [k, fence] of [["java", "java"], ["ts", "ts"], ["py", "python"], ["cs", "cs"], ["sql", "sql"], ["js", "js"]]) { const m = sol.match(new RegExp("```" + fence + "\\n([\\s\\S]*?)```")); if (m) code[k] = m[1].slice(0, 2500); }
  return { n: head ? +head[1] : 0, title: head ? head[2] : "", slug: head ? head[3] : "", diff: Math.max(0, diff), tags, desc: clip(desc, 1500),
    exIn: ex ? cut(unHtml(ex[1]), 160) : "", exOut: ex ? cut(unHtml(ex[2]), 120) : "", sol: unTex(name),
    idea: paras.length ? ((unTex(paras[0]).match(/^.*?[.?!](?=\s|$)/) || [unTex(paras[0])])[0]) : "", cost: cx ? unTex(cx[1]) + " idő, " + unTex(cx[2]) + " tár" : "", code };
};
// The code for a narrow panel: no comment of the frame, no class round it, 2 spaces a level, a long line broken at a space and marked ↵.
const shapeCode = (src, width) => {
  let lines = String(src || "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\r/g, "").split("\n").filter(l => !/^\s*(\/\/|#|--)/.test(l));
  if (lines.filter(l => l.trim()).length > 2 && /^(public )?class Solution\b/.test(lines.find(l => l.trim()) || "")) { lines = lines.slice(lines.findIndex(l => l.trim()) + 1); while (lines.length && !lines[lines.length - 1].trim()) lines.pop(); if (/^\s*}\s*$/.test(lines[lines.length - 1])) lines.pop(); }
  lines = lines.filter(l => l.trim()); if (!lines.length) return []; const base = Math.min(...lines.map(l => l.match(/^ */)[0].length)), out = [];
  for (const raw of lines) { const sp = raw.match(/^ */)[0].length - base, ind = " ".repeat(Math.floor(sp / 4) * 2 + (sp % 4 ? 1 : 0)); let rest = raw.trim(), pre = ind;
    while (pre.length + rest.length > width) { const room = width - pre.length - 2; let cut = Math.max(rest.lastIndexOf(" ", room), rest.lastIndexOf(",", room - 1) + 1);
      if (cut < room / 3) cut = room; out.push(pre + rest.slice(0, cut).trimEnd() + " ↵"); rest = rest.slice(cut).trimStart(); pre = ind + "    "; }
    out.push(pre + rest); }
  return out;
};
// The topics turned on: from before this change the 8 first ones as they were, and the new ones on.
const enabledCats = s => { const on = s.topics ?? [...(s.cats ?? OLD_CATS), ...NEW_CATS]; return CATS.map(c => c[0]).filter(c => on.includes(c)); };
const poolOf = cats => LIST.filter(x => !cats.length || [...x[3]].some(ch => cats.includes(catOf(ch))));

const DAY = 86400000;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (ms, zone) => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(ms))) p[type] = +value; return Date.UTC(p.year, p.month - 1, p.day) / DAY; };
const dayName = (d, ctx) => formatOf(ctx.locale, { timeZone: "UTC", month: "short", day: "numeric" }).format(new Date(d * DAY));
const startOf = (ms, plus = 0) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + plus).getTime(); };
const INK = "#FFFFFF", SOFT = "#FFFFFFD0", SUN = "#FFD15C", DARK = "#0B0B0C", WELL = "#2C2C2F", PANEL = "#1C1C1F", KEY = "#8CCBFF", BLACK = { light: "#0B0B0C", dark: "#000000" };
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading", textAlign: "leading" };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
// Code: 1 row of Texts a line, the keywords in blue. "null" is 2 Texts side by side: it looks the same, and no check reads it as a missing value.
const KW = /\b(for|foreach|while|if|else|elif|return|new|var|let|const|int|long|char|bool|boolean|void|def|class|in|of|not|and|or|is|true|false|None|True|False|out|string|String|public|private|function|async|await|this|type|synchronized|SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|ON|GROUP|ORDER|BY|HAVING|AS|AND|OR|NOT|IN|IS|DISTINCT|LIMIT|OFFSET|CASE|WHEN|THEN|ELSE|END|UNION|ALL|WITH|DELETE|UPDATE|SET|DESC|ASC|OVER|PARTITION)\b/;
// Code is set at 11 pt (a line 13.4 tall, a letter 6.7 wide), so that more of it fits.
const CODE = 11, CODE_H = 13.4, CODE_W = 6.7;
const codeText = (x, kw) => Text(x, { font: CODE, design: "monospaced", color: kw ? KEY : INK, weight: kw ? "semibold" : "regular", lineLimit: 1, fixedSize: true });
// The = signs are Texts of their own too, in a softer white.
const codeLine = line => HStack({ spacing: 0, height: CODE_H, ...LEFT }, line.split(/(\bnull\b|\bNULL\b)/).flatMap(part => /^(null|NULL)$/.test(part) ? [codeText(part.slice(0, 2), true), codeText(part.slice(2), true)]
  : part.split(KW).flatMap(x => KW.test(x) && /^\w+$/.test(x) ? [x] : x.split(/(=+)/)).filter(x => x !== "").map(x => /^=+$/.test(x) ? Text(x, { font: CODE, design: "monospaced", color: SOFT, lineLimit: 1, fixedSize: true }) : codeText(x, KW.test(x) && /^\w+$/.test(x)))));
// A size and line count that holds the text in cw by h, with no word broken in its middle.
const fitIn = (str, cw, h, sizes, k = 0.6) => { const n = str.length, tok = Math.max(...str.split(/\s+/).map(x => x.length));
  for (const z of sizes) { const lines = Math.max(1, Math.ceil(n * z * k / (cw * 0.95))); if (tok * z * k <= cw * 0.95 && lines * (z * 1.2 + 3) - 3 <= h) return [z, lines]; }
  const z = sizes[sizes.length - 1]; return [z, Math.max(1, Math.floor((h + 3) / (z * 1.2 + 3)))]; };
const chars = (cw, font) => Math.floor(cw * 0.95 / (font * 0.6));

// The problem of the day: a start by the day in the chosen topics, then each Next 1 step on. What load() last read shows.
const where = ctx => { const s = ctx.state, lang = LANGS[s.lang] && ORDER.includes(s.lang) ? s.lang : "java", cats = enabledCats(s), d = dayOf(ctx.now, ctx.timeZone), off = s.offs[d] ?? 0;
  const pool = poolOf(cats), seed = ((d * 2654435761) >>> 0) % pool.length, pick = pool[(seed + off) % pool.length], cur = s.cur && s.cur.title ? s.cur : null;
  return { lang, cats, d, off, pick, cur, key: d + ":" + off + ":" + (cur ? cur.n : 0) }; };

widget = {
  layout: 2,
  initialState: { lang: "java", cats: CATS.slice(0, 8).map(c => c[0]), topics: null, offs: {}, flip: "", exOpen: "", view: "card", catPage: 0, catGroup: 0, cur: null, hist: [] },
  timeline(ctx) { return [{ at: startOf(ctx.now, 1) + 1000, state: {} }, { at: startOf(ctx.now, 2) + 1000, state: {} }]; },
  refreshMinutes: 60,
  // Reads the page of the problem that is due, if it is not the one shown. The one shown before goes to the history.
  async load(ctx) { const s = ctx.state, w = where(ctx), x = w.pick;
    // v 2: the example is kept whole (before, a value with no spaces was cut to its name). v 4: the whole task, for its own page.
    if (s.cur && s.cur.id === x[0] && s.cur.title && s.cur.v === 4) return;
    const r = await fetch(pageUrl(x));
    if (!r.ok) throw new Error("HTTP " + r.status + " for doocs problem page: " + (await r.text()).slice(0, 200));
    const page = readPage(await r.text());
    if (!page.title || !page.desc) throw new Error("doocs problem page " + x[0] + " has no title or task");
    if (s.cur && s.cur.title && s.cur.id !== x[0]) { const o = s.cur; s.hist = [{ n: o.n, title: o.title, diff: o.diff, slug: o.slug, cat: o.cat, d: o.d ?? w.d }, ...(s.hist || []).filter(h => h.n !== o.n)].slice(0, 30); }
    const own = PRI.filter(c => [...x[3]].some(ch => catOf(ch) === c)), cat = own.find(c => w.cats.includes(c)) || own[0];
    s.cur = { v: 4, id: x[0], n: page.n || x[0], slug: page.slug || "", title: page.title, diff: page.diff, cat, d: w.d, desc: page.desc, exIn: page.exIn, exOut: page.exOut,
      sol: page.sol, idea: page.idea, cost: page.cost, code: page.code };
    s.flip = ""; },
  actions: {
    flip(ctx) { const w = where(ctx); ctx.state.flip = ctx.state.flip === w.key ? "" : w.key; ctx.state.exOpen = ""; },
    // large and extraLarge: the page of the problem, its example or its solution.
    tab(ctx, args) { const w = where(ctx), p = args?.p; ctx.state.flip = p === "sol" ? w.key : ""; ctx.state.exOpen = p === "ex" ? w.key : ""; },
    async next(ctx) { const s = ctx.state, w = where(ctx); s.offs[w.d] = w.off + 1; s.flip = ""; for (const k of Object.keys(s.offs)) if (+k < w.d - 7) delete s.offs[k]; await widget.load(ctx); },
    catPage(ctx) { ctx.state.catPage = ((ctx.state.catPage || 0) + 1) % Math.ceil(CATS.length / 4); },
    catGroup(ctx, args) { const g = args?.g; ctx.state.catGroup = Number.isInteger(g) && g >= 0 && g < GROUPS.length ? g : ((ctx.state.catGroup || 0) + 1) % GROUPS.length; },
    show(ctx, args) { if (["card", "menu", "lang", "cats", "hist"].includes(args?.to)) ctx.state.view = args.to; },
    setLang(ctx, args) { if (ORDER.includes(args?.l)) ctx.state.lang = args.l; if (ctx.family !== "extraWide") ctx.state.view = "card"; },
    // A topic on or off. The last one stays on, so there is always a problem.
    async toggleCat(ctx, args) { const s = ctx.state, c = args?.c; if (!CAT_NAME[c]) return; const on = enabledCats(s);
      s.topics = on.includes(c) ? (on.length > 1 ? on.filter(x => x !== c) : on) : CATS.map(x => x[0]).filter(x => x === c || on.includes(x)); s.flip = ""; await widget.load(ctx); },
  },
  // Small goes through the topics 4 by 4, medium and large by group, extraLarge shows all groups at once.
  // small and medium flip between the task and the solution; large and extraLarge have a tab for each page.
  leftOut: { small: ["catGroup", "tab"], medium: ["catPage", "tab"], large: ["catPage", "flip"], extraLarge: ["catPage", "catGroup", "flip"] },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const f = ctx.family, s = ctx.state, w = ctx.width - 40, H = ctx.height - 40, small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const { lang, cats, cur: c, key } = where(ctx), L = LANGS[lang], open = !!c && s.flip === key, mode = open ? "sol" : c && s.exOpen === key ? "ex" : "task", view = s.view || "card", hist = s.hist || [];
    const frame = node => VStack({ containerBackground: { linear: [BLACK, BLACK] }, tint: SUN, color: INK, lineGap: 3, padding: 4, ...FULL }, node);
    const round = (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: SOFT, width: 32, height: 32, ...o }));
    const menuBtn = round("list", "Menü: nyelv, témák, korábbiak", "show", { to: "menu" }, { frameAlign: "trailing" });
    const back = round("x", "Vissza a feladathoz", "show", { to: "card" }, { color: INK, frameAlign: "trailing" });
    const backLow = Button({ action: "show", args: { to: "card" } }, Icon("x", { label: "Vissza a feladathoz", font: 17, color: INK, width: 32, height: 36, background: WELL, cornerRadius: 16 }));
    const flipBtn = (h = 40, icon = true) => Button({ action: "flip" }, HStack({ spacing: 6, height: h, maxWidth: "infinity", background: WELL, cornerRadius: 12 }, icon ? Icon(open ? "eye-slash" : "lightbulb", { font: 17, color: INK }) : null, t(open ? "Elrejt" : "Megoldás", 15, "semibold", { padding: { trailing: 4 } })));
    const nextBtn = (h = 40, icon = true) => Button({ action: "next" }, HStack({ spacing: 6, height: h, maxWidth: "infinity", background: INK, cornerRadius: 12 }, t("Következő", 15, "bold", { color: DARK }), icon ? Icon("arrow-right", { font: 17, weight: "bold", color: DARK, padding: { trailing: 4 } }) : null));
    const head = (name, btn) => HStack({ height: 32, maxWidth: "infinity", spacing: 4 }, t(name, 17, "semibold", LEFT), btn);
    const count = cats.length + "/" + CATS.length;
    // A topic chip: on is yellow with a white rim.
    const chip = ([id, name], h, font, icons) => { const on = cats.includes(id);
      return Button({ action: "toggleCat", args: { c: id } }, HStack({ spacing: 6, height: h, maxWidth: "infinity", padding: { horizontal: icons ? 12 : 4 }, background: on ? SUN : WELL, cornerRadius: 12, border: { color: on ? INK : WELL, width: 2 }, label: on ? "be" : "ki" },
        t(name, font, on ? "bold" : "regular", { color: on ? DARK : SOFT, ...(small ? { minScale: 0.7 } : {}), ...(icons ? LEFT : {}) }), icons ? Icon(on ? "check" : "plus", { font: 17, weight: "bold", color: on ? DARK : SOFT }) : null)); };
    const catGrid = (ids, cols, h, font, icons) => VStack({ spacing: 8, maxWidth: "infinity" }, Array.from({ length: Math.ceil(ids.length / cols) }, (_, r) =>
      HStack({ spacing: 8, maxWidth: "infinity" }, Array.from({ length: cols }, (_, i) => { const id = ids[r * cols + i];
        return id ? chip([id, CAT_NAME[id]], h, font, icons) : Rectangle({ fill: "clear", height: h, maxWidth: "infinity" }); }))));
    const langChoice = (k, h, font, o = {}) => { const on = k === lang, x = LANGS[k];
      return Button({ action: "setLang", args: { l: k } }, HStack({ spacing: 8, height: h, maxWidth: "infinity", padding: { horizontal: o.tag ? 4 : 12 }, background: on ? SUN : WELL, cornerRadius: 12, border: { color: on ? INK : WELL, width: 2 }, label: on ? "kiválasztva" : "nincs kiválasztva" },
        t(o.tag ? x.tag : x.name, font, on ? "bold" : "semibold", { color: on ? DARK : INK, ...(o.check ? LEFT : {}) }), o.check ? Icon("check", { font: 17, weight: "bold", color: DARK, hidden: !on }) : null)); };
    const langRow = (h, font, tag) => HStack({ spacing: 8, maxWidth: "infinity" }, ORDER.map(k => langChoice(k, h, font, { tag })));
    const menuPage = () => { const go = (to, name, value, icon) => Button({ action: "show", args: { to } }, small
        ? HStack({ spacing: 6, height: 36, maxWidth: "infinity", padding: { horizontal: 12 }, background: WELL, cornerRadius: 12 }, t(name, 13, "semibold", LEFT), t(value, 13, "bold", { color: SUN, fixedSize: true }))
        : medium ? VStack({ align: "leading", spacing: 2, height: 64, maxWidth: "infinity", padding: { horizontal: 12 }, background: WELL, cornerRadius: 12, frameAlign: "leading" }, t(name, 15, "semibold", LEFT), t(value, 13, "semibold", { color: SUN, minScale: 0.8, ...LEFT }))
        : HStack({ spacing: 10, height: 52, maxWidth: "infinity", padding: { horizontal: 14 }, background: WELL, cornerRadius: 12 }, Icon(icon, { font: 17, color: SUN }), t(name, 17, "semibold", LEFT), t(value, 15, "semibold", { color: SUN, fixedSize: true })));
      const langGo = go("lang", "Nyelv", small ? L.tag : L.name, "code"), catGo = go("cats", "Témák", count, "squares-four"), histGo = go("hist", "Korábbi", hist.length + " db", "clock-counter-clockwise");
      if (small) return VStack({ align: "leading", spacing: 7, ...FULL }, langGo, catGo, HStack({ spacing: 7, height: 36, maxWidth: "infinity" }, backLow,
        Button({ action: "show", args: { to: "hist" } }, t("Korábbi", 13, "semibold", { height: 36, maxWidth: "infinity", textAlign: "center", background: WELL, cornerRadius: 12 }))));
      if (medium) return VStack({ align: "leading", spacing: 12, ...FULL }, head("Menü", back), HStack({ spacing: 8, height: 64 }, langGo, catGo, histGo), Spacer({ minLength: 0 }));
      return VStack({ align: "leading", spacing: 12, ...FULL }, head("Menü", back), langGo, catGo, histGo, Spacer({ minLength: 0 })); };
    const langPage = () => small
      ? VStack({ spacing: 7, ...FULL }, HStack({ spacing: 7, height: 36 }, langChoice("java", 36, 15, { tag: true }), langChoice("ts", 36, 15, { tag: true })),
          HStack({ spacing: 7, height: 36 }, langChoice("py", 36, 15, { tag: true }), langChoice("cs", 36, 15, { tag: true })), HStack({ height: 36, maxWidth: "infinity" }, backLow, Spacer({ minLength: 0 })))
      : medium ? VStack({ align: "leading", spacing: 12, ...FULL }, head("Nyelv", back), langRow(40, 15, true), Spacer({ minLength: 0 }))
      : VStack({ align: "leading", spacing: 12, ...FULL }, head("Nyelv", back), ORDER.map(k => langChoice(k, 52, 17, { check: true })), Spacer({ minLength: 0 }));
    // Topics: small 4 at a time over all of them, medium 1 group with a button to the next, the larger ones a tab for each group.
    const catsPage = () => { const g = Math.min(s.catGroup || 0, GROUPS.length - 1), [gName, ids] = GROUPS[g], gOn = ids.filter(id => cats.includes(id)).length;
      if (small) { const pages = Math.ceil(CATS.length / 4), pg = Math.min(s.catPage || 0, pages - 1), part = CATS.slice(pg * 4, pg * 4 + 4);
        return VStack({ spacing: 7, ...FULL }, [0, 2].map(r => HStack({ spacing: 4, height: 36, margin: { horizontal: -4 } }, [part[r], part[r + 1]].map(x => x ? chip(x, 36, 13, false) : Rectangle({ fill: "clear", height: 36, maxWidth: "infinity" })))),
          HStack({ spacing: 7, height: 36, maxWidth: "infinity" }, backLow, Button({ action: "catPage" }, HStack({ spacing: 4, height: 36, maxWidth: "infinity", background: WELL, cornerRadius: 18 }, t((pg + 1) + "/" + pages, 13, "semibold"), Icon("arrow-right", { font: 17, color: INK, label: "Következő témák" }))))); }
      // The button that steps to the next group: its name, how many of it are on, and an arrow.
      const groupBtn = (h, font, o) => Button({ action: "catGroup" }, HStack({ spacing: 6, height: h, padding: { horizontal: 12 }, background: WELL, cornerRadius: 12, label: "másik csoport", ...o },
        t(gName, font, "semibold", LEFT), second(gOn + "/" + ids.length, 13, { fixedSize: true }), Icon("caret-right", { font: 13, weight: "bold", color: INK })));
      const topRow = HStack({ height: 32, maxWidth: "infinity", spacing: 8 }, t("Témák", 17, "semibold"), second(count, 17, LEFT), back);
      if (medium) return VStack({ align: "leading", spacing: 8, ...FULL },
        HStack({ height: 32, maxWidth: "infinity", spacing: 8 }, groupBtn(32, 15, { width: 200 }), second(count, 13, LEFT), back), catGrid(ids, 3, 32, 13, false), Spacer({ minLength: 0 }));
      // extraLarge: every group at once, each under its name.
      if (xl) return VStack({ align: "leading", spacing: 0, ...FULL }, topRow, VStack({ height: 12 }),
        GROUPS.map(([name, gIds], i) => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", padding: { top: i ? 10 : 0 } }, t(name, 13, "semibold", { color: SOFT, height: 24, ...LEFT }), catGrid(gIds, 3, 32, 13, false))), Spacer({ minLength: 0 }));
      return VStack({ align: "leading", spacing: 12, ...FULL }, topRow, groupBtn(40, 17, { maxWidth: "infinity" }), catGrid(ids, ids.length > 3 ? 2 : 1, 48, 15, true), Spacer({ minLength: 0 })); };
    // History: the problems shown before, newest first, each a link to its page.
    // Each row: the title on up to 2 lines (small: 4), under it the difficulty, number, topic and day.
    const histPage = () => { const rows = medium ? 1 : xl ? 7 : 4, rh = small ? 72 : Math.floor((H - 8 - 32) / rows);
      const row = h => Link(urlOf(h), small ? t(h.title, 13, "semibold", { lineLimit: 4, height: rh, ...LEFT, frameAlign: "topLeading" }) : HStack({ spacing: 8, height: rh, maxWidth: "infinity" },
        VStack({ align: "leading", spacing: 2, ...LEFT }, t(h.title, 15, "semibold", { lineLimit: 2, ...LEFT }),
          HStack({ spacing: 6, ...LEFT }, t(DIFF[h.diff ?? 0][0], 13, "semibold", { color: DIFF[h.diff ?? 0][1], fixedSize: true }), second("#" + h.n + " · " + (CAT_NAME[h.cat] || "") + " · " + dayName(h.d, ctx), 13, LEFT))),
        Icon("arrow-up-right", { font: 13, weight: "bold", color: SOFT })));
      if (!hist.length) return small ? VStack({ spacing: 7, ...FULL }, VStack({ spacing: 6, ...FULL }, Icon("clock-counter-clockwise", { font: 20, color: SOFT }), second("Még nincs korábbi feladat.", 13, { lineLimit: 2, textAlign: "center" })), HStack({ height: 36, maxWidth: "infinity" }, backLow, Spacer({ minLength: 0 })))
        : VStack({ align: "leading", spacing: 8, ...FULL }, head("Korábbi feladatok", back), VStack({ spacing: 6, ...FULL }, Icon("clock-counter-clockwise", { font: 28, color: SOFT }), second("Még nincs korábbi feladat.", 13, { lineLimit: 2, textAlign: "center" })));
      // small: the rows with the page arrows under them, and the back button at the bottom left, where the menu button is on the card.
      if (small) return ZStack({ align: "bottomLeading", ...FULL }, List({ id: "hist", spacing: 0 }, hist.map(row)), backLow);
      return ZStack({ align: "topTrailing", ...FULL }, List({ id: "hist", spacing: 0 }, Header({ height: 32, padding: { trailing: 40 } }, t("Korábbi feladatok", 17, "semibold", { minScale: 0.8, ...LEFT })), hist.map(row)), back); };
    const page = v => v === "menu" ? menuPage() : v === "lang" ? langPage() : v === "cats" ? catsPage() : v === "hist" ? histPage() : null;
    if (!wide && view !== "card") return frame(page(view));
    // Before the first read: the frame of the card, with Next to try again.
    if (!c) return frame(VStack({ align: "leading", spacing: 8, ...FULL }, t("Napi LeetCode", small ? 17 : 28, "bold", { design: "serif", color: SUN, minScale: 0.8, ...LEFT }),
      second("A mai feladat úton van.", small ? 13 : 15, { lineLimit: 2, ...LEFT }), Spacer({ minLength: 0 }), HStack({ spacing: 8, height: small ? 36 : 40, maxWidth: "infinity" }, nextBtn(small ? 36 : 40, !small))));

    const codes = c.code || {}, useLang = codes[lang] ? lang : FALLBACK.find(k => codes[k]) || lang, rawCode = codes[useLang] || "";
    const langLabel = useLang === lang || WEB.includes(c.cat) ? LANGS[useLang].name : LANGS[useLang].name + " (" + L.tag + " nincs)", url = urlOf(c);
    const diffWord = (o = {}) => t(DIFF[c.diff][0], 13, "semibold", { color: DIFF[c.diff][1], fixedSize: true, ...o });
    const titleLink = (cw, h, sizes) => { const [z, lines] = fitIn(c.title, cw, h, sizes, 0.62);
      return Link(url, t(c.title, z, "bold", { design: "serif", color: SUN, lineLimit: lines, minScale: 0.85, height: h, ...LEFT, frameAlign: "topLeading", accentable: true })); };
    const titleH = cw => { const [z, l] = fitIn(c.title, cw, 51, [28, 20], 0.62); return Math.max(34, Math.min(51, Math.ceil(l * (z * 1.2 + 3) - 3) + 2)); };

    // small: the title, the tags or (after the tap) the way it is solved; then the menu, the hint and Next.
    if (small) { const [tz, tl] = fitIn(c.title, w, 40, [17, 15, 13], 0.62);
      return frame(VStack({ align: "leading", spacing: 0, ...FULL }, t(c.title, tz, "bold", { design: "serif", color: SUN, lineLimit: tl, minScale: 0.85, height: 40, ...LEFT, frameAlign: "topLeading", accentable: true }), VStack({ height: 4 }),
        t(clip(open ? (c.sol || CAT_NAME[c.cat]) : DIFF[c.diff][0] + " · " + CAT_NAME[c.cat], 28), 13, open ? "semibold" : "regular", { color: open ? SUN : SOFT, lineLimit: 2, height: 38, padding: { trailing: 6 }, ...LEFT, frameAlign: "topLeading" }),
        Spacer({ minLength: 0 }), HStack({ spacing: 6, height: 36, maxWidth: "infinity" },
          Button({ action: "show", args: { to: "menu" } }, Icon("list", { label: "Menü: nyelv, témák, korábbiak", font: 17, color: INK, width: 32, height: 36, background: WELL, cornerRadius: 16 })),
          Button({ action: "flip" }, Icon(open ? "eye-slash" : "lightbulb", { label: open ? "Tipp elrejtése" : "Tipp", font: 17, weight: "bold", height: 36, maxWidth: "infinity", color: open ? DARK : INK, background: open ? INK : WELL, cornerRadius: 18 })),
          Button({ action: "next" }, Icon("arrow-right", { label: "Következő feladat", font: 17, weight: "bold", color: DARK, width: 40, height: 36, background: INK, cornerRadius: 18 }))))); }
    // medium: the title, the task or the idea, then the difficulty and the 2 buttons.
    if (medium) { const [, tl] = fitIn(c.title, w - 40, 39, [17, 15], 0.62), th = tl > 1 ? 39 : 32, bh = H - th - 4 - 6 - 36;
      const body = clip(open ? [c.sol, c.idea].filter(Boolean).join(": ") : c.desc, chars(w, 13) * Math.max(1, Math.floor((bh + 3) / 18.6)) - 6), [, bl] = fitIn(body, w, bh, [13]);
      return frame(VStack({ align: "leading", spacing: 0, ...FULL },
        HStack({ spacing: 8, height: th, align: "top", maxWidth: "infinity" }, titleLink(w - 40, th, [17, 15]), menuBtn), VStack({ height: 4 }), t(body, 13, "regular", { lineLimit: bl, height: bh, ...LEFT, frameAlign: "topLeading" }), Spacer({ minLength: 0 }),
        HStack({ spacing: 8, height: 36, maxWidth: "infinity" }, diffWord({ width: 56, fixedSize: false, ...LEFT }), flipBtn(36, false), nextBtn(36, false)))); }

    // The parts of the larger sizes.
    const header = () => HStack({ height: 32, maxWidth: "infinity", spacing: 8 }, diffWord(), t("#" + c.n + " · " + CAT_NAME[c.cat], 13, "semibold", { color: SOFT, minScale: 0.8, ...LEFT }), menuBtn);
    // The task in a number of 15 pt lines; with z 13 it is set smaller, in the same height, so that more of it fits.
    const task = (cw, lines, z = 15) => { const pitch = z === 15 ? 21 : 18.6, h = lines * 21 - 3, n = Math.floor((h + 3) / pitch), txt = clip(c.desc, Math.floor(cw * 0.95 / (z * 0.51)) * n - 3 * n);
      return t(txt, z, "regular", { lineLimit: n, height: h, ...LEFT, frameAlign: "topLeading" }); };
    const exH = c.exIn ? 96 : 0;
    // The example as a test case: input and output in monospace on a dark plate. Each argument on its own line ("nums = [...]", "target = 9"), a long one wrapped.
    const exParts = cw => { const n = Math.floor((cw - 24 - 38) / 7.95) - 1, args = c.exIn.split(/, (?=[A-Za-z_]\w* = )/);
      return { n, ins: args.flatMap((a, i) => wrap(a + (i < args.length - 1 ? "," : ""), n, 40)), outs: wrap(c.exOut, n, 40) }; };
    const exLines = cw => { if (!c.exIn) return 0; const p = exParts(cw); return p.ins.length + p.outs.length; };
    const plateH = k => k * 20 + 24;
    // At most k lines: the input gets the larger share, the output at least 1; what does not fit ends in "…".
    const example = (cw, k = 3) => { if (!c.exIn) return null; const { n, ins, outs } = exParts(cw);
      const inK = Math.max(1, Math.min(ins.length, Math.max(k - outs.length, Math.ceil(k * 0.6)))), outK = Math.max(1, Math.min(outs.length, k - inK));
      const keep = (a, m) => a.length <= m ? a : [...a.slice(0, m - 1), a[m - 1].slice(0, n - 1) + "…"];
      const lines = keep(ins, inK), outLines = keep(outs, outK);
      const row = (key, vs) => HStack({ spacing: 8, height: vs.length * 20, align: "top", ...LEFT }, t(key, 13, "semibold", { color: SOFT, width: 30, frameAlign: "leading" }),
        VStack({ align: "leading", spacing: 0, ...LEFT }, vs.map(v => t(v, 13, "regular", { design: "monospaced", height: 20, ...LEFT }))));
      return [VStack({ height: 12 }), VStack({ align: "leading", spacing: 4, height: plateH(lines.length + outLines.length), padding: { horizontal: 12, vertical: 10 }, background: PANEL, cornerRadius: 12, ...LEFT, frameAlign: "topLeading" }, row("Be", lines), row("Ki", outLines))]; };
    // The lines that the whole task needs at 15 pt in cw.
    const taskNeed = cw => Math.max(1, Math.ceil(c.desc.length / Math.floor(cw * 0.95 / 8)));
    // The editor panel: closed, what the solution is about and its cost hidden; open, the code in the room that it has.
    const panel = (cw, h) => { const inner = cw - 24;
      if (!open) return VStack({ spacing: 8, height: h, maxWidth: "infinity", background: PANEL, cornerRadius: 12, padding: 12 },
        Spacer({ minLength: 0 }), Icon("lock-simple", { font: 28, color: SOFT, label: "Rejtett megoldás" }), t(langLabel + " megoldás", 15, "semibold", { color: SOFT }),
        second(shapeCode(rawCode, 999).length + " sor kód", 13), Spacer({ minLength: 0 }));
      const lines = shapeCode(rawCode, Math.floor(inner / CODE_W) - 1), room = h - 24 - 26, all = Math.floor(room / CODE_H), more = lines.length > all, shown = more ? Math.max(1, Math.floor((room - 32) / CODE_H)) : lines.length;
      return VStack({ align: "leading", spacing: 0, height: h, maxWidth: "infinity", background: PANEL, cornerRadius: 12, padding: 12, frameAlign: "topLeading" },
        HStack({ height: 22, spacing: 8, ...LEFT }, t(langLabel, 13, "bold", { color: SUN }), second(c.cost || c.sol, 13, { minScale: 0.8, ...LEFT })), VStack({ height: 4 }),
        VStack({ align: "leading", spacing: 0, ...LEFT, label: LANGS[useLang].name + " megoldás: " + rawCode.replace(/\s+/g, " ") }, lines.slice(0, shown).map(codeLine)),
        more ? Link(doocsUrl(c.n), HStack({ spacing: 6, height: 32, ...LEFT }, t("+" + (lines.length - shown) + " sor · teljes megoldás", 13, "semibold", { color: SUN }), Icon("arrow-up-right", { font: 13, weight: "bold", color: SUN }))) : null,
        Spacer({ minLength: 0 })); };
    const buttons = () => HStack({ spacing: 8, height: 40, maxWidth: "infinity" }, flipBtn(), nextBtn());
    const top = cw => [header(), VStack({ height: 8 }), titleLink(cw, titleH(cw), [28, 20]), VStack({ height: 10 })];
    const topH = cw => 32 + 8 + titleH(cw) + 10;
    // iPad: the problem at the left, the editor panel (or the page that the menu opened) at the right.
    // Until the tap the task has all the room; after it the code takes its place. No closed panel.
    // iPad: closed, the title and example at the left and the whole task at the right; open, the problem at the left and the code at the right.
    if (wide) { const cw = (w - 24) / 2, rest = H - topH(cw) - 12 - 40, right = view !== "card" ? page(view) : open ? panel(cw, H) : task(cw, Math.floor((H + 3) / 21));
      return frame(HStack({ spacing: 24, align: "top", ...FULL },
        VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" }, top(cw), view === "card" && !open ? (c.exIn ? example(cw, Math.floor((rest - 24) / 20)).slice(1) : null) : [task(cw, Math.max(2, Math.floor((rest - exH + 3) / 21))), example(cw)], Spacer({ minLength: 0 }), buttons()),
        VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" }, right))); }
    // extraLarge: closed, the task over all the room and its example; open, the code in their place.
    // large and extraLarge: 3 pages, the task, the example and the solution, with a tab for each.
    // When the whole task and the whole example fit, they share the first page, and the example tab is dim.
    const room = H - topH(w) - 12 - 40, exAll = exLines(w), tNeed = taskNeed(w), both = !c.exIn || tNeed * 21 - 3 + 12 + plateH(exAll) <= room;
    // In large the example and the code pages keep only the line over the title, so that they get its room.
    const compact = !xl && mode !== "task", pageRoom = compact ? H - 40 - 12 - 40 : room;
    // Each tab as wide as its word needs (Megoldás the widest), the Next arrow in the rest.
    const tab = (label, p, width, o = {}) => { const on = mode === p;
      return Button({ action: "tab", args: { p } }, t(label, 13, on ? "bold" : "semibold", { height: 40, width, textAlign: "center", color: on ? DARK : INK, background: on ? SUN : WELL, cornerRadius: 12, ...(on ? { label: "kiválasztva" } : {}), ...o })); };
    const tabs = HStack({ spacing: 8, height: 40, maxWidth: "infinity" }, tab("Feladat", "task", 80), tab("Példa", "ex", 64, { hidden: both }), tab("Megoldás", "sol", 90),
      Button({ action: "next" }, Icon("arrow-right", { label: "Következő feladat", font: 17, weight: "bold", color: DARK, height: 40, maxWidth: "infinity", background: INK, cornerRadius: 12 })));
    // The whole task, and under it as much of the example as fits (all of it on its own page).
    // The task at its own height (no reserved lines), so the example stands right under it; its lines are counted as an iPhone sets them.
    const tFit = Math.max(1, Math.ceil(c.desc.length / Math.floor(w * 0.95 / 7.4))), restK = Math.floor((room - (tFit * 21 - 3) - 12 - 24) / 20);
    const taskFree = () => t(c.desc, 15, "regular", { lineLimit: tNeed, ...LEFT, frameAlign: "topLeading" });
    const body = mode === "sol" ? panel(w, pageRoom)
      : mode === "ex" && !both ? example(w, Math.floor((pageRoom - 12 - 24) / 20))
      : both ? [task(w, tNeed), example(w, exAll)] : restK >= 2 ? [taskFree(), example(w, restK)]
      : task(w, Math.floor((room + 3) / 21), tNeed > Math.floor((room + 3) / 21) ? 13 : 15);
    return frame(VStack({ align: "leading", spacing: 0, ...FULL }, compact ? [header(), VStack({ height: 8 })] : top(w), body, Spacer({ minLength: 0 }), tabs));
  },
};
