// cookie function

function setCookie(name,value){
    document.cookie = `${name}=${value}`;
}

function getCookie(name){
    let cookieArr = document.cookie.split("; ");
    let target = cookieArr.find(c => c.startsWith(name + "="));
    return target ? target.split("=")[1] : null;
}
