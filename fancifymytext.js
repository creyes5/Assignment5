function makeBigger() {
    alert("Hello, world!");
    document.getElementById("textInput").style.fontSize = "96pt";
}

function fancifyText() {
    let text = document.getElementById("textInput");

    if (document.getElementById("fancy").checked) {
        alert("FancyShmancy selected!");
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}
function mooText(){
    let textArea = document.getElementById("textInput");
    let text = textArea.ariaValueMax.toUpperCase();
    let sentences = text.split(".");
    for(let i=0; i<sentences.length-1; i++){
        let words = sentences[i].trim().split(" ");
        if(words.length>0){
            words[words.length-1]+="-Moo";
        }
        sentences[i] = words.join(" ");
    }
    textArea.value = sentences.join(".");
}