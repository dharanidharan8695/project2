
    document.getElementById('buttons').addEventListener("click",function(){
        let Name = document.getElementById('name').value;
        let Mobile = document.getElementById('mobile').value;
        let DateofBirth=document.getElementById('dob').value;
        if (Name == "") {
            alert("Please enter a name");
            return ;
        }
        if(DateofBirth == "") {
            alert("Please enter a Date of Birth");
            return ;
    }
    if (Mobile == "") {
            alert("Please enter a Mobile number");
            return ;
        }
        alert("Form Submitted successfuly");
        document.getElementById("forms").reset;
});

// function checkName(){
//     let Name=document.getElementById('name').value;
//     let Length=Name.length;
//     if()
// }

// for(let i=0;i<=5;i++){
//     document.writeln("Mission Accomplished ",i);
// }