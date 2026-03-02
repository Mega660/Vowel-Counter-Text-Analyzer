const checkBtn = document.getElementById("checkBtn");
const textInput = document.getElementById("textInput");
const output = document.getElementById("output");

checkBtn.addEventListener("click", function() {

    const text = textInput.value.toLowerCase();
    let vowelCount = 0;

    for(let i = 0; i < text.length; i++){
        if("aeiou".includes(text[i])){
            vowelCount++;
        }
    }

    if(text === ""){
        output.textContent = "⚠️ Please enter some text.";
        output.style.color = "red";
    }
    else if(vowelCount > 0){
        output.textContent = `✅ This text contains ${vowelCount} vowel(s).`;
        output.style.color = "green";
    }
    else{
        output.textContent = "❌ No vowels found.";
        output.style.color = "red";
    }

});