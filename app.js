const baseurl="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns =document.querySelectorAll(".dropdown select");

const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");

const msg=document.querySelector(".msg")

let i =0;



const updateExchangeRate = async ()=>
 {
    let amount=document.querySelector(".amount input");
    let amtval=amount.value;
   if(amtval==="" ||amtval<1)
   {
    amtval=1;
    amount.value="1";
   }

  
const fromCode = fromcurr.value.toLowerCase();
const toCode = tocurr.value.toLowerCase();

  const url = `https://latest.currency-api.pages.dev/v1/currencies/${fromcurr.value.toLowerCase()}.json`;


   let response=await fetch(url);
   let data= await response.json();
   let rate = data[fromCode][toCode];
   let finalamount=amtval*rate;
   msg.innerText=`${amtval} ${fromcurr.value}= ${finalamount} ${tocurr.value}`;
   
 };

for(let select of dropdowns)
{
    for(code in countryList)
    {
        let newOption=document.createElement("option");
        newOption.innerText=code;
        newOption.value=code;

        if(select.name==="From" && code==="USD")
        {
            newOption.selected="selected";
        }
        else if(select.name==="To" && code==="INR")
        {
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    
    select.addEventListener("change",(evt)=>
        {
            updateFlag(evt.target);
        })
}

const updateFlag= (element) =>
{
    let currcode=element.value;
    let countryCode=countryList[currcode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}

btn.addEventListener("click",  (evt)=>
{
    evt.preventDefault();
    updateExchangeRate();
    
});

 window.addEventListener("load",()=>
{
    updateExchangeRate();

});