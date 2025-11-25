console.log("🍋", "🫑", "🍞", "🥩", "🥛", "🥣", "🦞", "🥪");

//grab the add button element
const addBtn = document.querySelector("#add-btn");

const updatelist = (event) => {
    const icon = event.target;
    icon.classlist.toggle("bi-bag");
    icon.classlist.toggle("bi-bag-check");
    icon.classlist.toggle("in-cart");
}//end of udatelist

const removeitem = (event) => {
    const icon = event.target;
    console.log(icon)
    icon.parentElement.remove();
}

//add event listiner
addBtn.addEventListener("click", () => {
    //get teh infor from the user
    const iteminput = document.querySelector("#item");
    const emojiselect = document.querySelector("#department");

    const item = iteminput.value.trim();
    const emoji = emojiselect.value;

    console.log(item, emoji);

    const itemdiv = builditem(emoji, item);
    if(item){
    console.log(itemdiv)
    document.querySelector(".right").append(itemdiv);
    }else{
        alert("please enter a name for the item")
    }
    //user fetures
    iteminput.value = "";
    iteminput.focus();
    emojiselect.value = "🥣";
    
});




//this will build html for eachelement

function builditem(emoji, item){
    //create the html elements
    const itemdiv = document.createElement("div");
    const emojispan = document.createElement("span");
    const itemspan = document.createElement("span");
    const bagicon = document.createElement("i");
    const trashicon = document.createElement("i");

    //add text and class info
    itemdiv.className = "item"
    emojispan.className = "emoji"
    emojispan.innerText = emoji;
    itemspan.className = "item-description"
    itemspan.innerText = item;
    bagicon.className = "bi bi-bag add-icon";
    bagicon.addEventListener("click", updatelist)
    trashicon.className = "bi bi-bag delete-icon";
    trashicon.addEventListener("click", removeitem)

    //build the componets
    itemdiv.append(emojispan, itemspan, bagicon, trashicon);

    //retrun the item div
    return itemdiv;

}//end of function