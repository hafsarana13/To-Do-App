var myNodeList = document.getElementsByTagName("LI");
for (var i=0; i<myNodeList.length; i++){
  var btn = document.createElement("BUTTON");
  var txt = document.createTextNode("\u2713");
  btn.className = "close";
  btn.appendChild(txt);
  myNodeList[i].appendChild(btn);
}

var close = document.getElementsByClassName("close");
for (var i=0; i<close.length; i++){
  close[i].onclick = function() {
  var div = this.parentElement;
  div.style.display = "none";
}
}

function newElement(){
var li=document.createElement("LI"); 
var inputValue=document.getElementById("myInput").value; 
var t= document.createTextNode(inputValue); 
li.appendChild(t); 
  if (inputValue === "") {
    alert("You have to write something!");
  } else {
    document.getElementById("myUL").appendChild(li);
  }

  document.getElementById("myInput").value = ""; 

  var btn = document.createElement("BUTTON");
  var txt = document.createTextNode("\u2713");
  btn.className = "close";
  btn.appendChild(txt);
  li.appendChild(btn);
  
  for(var i=0; i<close.length; i++){
    close[i].onclick = function() {
      var div = this.parentElement;
      div.style.display = "none";
    }
  }
}