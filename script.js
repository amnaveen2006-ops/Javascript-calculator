let tamil  ; tamil = Number(prompt(" Please enter your Tamil subject mark"))
let english ; english = Number(prompt(" Please enter your English subject mark"))
let maths ; maths=Number(prompt(" Please enter your maths subject mark"))
let science ;science=Number(prompt(" Please enter your science subject mark"))
let social ;social=Number(prompt(" Please enter your social subject mark"))

if(tamil<50||english<50||maths<50||science<50||social<50){alert(" Some subject marks are Below 50.\n You have failed.\n Better luck Next time.");}
else{let total ;total= tamil+english+maths+science+social ; let average ;average=total/5;
let grade ;   
if (average>=90){grade="A";}
else if (average>=80){grade="B";}
else if (average >=70){grade="C";}
else{grade="D";}
alert("Total: "+total+"\n Average: "+average+"\n Grade: "+grade+"\n All the best!")}
