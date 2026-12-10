import {
    db,
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where
} from "./config.js";

// data from the feilds;
let errorStyle = document.querySelector(".allerror");
let myError = [];

document.querySelector("#creatSection").addEventListener("submit",async (e) => {

    e.preventDefault();
    errorStyle.innerHTML = "";

    let name = document.querySelector("#name").value.trim();


    if (name === "") {
        myError.push("حقل الصنف فارغ");
    } else if (name.length >= 25) {
        myError.push("حقل الصنف طويل");
    } else if (name.length <= 2) {
        myError.push("حقل الصنف قصير");
    }

    if(myError.length <= 0) {

        try {

            let loding = document.querySelector(".loader-container");
            loding.style.display = "flex";


            // ---------------------------------
            await addDoc(collection(db,"sections"),{
                name:name
            });

            console.log("done");
            document.querySelector("#creatSection").reset();

            //////////////////////////////
            const doneAdd = document.createElement("div");
            doneAdd.classList.add("goode");
            doneAdd.textContent = "تمت إضافة الصنف بنجاح";
            errorStyle.appendChild(doneAdd);
            //////////////////////////////

            loding.style.display = "none";

        } catch (error) {
            myError.push("عذرا حدث خطاء الرجاء المحاولة مرة اخرى");
        }

    } else {
        
        myError.forEach((er) => {

            const myBug = document.createElement("div");
            myBug.classList.add("error");
            myBug.textContent = er;

            errorStyle.appendChild(myBug);
            //console.log(er);
        });
        
        myError = [];
    }
    
});