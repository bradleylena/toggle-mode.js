const body = document.getElementById("html");
function light() {
  body.style.backgroundColor = "white";
  body.style.color = "black";
  body.style.transition = "all 1s ease";
}
function dark() {
  body.style.backgroundColor = "black";
  body.style.color = "white";
  body.style.transition = "all 1s ease";
}
