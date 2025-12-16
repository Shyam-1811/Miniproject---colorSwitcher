const allButton = document.querySelectorAll(".div");
console.log(allButton);
const myBody = document.getElementById("body");
console.log(myBody);
allButton.forEach((items)=>{
      items.addEventListener("click",(values)=>{
                // console.log(values);
                console.log(values.target)
                if (values.target.id == "one" )
                 {
                 myBody.style.backgroundColor ="rgb(192, 127, 81)";
                }
                else if (values.target.id == "two" )
                 {
                 myBody.style.backgroundColor ="rgb(23, 86, 23)";
                }
                else if (values.target.id == "three" )
                 {
                 myBody.style.backgroundColor ="rgb(249, 3, 52)";
                }
                else if (values.target.id == "four" )
                 {
                 myBody.style.backgroundColor ="rgb(247, 247, 22)";
                }
      });
});