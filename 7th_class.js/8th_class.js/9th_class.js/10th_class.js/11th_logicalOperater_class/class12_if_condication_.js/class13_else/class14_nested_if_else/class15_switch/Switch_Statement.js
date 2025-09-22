// const dayNameNumber = parseInt (prompt('Enter a Days Number  '))
// if (dayNameNumber === 1){
//  console.log(`${dayNameNumber} Is is Sunday Today`);
// }else if (dayNameNumber === 2  ){  
//     console.log(`${dayNameNumber} IS is Monday Today `);
// } else  if (dayNameNumber === 3 ){
//    console.log(`${dayNameNumber} IS is Tudesday Today `);
// }  else if (dayNameNumber === 4 ){
//     console.log(`${dayNameNumber} IS is wednesday Today `);
// } else if (dayNameNumber === 5 ){
//     console.log(`${dayNameNumber} IS is Thuesday Today `);
// }else if (dayNameNumber === 6 ){
//     console.log(`${dayNameNumber} IS is Friday Today `);
// } else if (dayNameNumber === 7) {
//     console.log(`${dayNameNumber} IS is Saturday Today `);
// } else if ( dayNameNumber <= 0){
//     console.log('Enter a valid day');
// } else if (dayNameNumber >= 8 &&  dayNameNumber <= 100000 ){
//     console.log( 'Not Exits Days Valid Days Only days 1 to 7 ');
// } else {
//     console.log( 'Inter a valid days Number');
// }



// debugger
// switch (dayNameNumber) {
//     case  1 :
//      console.log(`${dayNameNumber} Is is Sunday Today`);
//      break     
//     case (2) :
//     console.log(`${dayNameNumber} Is is Monday Today`);    
//      break
//     case 3 : 
//     console.log(`${dayNameNumber} Is is  Tuesday  Today`);
//     case 4 : 
//     break
//     console.log(`${dayNameNumber} Is is wednesday Today`);
//     break
//     case 5 :
//    console.log(`${dayNameNumber} Is is  Thuesday Today`);
//    break
//    case 6 : 
//    console.log(`${dayNameNumber} Is is Firday Today`);
//     break
//    case 7 : 
//    console.log(`${dayNameNumber} Is is Saturday Today`);
//    break
//    default :
//    console.log('Enter a valid number for not exists days only 1 to 7');
// }  
 
//  switch (true) {
//     case   dayNameNumber === 2:
//         console . log (`Your  collage student ${dayNameNumber} ` )
//         break
//      default:        {
//         console .  log  ( 'Enter a valid ')
//         }
//  }


// let  username  = prompt( ' Enter  a  your  Name ') 
// let  userage  =   +prompt  (' Enter  a  your  age'  )  

 
// if (username){
//     console.log('your name ', username );
// }  
// if  (userage >=1   && userage <= 4  ){
//    console.log( `Your kid age  ${userage}` );
// } else if (userage >= 5 && userage <= 17 ){
//   console.log(` your school student ${userage}`);   
// }else if ( userage  >= 18 && userage <=  20 ) {
// console.log( userage ,  'your age collage student '  );
// }else if ( userage >=  24 && userage<= 50 )  {
//    console.log(` your age working${userage}`);
// }else if ( userage >=  51 && userage<= 110 )  {
//   console.log(` your age working expire${userage}`);
// }else if ( userage >=  111 && userage<= 200 )  {
// console.log(` your age death${userage}`);
// } else if (  userage < -0 )  {
//     console.log(`Enter a number Current number  ${userage}`);
    
// }else {
//     console.log('Enter a valid number ');
// }
// debugger
// if (username) {
//     console.log(`Your name ${username}` );
//     }
// switch (true){
//     case  (userage >=1   && userage <= 4  ):{
//     console.log( `Your kid age  ${userage}` );
//     }
//     break
//     case  ( userage  >= 18 && userage <=  20 ) :{
//     console.log(` your school student ${userage}`);
//     } break
//     case ( userage >=  24 && userage<= 50 ) :{
//      console.log(` your age working${userage}`);
//     } break
//     case ( userage >=  51 && userage<= 110 ) : {
//       console.log(` your age working expire${userage}`);
//     } break
//     case ( userage >=  111 && userage<= 200 ):{
//     console.log(` your age death${userage}`);
//     } break
//     case (  userage < -0 ):{
//     console.log(`Enter a number Current number  ${userage}`);
//     }break
//     default: {
//            console.log('Enter a valid number ');
//     }    
    
// }
const grate  = prompt('Enter a your Name Check your result ')
debugger
switch (grate ) {
    case 'Owais'.toLowerCase() : {
        console.log( 'Your school result A garte Percentage %80 ' );
    }
    break
     case 'Atif' : {
        console.log( 'Your school result b garte Percentage %70 ' );
    }
    break
     case 'qadeer' : {
        console.log( 'Your school result C garte Percentage %60   ' );
    }
    break
     case 'Fahad' : {
        console.log( 'Your school result D garte Percentage %50   ' );
    }
    break
     case 'Ali' : {
        console.log( 'Your school result E garte  Pass  ' );
    }
    break
     case 'Hamza' : {
        console.log( 'Your school result Your failed not Percentage   ' );
    }
    break
     default:{
        console.log('Enter vaild name not exits name not exits ');
     }    
}
