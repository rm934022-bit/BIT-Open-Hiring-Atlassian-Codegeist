function cleanTitle(title){
    return title.trim().replace(/\s+/g," ")
}

function uniqueLabels(labels){
    let result=[]
    for(let label of labels){
        let name=label.trim().toLowerCase()
        if(name && !result.includes(name)){
            result.push(name)
        }
    }
    return result
}

function countStatus(tickets){
    let counts={open:0,progress:0,done:0,other:0}
    for(let ticket of tickets){
        let status=ticket.status.trim().toLowerCase()
        if(status==="open"){
            counts.open++
        }else if(status==="in progress"){
            counts.progress++
        }else if(status==="done"){
            counts.done++
        }else{
            counts.other++
        }
    }
    return counts
}

function urgentTickets(tickets){
    let ids=[]
    for(let ticket of tickets){
        let priority=ticket.priority.trim().toLowerCase()
        let status=ticket.status.trim().toLowerCase()
        if(priority==="high" && status!=="done"){
            ids.push(ticket.id)
        }
    }
    return ids
}

function findTickets(tickets,word){
    let key=word.trim().toLowerCase()
    if(key===""){
        return []
    }
    return tickets.filter(t=>t.title.toLowerCase().includes(key)).map(t=>t.id)
}

module.exports={cleanTitle,uniqueLabels,countStatus,urgentTickets,findTickets}
