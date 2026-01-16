let user = document.getElementById('userID');

async function fetchuser(username){
    let responsee = await fetch ( ` https://api.github.com/users/${username}`);
    let result = await responsee.json();

    displayuser(result);

     } 
    
 
 document.getElementById('btn').addEventListener('click' , () => {

    let userId = user.value;
    fetchuser(userId);
  });
  function displayuser(result){
    const{avatar_url, name ,bio,followers,following,public_repos ,html_url } = result 



    if(!avatar_url){ document.getElementById('userprofile').innerHTML = `<h1>User Not Found</h1>`
      return;
    }
    


    document.getElementById('userprofile').innerHTML = ` <div class="userinfo">
            <img src=${avatar_url} class="userimage" alt="">
             <div class="userdetail">
            <p class="username">${name}</p>
            <p class="userbio">Full ${bio}</p>
        </div>
        </div>
        <div class="userfollow">
            <div class="follower">
                <div class="repo">
                    <p>Followers</p>
                    <p>${followers}</p>
                </div>
                <div class="repo">
                    <p>Following</p>
                    <p>${following}</p>
                </div>
                <div class="repo">
                    <p>Repo</p>
                    <p>${public_repos}</p>
                </div>
            </div>
            <a href=${html_url} target = '_blank' class="visitprof"> 
        
            <div class="visitprof">
                
                Visit profile</div>

                </a>
        </div>
       `;
  }