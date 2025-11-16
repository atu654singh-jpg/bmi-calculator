const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const calcBtn = document.getElementById('calcBtn');
const resetBtn = document.getElementById('resetBtn');
const bmiValue = document.getElementById('bmiValue');
const bmiCategory = document.getElementById('bmiCategory');
const adviceText = document.getElementById('advice');
calcBtn.addEventListener('click', () =>{
const height = parseFloat(heightInput.value);
const weight = parseFloat(weightInput.value);
if (!height || !weight || height <= 0 || weight <=0){
    alert('Please valid height and weight!');
    return;
}
const heightInMeters = height / 100;
const bmi = weight / (heightInMeters * heightInMeters);
const bmiRounded = bmi.toFixed(1);
let category = "";
let advice = "";
if (bmi < 18.5){
    category = "Underweight";
    advice = "Eat more nutritious food and maintain a balanced diet.";
} else if (bmi >= 18.5 && bmi < 25){
    category = "Normal weight";
    advice = "Great! Keep up your healthy lifestyle.";
} else if (bmi > 25 && bmi <30){
    category = "Overweight";
    advice = "Excersice regularly and watch your calorie intake.";
} else {
    category = "obese";
    advice = "Consult a doctor and follow a proper diet and workout plan.";
}
bmiValue.textContent = bmiRounded;
bmiCategory.textContent = category;
adviceText.textContent = advice;
});
resetBtn.addEventListener('click', () =>{
heightInput.value = "";
weightInput.value = "";
bmiValue.textContent = "--";
bmiCategory.textContent = "--";
adviceText.textContent = "--";
});