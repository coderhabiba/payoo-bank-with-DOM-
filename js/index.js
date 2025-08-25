
function parseValue(id) {
  const value = document.getElementById(id).value;
  const parseValue = parseInt(value);
  return parseValue;
}
// login btn click
document.getElementById('login-btn').addEventListener('click', function (e) {
  e.preventDefault();
  const requiredPhn = 12345678910;
  const requiredPin = 1234;
  const phn = parseValue('phn-number');
  const pin = parseValue('pin');

  if (phn === requiredPhn && pin === requiredPin) {
    window.location.href = "../html/home.html"
  }
  else {
    alert("Invalid Cradentials"); 
  }
});
