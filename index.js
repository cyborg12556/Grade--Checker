

document.getElementById('submit').addEventListener('click', checkscore);

function checkscore() {
  const score = parseInt(document.getElementById('score').value);
  const result = document.getElementById('result');
  const grade = document.getElementById('results');
  

  if (score >=75 && score <=100) {
    result.textContent = 'A1';
    grade.textContent = '(Excellent)';
  }
  else if (score >=70 && score <=74) {
    result.textContent = 'B2';
    grade.textContent = '(Very Good)';
  } 
  else if (score >=65 && score <=69) {
    result.textContent = 'B3';
     grade.textContent = '(Good)';
  } 
  else if (score >=60 && score<=64 ){
    result.textContent = 'C4';
     grade.textContent = '(Credit)';
  } 
  else if (score >=55 && score <=59) {
    result.textContent = 'C5';
     grade.textContent = '(Credit)';
  } 
  else if (score >=50 && score <=54) {
    result.textContent = 'C6';
     grade.textContent = '(Credit)';
  } 
  else if (score >=45 && score <=49) {
    result.textContent = 'D7';
     grade.textContent = '(Pass)';
  } 
  else if (score >=40 && score <=44) {
    result.textContent = 'E8';
     grade.textContent = '(Pass)';
  } 
  else if (score <=39 && score >-1) {
    result.textContent = 'F9';
    grade.textContent = '(Fail)'
  } 
  else {
    result.textContent = 'Invalid Score';
  }
}