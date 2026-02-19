const h1 = document.querySelector("#title")
console.log("h1")
//innerHTML= textContent tagets the h1 element in the index html file
h1.innerHTML = h1.textContent
    //Then the .split seperates each letter into individual characters
    .split("")
    //Then the .map wraps each leter in the span stag element
    .map(letter =>
        letter === " " ? " " : `<span class= "span">${letter}</span>`
    )
    //The .join joins back all the letters back in their original format
    .join("");
//Then create a loop that allows you select each letter individually
const spans = document.querySelectorAll("#title span");
//Then an event listener that does the function of the active style in the css file
for(let i=0 ; i < spans.length; i++) {
    spans[i].addEventListener("mouseenter", function () {
        spans[i].classList.add("active")
    })

//Then an event listener that reverts to the initial state of the document 
spans[i].addEventListener("mouseleave", function () {
    spans[i].classList.remove("active")
})
}