const prompt = require("prompt-sync")()
const fs = require("fs")

function loadQuestions() {
    try {
        const data = fs.readFilesSync("questions.json", "utf8")
        const questions = JSON.parse(data).questions // tales string, uses json.parse to convert to js object
        return questions
    } // attempt to run 
    catch {e} {
        console.log("Error: ", e)
        return []
    } // handle the error
}

function getRandomQuestions(questions, numQuestions) {
    if (numQuestions > questions.length) {
        numquestions = questions.length
    }
    const shuffled = questions.sort((a, b) => {
        return 0.5 - Math.random();
    })
    return shuffled.slice(0, numQuestions) // slice gives a portion of the array
}

function askQuestion(question) {
    console.log(question.question)
    for (let i = 0; i < question.options.length; i++) {
        const option = question.options[i]
        console.log('$(i+1). ${option}')
    }

}

const questions = loadQuestions()
console.log(questions)

// unfinished

