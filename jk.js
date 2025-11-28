let show=document.querySelector(".show");
let display=document.querySelector(".display");

show.addEventListener("click",async()=>{
    let write=document.querySelector(".write").value;
    if(!write){
        alert("Please enter your mood");
        return;
    }
    else{
        let joke=await findjoke(write);
        addjoke(joke);
    }
    document.querySelector(".write").value = '';  
});

function addjoke(joke){
    display.innerText = joke;
}

let api="https://v2.jokeapi.dev/joke/";
const moodMap = {
  happy: "Pun",
  sad: "Dark",
  scared: "Spooky",
  fun: "Misc",
  coding: "Programming",
  christmas: "Christmas"
};

async function findjoke(write){
    try{
        let category = moodMap[write.toLowerCase()] || "Any";
        let response=await axios.get(`${api}${category}`);
        const data=response.data;
        console.log(data);

        if(data.type === "single"){
            return data.joke;
        }else if(data.type === "twopart"){
            return `${data.setup} ... ${data.delivery}`;
        }else{
            return "No joke found!";
        }
    }
    catch (error){
        console.log("no this type of joke found");
        return "Error fetching joke!";
    }
}

// const { type, joke, setup, delivery } = response.data; deconstructing an API 

// if (type === "single") {
//     return joke;
// } else if (type === "twopart") {
//     return `${setup} ... ${delivery}`;
// }