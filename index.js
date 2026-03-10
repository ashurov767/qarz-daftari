const sentBtn = document.getElementById("sendDebts")
const sendName = document.querySelector(".debtName")
const sendSumm = document.querySelector("#debtPass")
const allUsers = document.querySelector("#list")
const all = document.querySelector(".all")
let debts = JSON.parse(localStorage.getItem("qarz")) || []
saveToStorage()
allDebts()
sentBtn.addEventListener("click",(e)=>{

    e.preventDefault()
    let debtsUser = {
        id: Date.now(),
        ismi: sendName.value,
        summasi: Number(sendSumm.value)

    }
    console.log(sendSumm.value);



    debts.push(debtsUser)

    saveToStorage()
    allDebts()    



})

function saveToStorage(){
    localStorage.setItem("qarz", JSON.stringify(debts))
}
// function saveToStorage(){
//     localStorage.setItem("qarz", JSON.stringify(debts))
// }

function allDebts() {
    allUsers.innerHTML = ""


    let total = 0

    console.log(debts);


    debts.forEach(i=>{


        const newLi = document.createElement("li")
            newLi.innerHTML =  ` <h1>${i.ismi}</h1>
            <p>${i.summasi},000 som</p>
            <buuton onclick="deleteUsers(${i.id})">delete</button> `

            allUsers.appendChild(newLi)
             total += i.summasi
            
        })
        all.innerHTML = `${total},000 som`
        
}

function deleteUsers(id) {
    debts = debts.filter(i=>i.id !== id)
    saveToStorage()
    allDebts(debts)
    if(debts.length == 0){
         all.innerHTML = '0 som'
    }
    
}