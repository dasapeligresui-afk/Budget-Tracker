let transactions = JSON.parse(localStorage.getItem("budgetData")) || [];

function updateUI(){

let balance = 0;

const history = document.getElementById("history");
history.innerHTML="";

transactions.forEach((t,index)=>{

balance += t.amount;

const item = document.createElement("div");
item.className="item";

item.innerHTML = `
<span>${t.desc}</span>
<span class="${t.amount>0?'income':'expense'}">
${t.amount>0?'+':'-'}₱${Math.abs(t.amount)}
</span>
`;

history.appendChild(item);

});

document.getElementById("balance").innerText="₱"+balance;

localStorage.setItem("budgetData",JSON.stringify(transactions));

}

function addTransaction(){

const desc=document.getElementById("desc").value;
const amount=document.getElementById("amount").value;
const type=document.getElementById("type").value;

if(desc=="" || amount==""){
alert("Fill all fields");
return;
}

let finalAmount = Number(amount);

if(type==="expense"){
finalAmount = -Math.abs(finalAmount);
}

transactions.push({
desc:desc,
amount:finalAmount
});

updateUI();

}

updateUI();