let input = document.querySelector("input")
let btn = document.querySelector("#button")
let lists = document.querySelector("#lists")
let closeAll = document.querySelector("#close")
let emptyList = document.querySelector("#emptyList")

btn.addEventListener("click", function(){
    if(input.value.trim() !== "")
    {
        let li = document.createElement("li");
        li.textContent = input.value;
        li.classList.add("listing");
        li.addEventListener("click", function(){
            li.classList.toggle("addFeature");
            updateCounter();
        })

        closeAll.addEventListener("click", function(){
            li.remove();
            updateCounter();
        })

        let close = document.createElement("i");
        close.innerHTML = `<i class="ri-close-line"></i>`;
        close.addEventListener("click", function(){
            li.remove();
            close.remove();
            updateCounter();
        })

        li.appendChild(close);
        lists.appendChild(li);
        input.value = "";
        lists.style.cursor = "pointer";
        emptyList.style.display = "none";
        updateCounter();
    }
    else{
        alert("Please enter an item.");
    }
})

function updateCounter(){
    let count = document.querySelectorAll(".listing").length;
    let Completed = document.querySelectorAll(".addFeature").length;
    document.querySelector("#midArea h3:nth-child(1)").textContent = `Total task: ${count}`;
    document.querySelector("#midArea h3:nth-child(2)").textContent = `Completed: ${Completed}`;
    document.querySelector("#midArea h3:nth-child(3)").textContent = `Pending: ${count - Completed}`;
}