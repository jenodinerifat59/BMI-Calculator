let Height = document.getElementById('Height');
let weight = document.getElementById('weight');
let btn = document.querySelector('button');
let h1 = document.querySelector('h1');


 btn.addEventListener('click', () => {
      let result = weight.value / (Height.value * Height.value);
      let bmi = result.toFixed(2);
      let imgurl = "./BMI-Chart.jpeg";

      if (bmi <= 18.5) {
        h1.innerHTML = `
          Your BMI is ${bmi} <br>
          কম ওজন & উচ্চ পুষ্টিহীনতার ঝুঁকি 
          <br><img src="${imgurl}" class="mx-auto mt-3 w-48 block rounded-lg shadow">
        `;
        h1.style.color = "#9542FF";
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        h1.innerHTML = `
          Your BMI is ${bmi} <br>
          স্বাভাবিক ওজন & স্বাভাবিক ঝুঁকি 
          <br><img src="${imgurl}" class="mx-auto mt-3 w-48 block rounded-lg shadow">
        `;
        h1.style.color = "#4CAF50";
      } else if (bmi >= 25 && bmi <= 29.9) {
        h1.innerHTML = `
          Your BMI is ${bmi} <br>
          অতিরিক্ত ওজন & মাঝারি ঝুঁকি 
          <br><img src="${imgurl}" class="mx-auto mt-3 w-48 block rounded-lg shadow">
        `;
        h1.style.color = "#FFA500";
      } else if (bmi >= 30 && bmi <= 34.9) {
        h1.innerHTML = `
          Your BMI is ${bmi} <br>
          স্থূলতা (প্রথম স্তর) & বাড়তি ঝুঁকি 
          <br><img src="${imgurl}" class="mx-auto mt-3 w-48 block rounded-lg shadow">
        `;
        h1.style.color = "#FD6D30";
      } else if (bmi >= 35 && bmi <= 39.9) {
        h1.innerHTML = `
          Your BMI is ${bmi} <br>
          স্থূলতা (দ্বিতীয় স্তর) & গুরুতর ঝুঁকি 
          <br><img src="${imgurl}" class="mx-auto mt-3 w-48 block rounded-lg shadow">
        `;
        h1.style.color = "#FF305C";
      } else {
        h1.innerHTML = `
          Your BMI is ${bmi} <br>
          মারাত্মক স্থূলতা & অত্যন্ত উচ্চ ঝুঁকি 
          <br><img src="${imgurl}" class="mx-auto mt-3 w-48 block rounded-lg shadow">
        `;
        h1.style.color = "#FF0000";
      }
    });