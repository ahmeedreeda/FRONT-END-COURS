const inscriptions=[ {id:10,nom:'Rami',filiere:'DEV'}, 
{id:11,nom:'Kamali',filiere:'DEV'}, 
{id:12,nom:'Fahmi',filiere:'DEV'},
 {id:13,nom:'Chaouki',filiere:'DEV'} 
];
function fcnt(id, nom, filiere){
let autresInscs = [...inscriptions, {id:id,nom:nom,filiere:filiere}];
return autresInscs;
}
let varx = fcnt(14,"hassani", "DW");
console.log(varx);

const months = ['Jan', 'March', 'April', 'June'];
 months.splice(1, 0, 'Feb');
 // inserts at index 1 console.log(months);
 console.log(months);
  // expected output: Array

  let moisSupp = months.splice(4, 2, 'May', 'may1'); 
  // replaces 1 element at index 3 console.log(months);
  console.log(months); 
  console.log(moisSupp); 
  // expected output: Array ["Jan", "Feb", "March", "April", "May"]