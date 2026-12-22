const firebaseConfig = {
    apiKey: "AIzaSyDyQ8lDUDLObRugtBmQ5VnLvXzAmPiThOk",
    authDomain: "treelicious-81089.firebaseapp.com",
    databaseURL: "https://treelicious-81089-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "treelicious-81089",
    storageBucket: "treelicious-81089.firebasestorage.app",
    messagingSenderId: "310170826190",
    appId: "1:310170826190:web:d5e073d1f417b4e90f679f"
  };
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree=document.getElementById("tree");
const count=document.getElementById("count");
const hint=document.getElementById("hint");
const ornBtn=document.getElementById("ornBtn");
const cancelBtn=document.getElementById("cancelBtn");
const writeBox=document.getElementById("writeBox");
const form=document.getElementById("form");
const nameInput=document.getElementById("nameInput");
const messageInput=document.getElementById("messageInput");
const formCancel=document.getElementById("formCancel");
const readBox=document.getElementById("readBox");
const readGift=document.getElementById("readGift");
const readMessage=document.getElementById("readMessage");
const readName=document.getElementById("readName");
const closeBtn=document.getElementById("closeBtn");
let tapX=0;
let tapY=0;
let giftCount=0;
let placing=false;
function showGift(gift){
    const image=document.createElement("img");
    image.src=gift.picture;
    image.className="gift"
    image.style.left=gift.x+"%"
    image.style.top=gift.y+"%"

    image.addEventListener("click",function(){
        readGift.src=gift.picture;
        readMessage.textContent=gift.message;
        readName.textContent="from"+gift.name;
        readBox.showModal();
    });
    tree.appendChild(image);
    giftCount=giftCount+1;
    count.textContent="ornaments:"+giftCount
}
notebook.on("child_added",function(snapshot){
    showGift(snapshot.val());
})

ornBtn.addEventListener("click",function(){
    placing=true;
    tree.classList.add("placing");
    hint.hidden=false;
    ornBtn.hidden=true;
    cancelBtn.hidden=false;
})

function stopPlacing(){
    placing=false;
    tree.classList.remove("placing");
    hint.hidden=true;
    ornBtn.hidden=false;
    cancelBtn.hidden=true;
}
cancelBtn.addEventListener("click", stopPlacing);

tree.addEventListener("click",function(event){
    if (!placing) return;
    const box=tree.getBoundingClientRect();
    tapX=Math.round((event.clientX-box.left)/box.width*100);
    tapY=Math.round((event.clientY-box.top)/box.height*100);
    stopPlacing();
    writeBox.showModal();
})

form.addEventListener("submit",function(event){
    event.preventDefault();
    const pic=form.querySelector("input[name='gift']:checked").ariaValueMax;
    notebook.push({
        name: nameInput.ariaValueMax.trim;
        message=messageInput.ariaValueMax.trim();
        picture=pic,
        x:tapX,
        y:tapY
    });
    messageInput.value="";
    writeBox.close();
});

formCancel.addEventListener("click",function(){
    writeBox.close();
})
closeBtn.addEventListener("click",function(){
    readBox.close();
});