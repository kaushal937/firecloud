function authenticate(){
    let url = '/authenticate_with_creds'

    let userEmail = document.getElementById("email").value
    let userPassword = document.getElementById("password").value

    let payload = {email : userEmail, password : userPassword}

    fetch(url, {
        method : 'POST',
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify(payload)
    }).then((response)=>{
        return response.json()
    }).then((res)=>{
        console.log(res.msg)
        window.location.href = '/'
    })
}