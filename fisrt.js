const notesContainer = document.querySelector("#notes");

notesContainer.addEventListener("click",function(e){
    if(e.target.tagName==="I"){
        e.target.parentElement.remove();
        saveNotes();
    }
    else if (e.target.tagName === "TEXTAREA") {
        let notes=document.querySelectorAll("textarea");
        notes.forEach(nt=>{
            nt.onkeyup=function(){
                nt.innerHTML=nt.value;
                saveNotes();
            }
        });
    }
});

function addNotes(){
    const noteBox=document.createElement("div");
    const noteInput=document.createElement("textarea");
    const deleteIcon = document.createElement("i");
    noteBox.classList.add("note");
    deleteIcon.classList.add("fa-solid","fa-trash");
    noteBox.appendChild(noteInput);
    noteBox.appendChild(deleteIcon);
    notesContainer.appendChild(noteBox);
    saveNotes();
}

function saveNotes(){
    localStorage.setItem("data",notesContainer.innerHTML);
}

function displayNotes(){
    notesContainer.innerHTML = localStorage.getItem("data");
}

displayNotes();