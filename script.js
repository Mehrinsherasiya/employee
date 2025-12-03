let employees = [
    { name: "khusi patel",
      designation: "software Engineer",
      code: "EMP101",
      date: "2023-01-12",
      img: "https://www.shutterstock.com/image-photo/confident-smiling-female-employee-260nw-339668693.jpg"
    },

    { name: "raj singh",
      designation: "UI Designer",
      code: "EMP102",
      date: "2023-02-20",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJVP6VKg3yPPzZEp8oY7MfZ6_HxCw5ysP9PA&s"
    },

    { name: "krupali makwana",
      designation: "UX Designer",
      code: "EMP103",
      date: "2023-03-15",
      img: "https://thumb.photo-ac.com/de/de9f22a44c65874c74c70af1cee1ff33_t.jpeg"
    },

    { name: "raj Joshi",
      designation: "HR Manager",
      code: "EMP104",
      date: "2023-04-10",
      img: "https://i.pravatar.cc/150?img=12"
    },

    { name: "sunil maheta",
      designation: "software developer",
      code: "EMP105",
      date: "2023-05-05",
      img: "https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=612x612&w=0&k=20&c=buXwOYjA_tjt2O3-kcSKqkTp2lxKWJJ_Ttx2PhYe3VM="
    },

    { name: "aaditi pandiya",
      designation: "engineer",
      code: "EMP106",
      date: "2020-06-12",
      img: "https://png.pngtree.com/png-clipart/20250101/original/pngtree-a-smiling-female-employee-posing-png-image_18496452.png"
    },

    { name: "shera shah",
      designation: "developer",
      code: "EMP107",
      date: "2022-02-05",
      img: "https://www.shutterstock.com/image-photo/young-fun-employee-business-man-260nw-2345360905.jpg"
    },

    { name: "raj singh",
      designation: "UI Designer",
      code: "EMP108",
      date: "2021-10-01",
      img: "https://img.freepik.com/premium-photo/business-executives-standing-with-arms-crossed-office_13339-385899.jpg?semt=ais_hybrid&w=740&q=80"
    },

    { name: "janvi rathod",
      designation: "software developer",
      code: "EMP109",
      date: "2023-05-11",
      img: "https://plus.unsplash.com/premium_photo-1661369552719-ce7d09f70264?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8b2ZmaWNlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D"
    },

    { name: "shivangi jadhav",
      designation: "managaer",
      code: "EMP110",
      date: "2019-9-06",
      img: "https://static.vecteezy.com/system/resources/thumbnails/005/208/456/small/smile-sexy-modern-woman-with-glasses-in-shirt-isolated-on-white-background-copy-space-free-photo.JPG"
    },
];

let selectedIndex = null;


// LOAD EMPLOYEES
function loadEmployees(list = employees) {
    const box = document.getElementById("employeeList");
    box.innerHTML = "";

    list.forEach((emp, i) => {
        box.innerHTML += `
            <div class="card" onclick="openModal(${i})">
                <img src="${emp.img}">
                <h3>${emp.name}</h3>
                <p>${emp.designation}</p>
                <p>Code: ${emp.code}</p>
            </div>
        `;
    });
}
loadEmployees();


// SEARCH
function searchEmployee() {
    let q = document.getElementById("searchBox").value.toLowerCase();

    let result = employees.filter(emp =>
        emp.name.toLowerCase().includes(q) ||
        emp.designation.toLowerCase().includes(q) ||
        emp.code.toLowerCase().includes(q)
    );

    loadEmployees(result);
}


// OPEN DETAILS MODAL
function openModal(i) {
    selectedIndex = i;

    let emp = employees[i];

    document.getElementById("mName").innerText = emp.name;
    document.getElementById("mDesignation").innerText = emp.designation;
    document.getElementById("mCode").innerText = emp.code;
    document.getElementById("mDate").innerText = emp.date;
    document.getElementById("mImage").src = emp.img;

    document.getElementById("employeeModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("employeeModal").style.display = "none";
}


// EDIT EMPLOYEE
function openEditForm() {
    let emp = employees[selectedIndex];

    document.getElementById("formTitle").innerText = "Edit Employee";

    document.getElementById("fName").value = emp.name;
    document.getElementById("fDesig").value = emp.designation;
    document.getElementById("fCode").value = emp.code;
    document.getElementById("fDate").value = emp.date;
    document.getElementById("fImg").value = emp.img;

    document.getElementById("formModal").style.display = "flex";
}


// ADD EMPLOYEE
function addEmployee() {
    selectedIndex = null;

    document.getElementById("formTitle").innerText = "Add Employee";

    document.getElementById("fName").value = "";
    document.getElementById("fDesig").value = "";
    document.getElementById("fCode").value = "";
    document.getElementById("fDate").value = "";
    

    document.getElementById("formModal").style.display = "flex";
}


// SAVE EMPLOYEE (ADD OR UPDATE)
function saveEmployee() {
    let empData = {
        name: document.getElementById("fName").value,
        designation: document.getElementById("fDesig").value,
        code: document.getElementById("fCode").value,
        date: document.getElementById("fDate").value,
        img: document.getElementById("fImg").value
    };

    if (selectedIndex === null) {
        employees.push(empData);  // ADD
    } else {
        employees[selectedIndex] = empData;  // UPDATE
    }

    loadEmployees();
    closeForm();
    closeModal();
}


// DELETE EMPLOYEE
function deleteEmployee() {
    if (confirm("Are you sure?")) {
        employees.splice(selectedIndex, 1);
        loadEmployees();
        closeModal();
    }
}


// CLOSE FORM
function closeForm() {
    document.getElementById("formModal").style.display = "none";
}
