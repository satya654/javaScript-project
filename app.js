const dobcalculator = document.querySelector('.dob-calculator')
const btn = document.querySelector('.btn')
const finalresult = document.querySelector('.final-result')

btn.addEventListener('click', () => {
    if (dobcalculator.value == "") {
        alert("please Select the date")
    } else {
        // console.log(dobcalculator.value);
        const dob = new Date(dobcalculator.value)
        const dob_year = dob.getFullYear()
        console.log(dob_year);

        // current
        const now = new Date()

        const now_year = now.getFullYear()
        console.log(now_year)

        const age = now_year - dob_year
        
        finalresult.innerHTML= `Your age is ${age}`;

    }

})