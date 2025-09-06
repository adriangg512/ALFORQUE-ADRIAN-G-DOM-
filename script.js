window.onload = function() {
  document.getElementById("btnchange").onclick = function() {
    document.getElementById("myText").innerText = "ALA WALA BALO";
  };

  document.getElementById("btnadd").onclick = function() {
    let myList = document.getElementById("myList");
    let li = myList.querySelector("li");

    if (!li) {
      li = document.createElement("li");
      li.innerText = "";
      myList.appendChild(li);
    } else {
      li.innerText = li.innerText === "I MISS HER" ? "I LOVE HER" : "ICE CANDY SOAP";
    }
  };

  document.getElementById("btremove").onclick = function() {
    let myList = document.getElementById("myList");
    if (myList) {
      myList.innerHTML = "";
    }
  };
};