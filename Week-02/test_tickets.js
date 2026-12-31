const {cleanTitle,uniqueLabels,countStatus,urgentTickets,findTickets}=require("./tickets")
const assert=require("node:assert/strict")

let a={id:1,title:"Fix Login",priority:" High ",status:"open"}
let b={id:2,title:"Login test",priority:"high",status:" DONE "}
let c={id:3,title:"Update menu",priority:"low",status:"In Progress"}

let total=0
function check(actual,expected){
    assert.deepEqual(actual,expected)
    total++
}

check(cleanTitle(" Fix  login "),"Fix login")
check(cleanTitle("a\tb"),"a b")
check(cleanTitle("   "),"")
check(cleanTitle("OK"),"OK")
console.log("PASS cleanTitle - 4 cases")

check(uniqueLabels([" UI ","ui","Bug"]),["ui","bug"])
check(uniqueLabels([""," "]),[])
check(uniqueLabels([]),[])
check(uniqueLabels(["A","B","A"]),["a","b"])
console.log("PASS uniqueLabels - 4 cases")

check(countStatus([a,b,c]),{open:1,progress:1,done:1,other:0})
check(countStatus([]),{open:0,progress:0,done:0,other:0})
check(countStatus([a,a]).open,2)
check(countStatus([{status:"waiting"}]).other,1)
console.log("PASS countStatus - 4 cases")

check(urgentTickets([a,b,c]),[1])
check(urgentTickets([b]),[])
check(urgentTickets([c]),[])
check(urgentTickets([]),[])
console.log("PASS urgentTickets - 4 cases")

check(findTickets([a,b,c]," LOGIN "),[1,2])
check(findTickets([a,b,c],"menu"),[3])
check(findTickets([a,b,c],"missing"),[])
check(findTickets([a,b,c],""),[])
console.log("PASS findTickets - 4 cases")
console.log("Total passed:",total)
