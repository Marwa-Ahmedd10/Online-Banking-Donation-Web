function load () {
    wrong();
    document.getElementById( "name" ).focus();
}
function wrong () {
    document.getElementById( "signupbtn" ).disabled = true;
    document.getElementById( "signupbtn" ).style.opacity = "0.5";
    document.getElementById( "tnc" ).disabled = true;
    document.getElementById( "tnc" ).checked = false;

}
function right () {
    document.getElementById( "result" ).innerHTML = "";
}
function validUserName () {
    var username = document.getElementById( "username" ).value;
    if ( /\s/.test( username ) )
    {
        wrong();
        document.getElementById( "result" ).innerHTML = "User name must not contain any space.";
        document.getElementById( "username" ).focus();
        return false;
    }
    else
    {
        right();
        return true;
    }
}

function validPassword () {
    var pass = document.getElementById( "password" ).value;
    if ( pass.length < 6 )
    {
        wrong();
        document.getElementById( "result" ).innerHTML = "Password should contain atleast 6 characters.";
        document.getElementById( "password" ).focus();
        document.getElementById( "password" ).style.border = "2px solid red";
        return false;
    }
    else if ( pass.length >= 6 )
    {
        if ( /(?=.*[\d])(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*])[\w!@#$%^&*]{8,}$/.test( pass ) == false )
        {
            wrong();
            document.getElementById( "result" ).innerHTML = "Password should contain Uppercase, lowercase, and numeric charcaters. ";
            return false;
        }
        else
        {
            right();
            document.getElementById( "password" ).style.border = "none";
            return true;
        }
    }
}

function cnfrmPass () {
    var pass1 = document.getElementById( "password" ).value;
    var pass2 = document.getElementById( "confirmPassword" ).value;
    if ( pass1 != pass2 )
    {
        wrong();
        document.getElementById( "result" ).innerHTML = "Confirm Password must be same as the Password.";
        document.getElementById( "confirmPassword" ).focus();
        document.getElementById( "confirmPassword" ).blur();
        return false;
    }
    else
    {
        right();
        if ( validUserName() && validPassword() )
        {
            document.getElementById( "tnc" ).disabled = false;
            return true;
        }
        else
        {
            document.getElementById( "result" ).innerHTML = "There is something wrong in the form.";
            document.getElementById( "tnc" ).checked = false;
            return false;
        }
    }
}
function validForm () {
    if ( cnfrmPass() )
    {
        if ( document.getElementById( "tnc" ).checked == false )
        {
            document.getElementById( "tnc" ).disabled = false;
            document.getElementById( "signupbtn" ).disabled = true;
            document.getElementById( "signupbtn" ).style.opacity = "0.5";
            document.getElementById( "tnc" ).focus();
            return false;
        }
        else
        {
            document.getElementById( "signupbtn" ).style.opacity = "1";
            document.getElementById( "signupbtn" ).disabled = false;
            return true;
        }
    }
    else
    {
        wrong();
    }
}
function validnationalid() {
    var ne = document.getElementById("nationalid").value;
    if (ne.length < 14 || ne.length > 14) {
        wrong();
        document.getElementById("result").innerHTML = "national id should contain 14 numeric characters.";
        document.getElementById("nationalid").focus();
        document.getElementById("nationalid").style.border = "2px solid red";
        return false;
    }
    else if (ne.length == 14) {
        if (/^[0-9]{14}$/.test(ne) == false) {
            wrong();
            document.getElementById("result").innerHTML = "national id should contain numeric charcaters only. ";
            return false;
        }
        else {
            right();
            document.getElementById("natioanlid").style.border = "none";
            return true;
        }
    }
}
function validPhoneNumber() {
    var re = document.getElementById("phonenumber").value;
    if (re.length < 11 || re.length>11) {
        wrong();
        document.getElementById("result").innerHTML = "phone number should contain 11 numeric characters.";
        document.getElementById("phonenumber").focus();
        document.getElementById("phonenumber").style.border = "2px solid red";
        return false;
    }
    else if (re.length == 11) {
        if ( /^[0-9]{11}$/.test(re) == false) {
            wrong();
            document.getElementById("result").innerHTML = "Phone number should contain numeric charcaters only. ";
            return false;
        }
        else { 
            right();
            document.getElementById("phonenumber").style.border = "none";
            return true;
        }
    }
}
function goto () {
    document.getElementById( "signupbtn" ).style.borderStyle = "inset";
    window.location.replace( "home.html" );
    return true;
}
