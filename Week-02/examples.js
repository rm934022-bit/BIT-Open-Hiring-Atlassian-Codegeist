const {cleanTitle,uniqueLabels,countStatus,urgentTickets,findTickets}=require("./tickets")

const tickets=[
    {id:101,title:" Fix   login  page ",status:"Open",priority:"High"},
    {id:102,title:"Login error on mobile",status:"Done",priority:"High"},
    {id:103,title:"Add export button",status:"In Progress",priority:"Low"},
    {id:104,title:"Save profile",status:"Open",priority:"High"}
]

console.log("Clean title:",cleanTitle(tickets[0].title))
console.log("Labels:",uniqueLabels([" UI ","Login","ui","Bug"]))
console.log("Status:",countStatus(tickets))
console.log("High priority and unfinished:",urgentTickets(tickets))
console.log("Titles containing 'login':",findTickets(tickets,"login"))
