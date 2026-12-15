marksOfStduents = [80,70,98,39,53]
namesOfStduents = ["Ali","Ahmed","Khalid","Saleh","Omar"]
console.log(namesOfStduents[0])
console.log(marksOfStduents[3])


namesOfStduents[0] = "Akmal"
marksOfStduents[3] = 99

console.log(namesOfStduents[0])
console.log(marksOfStduents[3])

for (let i = 0; i < namesOfStduents.length; i++) {
    console.log(namesOfStduents[i] + " got " + marksOfStduents[i] + " Marks")
}

