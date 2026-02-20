 const dobInput = document.getElementById('dob');
const calculateBtn = document.getElementById('calculateBtn');
const resultContainer = document.getElementById('resultContainer');
const yearsSpan = document.getElementById('years');
const monthsSpan = document.getElementById('months');
const daysSpan = document.getElementById('days');

 calculateBtn.addEventListener('click', calculateAge);

function calculateAge() {
     const dobValue = dobInput.value;

     if (!dobValue) {
        alert("Please select your Date of Birth");
        return;
    }

     const dob = new Date(dobValue);
    const today = new Date();

     if (dob > today) {
        alert("Future date is not allowed!");
        return;
    }

     let birthYear = dob.getFullYear();
    let birthMonth = dob.getMonth(); // 
    let birthDate = dob.getDate();

    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth();
    let currentDate = today.getDate();

     let ageYears = currentYear - birthYear;

     let ageMonths = currentMonth - birthMonth;
 
    let ageDays = currentDate - birthDate;
 
    if (ageDays < 0) {
 
        let daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
        
        ageDays += daysInPrevMonth;  
        ageMonths--; 
    }

    if (ageMonths < 0) {
        ageMonths += 12;
        ageYears--;
    }

    resultContainer.classList.remove('hidden');
    yearsSpan.textContent = ageYears;
    monthsSpan.textContent = ageMonths;
    daysSpan.textContent = ageDays;
}