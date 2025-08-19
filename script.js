// find max between two numbers

const form1 = document.getElementById("max");
form1.addEventListener("submit", function(event){
    event.preventDefault();
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const error = document.getElementById("error-max");
    const result = document.getElementById("result-max");
    
    // to check the input box is empty
    if(isNaN(num1) || isNaN(num2)){
        result.innerHTML = "";
        error.innerHTML = "Enter a valid number!";
        return;
    }
    let max;
    if(num1 > num2){
        max = num1;
    }
    else{
        max = num2;
    }
    error.innerHTML = "";
    result.innerHTML = `Maximum Number: ${max}`;
})

// reverse a string


const form2 = document.getElementById("reverse");
form2.addEventListener("submit", function(event){
    event.preventDefault();
    const str = document.getElementById("str").value;
    const error = document.getElementById("error-rev");
    const result = document.getElementById("result-rev");
    if(str === ""){
        result.innerHTML = "";
        error.innerHTML = "Please enter the text!!";
        return;
    }
    let rev = "";
    for(let i=str.length-1; i>=0; i--){
        rev += str[i];
    }
    error.innerHTML = "";
    result.innerHTML = `Reversed String:<br> ${rev}`;

})

//find the longest word


const form3 = document.getElementById("find-largest-word");
form3.addEventListener("submit", function(event){
    event.preventDefault();
    const word = document.getElementById("word").value;
    const error = document.getElementById("error-longest-word");
    const result = document.getElementById("result-longest-word");
    if(word === ""){
        result.innerHTML = "";
        error.innerHTML = "Please enter the words!";
        return;
    }
    const word_array = word.split(',').map(word => word.trim());
    // console.log(word_array);
    // for(let i=0; i<word_array.length; i++){
    //     let l = word_array[i].length;
    //     console.log(l);
    // }
    let largest = "";
    for(let i=0; i<word_array.length; i++){
        if(word_array[i].length > largest.length){
            largest = word_array[i];
        }
    }
    error.innerHTML  = "";
    result.innerHTML = `Largest Words: ${largest}`;

})

// cookies


function save_details(event){
    event.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phonenum").value;
    const error = document.getElementById("error-cookies");
    const result = document.getElementById("result-cookies");
    
    error.innerHTML = "";
    result.innerHTML = "";

    if(name === "" || phone === ""){
        error.innerHTML = "Please enter the Name and Number!";
        return;
    }
    if(phone.length != 10){
        error.innerHTML = "Phone number must contains 10 digit!";
        return;
    }

    document.cookie = "name=" +encodeURIComponent(name);
    document.cookie = "phone=" +encodeURIComponent(phone);

    // document.getElementById("header-name").innerHTML = name;
    // document.getElementById("footer-phone").innerHTML = phone;
    error.innerHTML = "";
    console.log("success");
    console.log(document.cookie);
    result.innerHTML = "Data Saved!";
    
}

function load_details(){
    const cookies = document.cookie.split(";");
    cookies.forEach(cookie => {
        const [key, value] = cookie.trim().split("=");

        if(key === "name"){
            document.getElementById("header-name").innerHTML = decodeURIComponent(value);
        }
        if(key == "phone"){
            document.getElementById("footer-phone").innerHTML = decodeURIComponent(value);
        }
    });
}
document.getElementById("cookies").addEventListener("submit", save_details);
window.onload = load_details;

