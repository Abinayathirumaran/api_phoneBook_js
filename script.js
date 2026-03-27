const userContainer = document.getElementById("user-container");

async function getUsers() {
    try {
        const response = await fetch("https://fakestoreapi.com/users");

        const users = await response.json();

        document.getElementById("loader").style.display = "none"

        userContainer.innerHTML = "";

        users.forEach(data => {
            // console.log(users);

            const card = `<div class="col-sm-6 col-md-4 col-lg-3">  
            <div class="card shadow-sm h-100 ">
            <div class="bg-light border-bottom d-flex flex-column align-items-center p-2">
             <h3 class="text-center "><i class="bi bi-person-circle fs-1"></i></h3>
            <h5 class="fw-bold fs-6">${data.name.firstname} ${data.name.lastname}</h5>
            <p class="small opacity-75">${data.username}</p>
            </div>
       
         
           <div class="card-body d-flex flex-column gap-2 py-3">
            <!-- email-->
              <div class="d-flex align-items-center gap-2">
                <span class="badge bg-secondary-subtle text-dark rounded-2 p-2"><i class="bi bi-envelope-fill"></i></span>
                <div>
                <div class="text-muted">Email</div>
                <div class="fw-medium small">${data.email}</div>
                </div>
              </div>


              <!-- phone-->
            <div class="d-flex align-items-center gap-2">
                <span class="badge bg-secondary-subtle text-dark rounded-2 p-2"><i class="bi bi-telephone-fill"></i></span>
                <div>
                <div class="text-muted">Phone</div>
                <div class="fw-medium small">${data.phone}</div>
                </div>
              </div>


               <!-- city-->
               <div class="d-flex align-items-center gap-2">
                <span class="badge bg-secondary-subtle text-dark rounded-2 p-2"><i class="bi bi-geo-alt-fill"></i></span>
                <div>
                <div class="text-muted">City</div>
                <div class="fw-medium small">${data.address.city}</div>
                </div>
              </div>
            </div>
            <p class="bg-secondary mb-0 text-light text-center p-1"><small>www.employeedata.com</small></p>
            </div>
            </div>`


            userContainer.innerHTML += card;

        })




    }
    catch (err) {
        document.getElementById("loader").style.display = "none";
        document.getElementById("error-msg").style.display = "block";
    }
}
getUsers() 
