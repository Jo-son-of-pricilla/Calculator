function appendToDisplay(value){
    document.getElementById('display').value += value;
}

function cleardisplay(){
    document.getElementById('display').value = '';
}

function calculate(){
  try{
    const result = eval(document.getElementById('display').value);
    document.getElementById('display').value = result;
  }
  catch{
    document.getElementById('display').value = 'error';
  }
}