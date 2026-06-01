function addingMovie(){

  
      
    let movieName = document.getElementById("nameOfMovie").value ;
    let movieRating = document.getElementById("ratingOfMovie").value ;
    let movieUrl = document.getElementById("urlOfMovie").value ;
    let movieGenre = document.getElementById("movieGenre").value 
  

if(movieName === ""){
    alert("Invalid Enter Name of Movie")
    return;
}

if(movieRating === ""){
alert("Invalid Enter Rating")
return;

}

if(movieRating < 1 || movieRating > 10){
    alert("Rating must be between 1 and 10")
    return;
}

if(movieUrl === ""){
alert("Invalid Enter Url")
return;

}

let tbody = document.getElementById("tableOfMovies");


let movies = JSON.parse(localStorage.getItem("movies")) || []
tbody.innerHTML += `

<tr>
<td>${movieName}</td>
<td>${movieGenre}</td>
<td style = "color : ${movieRating <= 4 ? 'red' : movieRating >=5 && movieRating <=7 ? 'orange':  movieRating >=8 ? 'green': ''}">${movieRating} </td>
<td> <img src="${movieUrl}" width="100" height="150"></td>
<td>${new Date()}</td>
<td><button onclick="removeMovie(${movies.length})">Delete</button></td>



</tr>
`; 




movies.push({Name: movieName , Rating: movieRating , Poster : movieUrl , Genre : movieGenre})


let countOfMovies = document.getElementById("countDisplayOfMovies")
let avgOfMovies = document.getElementById("avgOfAllMovies")

let sum = movies.reduce((total, movie) => total + Number(movie.Rating), 0)
let avg = sum / movies.length
countOfMovies.textContent = "Current Movies: " + movies.length
avgOfMovies.textContent = "Average Rating: " + avg

localStorage.setItem("movies",JSON.stringify(movies));

}

function loadMovies(){


let tbody = document.getElementById("tableOfMovies");
let movies = JSON.parse(localStorage.getItem("movies")) || []
let avgOfMovies = document.getElementById("avgOfAllMovies")

tbody.innerHTML = ""
movies.forEach((movie, index) => {

tbody.innerHTML += `
<tr>
<td>${movie.Name}</td>
<td>${movie.Genre}</td>
<td style = "color : ${movie.Rating <= 4 ? 'red' : movie.Rating >=5 && movie.Rating <=7 ? 'orange':  movie.Rating >=8 ? 'green': ''}">${movie.Rating} </td>
<td> <img src="${movie.Poster}" width="100" height="150"></td>
<td>${new Date()}</td>
<td><button onclick="removeMovie(${index})">Delete</button></td>




</tr>
`; 

})


let countOfMovies = document.getElementById("countDisplayOfMovies")

let sum = movies.reduce((total, movie) => total + Number(movie.Rating), 0)
let avg = sum / movies.length
countOfMovies.textContent = "Current Movies: " + movies.length
avgOfMovies.textContent = "Average Rating: " + avg
}

function removeMovie(index){
    let movies = JSON.parse(localStorage.getItem("movies")) || []
    movies.splice(index, 1)
    localStorage.setItem("movies", JSON.stringify(movies))
    loadMovies()
}


loadMovies()
