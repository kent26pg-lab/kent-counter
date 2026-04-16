let count = 0;
let highestCount = 0;
let lowestCount = 0;

const value = document.querySelector("#value");
const highestDisplay = document.querySelector("#highest");
const lowestDisplay = document.querySelector("#lowest");
const btns = document.querySelectorAll(".btn");

btns.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    const styles = e.currentTarget.classList;

    if (styles.contains("decrease")) {
      count--;
    } else if (styles.contains("increase")) {
      count++;
    } else {
      count = 0;
    }

    if (count > highestCount) {
      highestCount = count;
      highestDisplay.textContent = highestCount;
    }

    if (count < lowestCount) {
      lowestCount = count;
      lowestDisplay.textContent = lowestCount;
    }

    if (count > 0) {
      value.className = "green";
    } else if (count < 0) {
      value.className = "red";
    } else {
      value.className = "black";
    }

    value.textContent = count;
    
    console.log("Current count:", count);
    console.log("High score:", highestCount);
    console.log("Low score:", lowestCount);
  });
});