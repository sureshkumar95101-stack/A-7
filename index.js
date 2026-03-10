function CalculatorGrade(){

   const sub1 = Number(prompt('Enter Subject1 Mark:',0));
   const sub2 = Number(prompt('Enter Subject2 Mark:',0));
   const sub3 = Number(prompt('Enter Subject3 Mark:',0));
   const sub4 = Number(prompt('Enter Subject4 Mark:',0));
   const sub5 = Number(prompt('Enter Subject5 Mark:',0));


   const total = sub1 + sub2 + sub3 + sub4 + sub5;

   const avg = total/5;

   alert(`Total: ${total}`);
   alert(`Avg: ${avg}`);

   alert(`Grade: ${get_Grade(avg)}`)

   }

function reset_form(){

   const marks = document.getElementsByName('mark');
   let mar_value = 0;


   for (let i=0 ; i < marks.length; i++) {
      
    mar_value += Number(marks[i].value);
   }


   const avg = mar_value /5;
   const grade = get_Grade(avg);
   print_Grade(grade);

}

function reset_form(){
   const marks = document.getElementsByName('mark');
   
   for (let i=0 ; i < marks.length; i++) {
     marks[i].value= '';      
   }

   const result = document.getElementById('result');

    result.innerText = '';
    result.style.color ="red";  

}


function get_Grade(avg){
 let grade = 'F';
 if(avg >=90)
 {
    grade = 'A+';

 } else if(avg<=89 && avg>=80)
 {
    grade = 'A';

 } else if (avg<=79 && avg>=70)
 {
   grade = 'B';
    
 } else if (avg<=69 && avg>=60)
 {
    grade ='C';
 } else if (avg<=59 && avg>=50)
 {
    grade ='D';
 }
 else{
    grade = 'F'
 }
 
  return grade;
}

function print_Grade(grade){
 const result = document.getElementById('result')

 switch (grade)
 {
    case 'A+':        
        result.innerText = 'Conguralation!! Grade A+'
        result.style.color ="green"
        break;
    case 'A':        
        result.innerText = 'Conguralation!! Grade A'
        result.style.color ="green"
        break;
    case 'B':        
        result.innerText = 'Good Work!! Grade B'
        result.style.color ="yellow"
        break;
    case 'C':        
        result.innerText = 'Well Tried!! Grade C'
        result.style.color ="yellow"
        break;
    case 'D':        
        result.innerText = 'Need Improvement!! Grade D'
        result.style.color ="orange"
        break;
    case 'F':        
        result.innerText = 'Failed Better Luck Next Time'
        result.style.color ="red"
        break;
    default:
        result.innerText = ''
        result.style.color ="red"
    
 }


}
