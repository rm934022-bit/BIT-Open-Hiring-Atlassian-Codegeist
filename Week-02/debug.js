const {uniqueLabels}=require("./tickets")
const assert=require("node:assert/strict")

let labels=[" UI ","ui","Bug","bug",""]
let before=[...new Set(labels)]
let after=uniqueLabels(labels)

console.log("Input:",labels)
console.log("Set on raw input:",before)
console.log("Raw label count:",before.length)
console.log("After trimming, lowercasing and skipping blanks:",after)
console.log("Final label count:",after.length)
assert.deepEqual(after,["ui","bug"])
console.log("PASS - each label appears once")
