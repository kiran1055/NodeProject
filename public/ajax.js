let searchDept=(str)=>{

  let xhttp=new XMLHttpRequest();
  
  xhttp.onreadystatechange=function(){
     if(this.readyState==4 && this.status==200){
        let jsonObj=JSON.parse(this.responseText);
        let tableBody=document.getElementById("tblBody");
        tableBody.innerHTML="";
        jsonObj.forEach((element,index) => {
            let row=document.createElement("tr");
            let col=document.createElement("td");
            col.innerHTML=(index+1);
            row.appendChild(col);
            col=document.createElement("td");
            col.innerHTML=element.deptname;
            row.append(col);
            col=document.createElement("td");
            col.innerHTML= "<a href=''>DELETE</a>";
            row.appendChild(col);
            col=document.createElement("td");
            col.innerHTML="<a href = ''>UPDATE</a>";
            row.appendChild(col);
            
            tableBody.appendChild(row);
        });
     }
  };
  xhttp.open("get","/searchDeptByName?dn="+str,true);
  xhttp.send();
}

let checkEmailExistance=(str)=>{
   let xhttp= new XMLHttpRequest();
   xhttp.onreadystatechange=function(){
      if(this.readyState==4 && this.status==200){
        if(this.responseText.length>0){
         document.getElementById("labelMsg").innerHTML=this.responseText;
         document.getElementById("uemail").focus();
        }
        else{
         document.getElementById("labelMsg").innerHTML="";
        }
      };

   };
   xhttp.open("get","/searchEmail?e="+str,true);
   xhttp.send();
}

let getEmployeeByDeptId=()=>{
   let deptId=parseInt(document.getElementById("did").value);
   let xhttp=new XMLHttpRequest();
   xhttp.onreadystatechange=function(){
     if(this.readyState==4 && this.status==200){
      let jsonArr=JSON.parse(this.responseText);
      document.getElementById("tblBody").innerHTML="";
      let tableBody=document.getElementById("tblBody");
          let str="";
         for(let i=0;i<jsonArr.length;i++){
            str=str+"<tr>";
            str=str+"<td>"+jsonArr[i].name+"</td>";
            str=str+"<td>"+jsonArr[i].email+"</td>";
            str=str+"<td>"+jsonArr[i].contact+"</td>";
            str=str+"<td><img src='/images/"+jsonArr[i].photo+"' width='100px' height='100px'alt='no image found'/></td>";
            str=str+"<td>"+jsonArr[i].deptname+"</td>"; 
           }
               tableBody.innerHTML=str;

     }
   };
   xhttp.open("get","/getEmpByDeptId?deptId="+deptId,true);
   xhttp.send();
}