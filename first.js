const URL ="https://catfact.ninja/fact";
const factPara=documents.querySelector("#fact");
const btn =document.querySelector("#btn");
btn.addEventListener
const getFacts=async()=>{
    console.log("getting data.......");
    let response=await fetch(URL);
    console.log(response);//JSON format
    let data=await response.json();
    factPara.innerText=data[0].text;
};