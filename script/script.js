

const homeLink = document.getElementById('home');
const topHeader = document.getElementById('topHeader');
// When "Home" menu is clicked
homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    
  // Change top header content
  topHeader.innerHTML = `
     <section class="header">
    
    <div class="navbar" id="topHeader">
        <div class="search-box">
           <a href="">Search Product Category</a>
            <a href=""><i class="fa-solid fa-magnifying-glass"></i></a>
        </div>
        <br>
        <div class="nav-menu">
            <ul>
                <li><a href="index.html" id="home">Home</a></li>
                <li><a href="shop.html">Shop</a></li>
                <li><a href="categories.html">Categories</a></li>
                <li><a href="blog.html">Blogs</a></li>
                <li><a href="contact.html">Contact Us</a></li>
            </ul>
        </div>
    </div>
     <div class="top-menu">
            <div class="dropdown">
                <button onclick="myFunction()" class="dropbtn">
                    <img src="images/topmenu.png" alt="" width="40">
                </button>

                <div id="myDropdown" class="dropdown-content">
                    <h3>My Accounts</h3>
                    <hr>
                    <a href="personal.html">Personal Information <span><i class="fa-solid fa-arrow-right"></i></span></a>
                    <a href="order.html">My Order <span><i class="fa-solid fa-arrow-right"></i></span></a>
                    <a href="tracking.html">Tracking Order <span><i class="fa-solid fa-arrow-right"></i></span></a>
                    <a href="password.html">Password Manager <span><i class="fa-solid fa-arrow-right"></i></span></a>
                    <a href="logout.html">Logout <span><i class="fa-solid fa-arrow-right"></i></span></a>
                </div>
            </div>

            <div class="top-heart">
                <a href="heart.html"><i class="fa-regular fa-heart"></i></a>
            </div>
            <div class="top-cart">
                <a href="cart.html"><i class="fa-solid fa-cart-shopping"></i></i></a>
            </div>
            <div class="top-bell">
               
                <button id="openPopupBtns"> <i class="fa-regular fa-bell"></i></button>
                
                 <div id="popupOverlayinfo" class="popup-overlayinfo">
                     <div class="popup-contentinfo">
                         <p>Glow Alert! Your favorite skincare is here <br> Discover the secret to radiant, healthy skin
                             our new [product Name]. Packed with nourshing ingredients and <br>
                             dermatogist-approved for daily use, its the perfect addition to your skincare routine.</p>
                       <span class="close-btns" id="closePopupBtns">&times;</span>
                       
                     </div>
                   </div>
 
             </div>
        </div>
  </section>
`;

// // Change background color
// topHeader.style.backgroundColor = "#007bff";
});

/* When the user clicks on the button, 
toggle between hiding and showing the dropdown content */
function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
  }
  
  // Close the dropdown if the user clicks outside of it
  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
      var dropdowns = document.getElementsByClassName("dropdown-content");
      var i;
      for (i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    }
  }


  //single popup bell:
  document.addEventListener('DOMContentLoaded', function() {
    const openPopupBtn = document.getElementById('openPopupBtns');
    const closePopupBtn = document.getElementById('closePopupBtns');
    const popupOverlay = document.getElementById('popupOverlayinfo');
  
    // Open the popup
    openPopupBtn.addEventListener('click', function() {
      popupOverlay.style.display = 'flex'; // Use flex to center content
    });
  
    // Close the popup when 'x' is clicked
    closePopupBtn.addEventListener('click', function() {
      popupOverlay.style.display = 'none';
    });
  
    // Close the popup when clicking outside the content
    popupOverlay.addEventListener('click', function(event) {
      if (event.target === popupOverlay) {
        popupOverlay.style.display = 'none';
      }
    });
  });



//Nested popup:
 // Show main popup
 function openMainPopup() {
  document.getElementById("mainPopup").style.display = "block";
}

// Hide main popup
function closeMainPopup() {
  document.getElementById("mainPopup").style.display = "none";
}

// Show nested popup
function openNestedPopup() {
  document.getElementById("nestedPopup").style.display = "block";
}

// Hide nested popup
function closeNestedPopup() {
  document.getElementById("nestedPopup").style.display = "none";
}

// Close popups if clicked outside
window.onclick = function(event) {
  let main = document.getElementById("mainPopup");
  let nested = document.getElementById("nestedPopup");
  if (event.target == main) main.style.display = "none";
  if (event.target == nested) nested.style.display = "none";
}


//autofill mail and password when click input field:
function fillEmail() {
  document.getElementById("email").value = "amjaann@gmail.com";
}

function fillPassword() {
  document.getElementById("password").value = "mypassword123";
}


//personal information:
// Autofill data
const autofillData = {
  fname: "Amjath",
  lname: "Althaf",
  femail: "amjaan@gmail.com",
  fphone: "787980688",
  gender: "Male"
};

// Add click event listeners for each field
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("click", function() {
    const id = this.id;
    if (autofillData[id]) {
      this.value = autofillData[id];
    }
  });
});



//password:
function fillOldPassword() {
  document.getElementById("oldpassword").value = "mypassword123";
}
function fillNewPassword() {
  document.getElementById("npassword").value = "newpassword123";
}
function fillConfirmPassword() {
  document.getElementById("cpassword").value = "newpassword123";
}


//checkout:
// Predefined autofill data
const autofillDatas = {
  firstname: "Amjath",
  lastname: "Althaf",
  country: "India",
  address: "3/277 long street Ravanasamudram, Tirunelveli 627424",
  city: "Tirunelveli",
  state: "Tamilnadu",
  zipcode: "627424",
  email: "amjaan@gmail.com",
  phone: "787980688"
};

// Assign event listeners to each field
for (let key in autofillDatas) {
  document.getElementById(key).addEventListener("click", () => {
      document.getElementById(key).value = autofillDatas[key];
  });
}


