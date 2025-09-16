let apikey = "ec6440d4"
function search(){

   
    let inputTag = document.getElementById("movieInputTag")
    let movieTitle = inputTag.value

     let url = 'http://www.omdbapi.com/?apikey=' +apikey+ '&t=' + movieTitle
     

     let httpRequest = new XMLHttpRequest()
     httpRequest.open("GET" , url)
     httpRequest.responseType = "json"

     httpRequest.onload = function(){
        let movie = httpRequest.response
        console.log(movie)

        let titleTag = document.getElementById("title")
        titleTag.innerHTML = movie.Title
        
        let yearTag = document.getElementById("year")
        yearTag.innerHTML = movie.Year

        let posterTag = document.getElementById("poster")
        posterTag.src = movie.Poster

        let plotTag = document.getElementById("plot")
        plotTag.innerHTML = movie.Plot

        let actorsTag = document.getElementById("actors")
        actorsTag.innerHTML = movie.Actors

     }

     httpRequest.send()
}