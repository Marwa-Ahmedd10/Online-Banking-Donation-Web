function load () {
    wrong();
    document.getElementById( "email" ).value = "";
}
function retEmail () {
    return document.getElementById( "email" ).value;
}
function wrong () {
    document.getElementById( "loginbtn" ).disabled = true;
    document.getElementById( "loginbtn" ).style.opacity = "0.5";
}
function validForm () {
    var email = document.getElementById( "email" ).value;
    var pass = document.getElementById( "password" ).value;
    if ( email.length == 0 )
    {
        if (pass.length < 6)

        {

           document.getElementById( "result" ).innerHTML = "Password must contain more than 6 charcaters.";
           wrong();
           return false;
        }
        else if ( pass.length >= 6 )
        {
           document.getElementById( "loginbtn" ).disabled = false;
           document.getElementById( "result" ).innerHTML = "";
           document.getElementById( "loginbtn" ).style.opacity = "1";
           return true;
        }
        
    }
    else
    {
        if ( pass.length < 6 )
        {
            document.getElementById( "result" ).innerHTML = "Password must contain more than 6 charcaters.";
            wrong();
            return false;
        }
        else if ( pass.length >= 6 )
        {
            document.getElementById( "loginbtn" ).disabled = false;
            document.getElementById( "result" ).innerHTML = "";
            document.getElementById( "loginbtn" ).style.opacity = "1";
            return true;
        }
    }
}

function goto () {
    document.getElementById( "loginbtn" ).style.borderStyle = "inset";
    window.location.replace( "home.html" );
    return true;
}