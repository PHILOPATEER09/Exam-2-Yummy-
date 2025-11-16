const toggleBtn = document.getElementById("toggleBtn");
const offcanvas = document.getElementById("offcanvasNavbar");

const gallery =document.querySelector('.gallery');
offcanvas.addEventListener("show.bs.offcanvas", () => {
    toggleBtn.innerHTML = "✖";
});

offcanvas.addEventListener("hide.bs.offcanvas", () => {
    toggleBtn.innerHTML = `<span class="navbar-toggler-icon"></span>`;
});

async function getMeals(){
    try{
       
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=a`); 
        
       
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        let data = await response.json();
       displayData(data);
    }
    catch(err){
       
        console.error('An error occurred during API fetch:', err); 
    }
}

getMeals();

// function displayData(data){

// var cartoona="";


// for(var i = 0; i < 20; i++){
//     cartoona += `<div id="card" class="col-md-4 col-lg-3">
//       <img src="${data[i].strMealThumb}" alt="img">
//     </div>`;
//   }




// gallery.innerHTML = `<div class="row h-100">${cartoona}</div>`;
// }



// function displayData(data) {
//     var cartoona = "";

//     for (var i = 0; i < 20; i++) {
//         cartoona += `
//             <div id="card" class="col-md-4 col-lg-3">
//                 <img src="${data[i].strMealThumb}" alt="img" class="img-fluid">
//             </div>
//         `;
//     }

//     gallery.innerHTML = `
//         <div class="row h-100">
//             ${cartoona}
//         </div>
//     `;
// }



function displayData(arr){

    let meals = arr.meals;
    let cartoona = "";

    for(let i = 0; i < meals.length; i++){
        cartoona += `
        <div id="card" class="col-md-4 col-lg-3">
            <img src="${meals[i].strMealThumb}" alt="img" class="img-fluid">
        </div>`;
    }

   gallery.innerHTML = `<div class="row h-100">${cartoona}</div>`;
}








// let rowData = document.getElementById("rowData");
// let searchContainer = document.getElementById("searchContainer");
// let submitBtn;

// $(document).ready(() => {
//     searchByName("").then(() => {
//         $(".loading-screen").fadeOut(500)
//         $("body").css("overflow", "visible")

//     })
// })

// function openSideNav() {
//     $(".side-nav-menu").animate({
//         left: 0
//     }, 500)


//     $(".open-close-icon").removeClass("fa-align-justify");
//     $(".open-close-icon").addClass("fa-x");


//     for (let i = 0; i < 5; i++) {
//         $(".links li").eq(i).animate({
//             top: 0
//         }, (i + 5) * 100)
//     }
// }

// function closeSideNav() {
//     let boxWidth = $(".side-nav-menu .nav-tab").outerWidth()
//     $(".side-nav-menu").animate({
//         left: -boxWidth
//     }, 500)

//     $(".open-close-icon").addClass("fa-align-justify");
//     $(".open-close-icon").removeClass("fa-x");


//     $(".links li").animate({
//         top: 300
//     }, 500)
// }

// closeSideNav()
// $(".side-nav-menu i.open-close-icon").click(() => {
//     if ($(".side-nav-menu").css("left") == "0px") {
//         closeSideNav()
//     } else {
//         openSideNav()
//     }
// })




// function displayMeals(arr) {
//     let cartoona = "";

//     for (let i = 0; i < arr.length; i++) {
//         cartoona += `
//         <div class="col-md-3">
//                 <div onclick="getMealDetails('${arr[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
//                     <img class="w-100" src="${arr[i].strMealThumb}" alt="" srcset="">
//                     <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
//                         <h3>${arr[i].strMeal}</h3>
//                     </div>
//                 </div>
//         </div>
//         `
//     }

//     rowData.innerHTML = cartoona
// }



// async function getCategories() {
//     rowData.innerHTML = ""
//     $(".inner-loading-screen").fadeIn(300)
//     searchContainer.innerHTML = "";

//     let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
//     response = await response.json()

//     displayCategories(response.categories)
//     $(".inner-loading-screen").fadeOut(300)

// }

// function displayCategories(arr) {
//     let cartoona = "";

//     for (let i = 0; i < arr.length; i++) {
//         cartoona += `
//         <div class="col-md-3">
//                 <div onclick="getCategoryMeals('${arr[i].strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
//                     <img class="w-100" src="${arr[i].strCategoryThumb}" alt="" srcset="">
//                     <div class="meal-layer position-absolute text-center text-black p-2">
//                         <h3>${arr[i].strCategory}</h3>
//                         <p>${arr[i].strCategoryDescription.split(" ").slice(0,20).join(" ")}</p>
//                     </div>
//                 </div>
//         </div>
//         `
//     }

//     rowData.innerHTML = cartoona
// }


