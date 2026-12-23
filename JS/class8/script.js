myForm = document.getElementById("myForm");

myForm.addEventListener("submit", function(event) {
    event.preventDefault();
    // var formData = new FormData(myForm); 
}) 


department = document.getElementById("department");

department.addEventListener("change", function() {
    var selectedDepartment = department.value;
    var result = document.getElementById("result");
    // var courseSelect = document.getElementById("course");
    result.innerHTML = selectedDepartment; // Clear previous options

})

fName = document.getElementById("fName");

fName.addEventListener("input", function() {
    var textType = document.getElementById("text-type");
    textType.innerHTML = fName.value;
})