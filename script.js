let joke={
    fetchjoke: function (){
        fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode")
        .then((response)=>{
            if(!response.ok){
                alert("No joke found");
                return;
            }
            else{
                return response.json()
            }
        })

        .then((data)=> this.displayjoke(data))
        .catch((error)=> console.log("error: ",error))

    },
    displayjoke: function(data){
        const question=data.setup;
        const Joke=data.delivery;
        console.log("Question: "+question);
        console.log("Punchline: "+Joke )
    }
}

joke.fetchjoke();