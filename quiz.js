/*
document.addEventListener("DOMContentLoaded", (event) => {
    console.log("DOM HAS FULLY LOADED");

    const button = document.getElementById("submit");

    function checkAnswer(){
        try{

            let correctAnswer = 4;
            let userInput = document.querySelector('[name="quiz"]:checked');
            let userAnswer = userInput.value;
            
            let feedbackDiv = document.getElementById("feedback");

            if (correctAnswer == userAnswer) {
                feedback.textContent = "Correct! Well done";
                //feedbackDiv.style.display = "block";
            } else {
                feedback.textContent = "That is incorrect. Try Again";
            }
        } catch(error){
            console.error(error)
        }
        
    }

    button.addEventListener("click" ,checkAnswer);
    //checkAnswer();

})
*/

document.addEventListener("DOMContentLoaded", (event) => {
    console.log("DOM has loaded successfully");

    const button = document.getElementById("submit");

    function checkAnswer(){

        let correctAnswer = 4;
        let userInput = document.querySelector('[name="quiz"]:checked');
        let userAnswer = userInput.value

        const feedbackDiv = document.getElementById("feedback");
        

        if (correctAnswer == userAnswer){
            feedbackDiv.textContent = "Well Done. I see you genius";
        } else {
            feedbackDiv.textContent = "Gotta exercise that muscle brain sugar.";
        }

        
    }

    button.addEventListener("click", checkAnswer);
})

