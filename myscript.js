
function showCourses(){
    
    // alert("These are your courses");

    fetch("http://localhost:8080/courses") // api end point
    
    .then((response) => response.json())
    .then((courses) => {
        const dataTable = document.getElementById("coursetable")

        courses.forEach(course => {
            var row = `<tr>
            <td>${course.courseId}</td>
            <td>${course.courseName}</td>
            <td>${course.trainer}</td>
            <td>${course.duration}</td>
            </tr>`

            dataTable.innerHTML = dataTable.innerHTML+row;

        });
    });
}


function showEnrollStudent(){

    // alert("welcome")

    fetch("https://course-registration-system-backend.onrender.com/courses/enrolled")

    .then((response) => response.json())
    .then((courses) => {
        const dataTable = document.getElementById("enrolltable")

        courses.forEach(course => {
            var row = `<tr>
            <td>${course.name}</td>
            <td>${course.emailId}</td>
            <td>${course.courseName}</td>
            </tr>`

            dataTable.innerHTML = dataTable.innerHTML+row;

        });
    });

}
