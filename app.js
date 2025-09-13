var engMarks = +prompt("Enter your English Marks");
var mathMarks = +prompt("Enter your Maths  Marks");
var sindhiMarks = +prompt("Enter your Sindhi Marks");
var urduMarks = +prompt("Enter your Urdu Marks");
var computerMarks = +prompt("Enter your Computer Marks");

var obtainedMarks = engMarks + mathMarks + sindhiMarks + urduMarks + computerMarks;

var percentage = (obtainedMarks/850) * 100;




if(percentage >= 80 && percentage < 100){
    alert("Your Grade is A1");
}else if(percentage >= 70 && percentage <= 79){
    alert("Your Grade is A")
}else if(percentage >= 60 && percentage <= 69){
    alert("Your Grade is B")
}else if(percentage >= 50 && percentage <= 59){
    alert("Your Grade is C")
}else if(percentage >= 40 && percentage <= 49){
    alert("Your Grade is D")
}else if(percentage > 100){
    alert("Please check your marks again")
}else if(obtainedMarks < 0){
    alert("Type your marks correctly")
}else if(typeof(obtainedMarks = NaN)){
    alert("Please type numbers only")
}
else{
    alert("You are fail");
}