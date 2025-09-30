const quotes=[
    {text:"Be yourself; everyone else is already taken.",author:"-Oscar Wilde"},
    {text:"So many books, so little time.",author:" ―Frank Zappa"},
    {text:"You only live once, but if you do it right, once is enough.",author:"-Mae West"},
    {text:"A room without books is like a body without a soul.",author:"― Marcus Tullius Cicero"},
    {text:"If you tell the truth, you don't have to remember anything.",author:"― Mark Twain"}
    
]
function generateQuote(){
    let idx=Math.floor(Math.random()*quotes.length);
    document.getElementById("quote").textContent=quotes[idx].text;
    document.getElementById("author").textContent=quotes[idx].author;
}
document.getElementById("btn").addEventListener("click",generateQuote);