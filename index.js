
require('dotenv').config()
const express= require('express')

const app=express()
const port =4000    

app.get('/',(req,res)=>{
    res.send("Hello World! 2");

})

app.get('/twitter',(req,res)=>{
    res.send('hiteshchaudhary');

})

const gitHubdata={
  "login": "vineet-150",
  "id": 229696077,
  "node_id": "U_kgDODbDiTQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/229696077?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/vineet-150",
  "html_url": "https://github.com/vineet-150",
  "followers_url": "https://api.github.com/users/vineet-150/followers",
  "following_url": "https://api.github.com/users/vineet-150/following{/other_user}",
  "gists_url": "https://api.github.com/users/vineet-150/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/vineet-150/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/vineet-150/subscriptions",
  "organizations_url": "https://api.github.com/users/vineet-150/orgs",
  "repos_url": "https://api.github.com/users/vineet-150/repos",
  "events_url": "https://api.github.com/users/vineet-150/events{/privacy}",
  "received_events_url": "https://api.github.com/users/vineet-150/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 13,
  "public_gists": 0,
  "followers": 4,
  "following": 2,
  "created_at": "2025-09-01T05:49:40Z",
  "updated_at": "2026-02-05T18:48:54Z"
}

app.get('/github',(req,res)=>{
    res.json(gitHubdata);
    
})


app.get('/youtube',(req,res)=>{

    res.send("<h2> Chai aur code </h2>")

})


 

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
