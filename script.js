const map = document.getElementById("map");


let markers = [];



const gtaMap = {

minX:-4000,
maxX:4500,

minY:-4500,
maxY:8000

};





function convertCoords(x,y){


let mapX =
((x-gtaMap.minX) /
(gtaMap.maxX-gtaMap.minX))*100;



let mapY =
100 -
((y-gtaMap.minY) /
(gtaMap.maxY-gtaMap.minY))*100;



return {

x:mapX,
y:mapY

};


}





function drawMarkers(){


document.querySelectorAll(".marker")
.forEach(m=>m.remove());



markers.forEach(marker=>{


let pos =
convertCoords(
marker.x,
marker.y
);



let element =
document.createElement("div");



element.className="marker";



element.style.left =
pos.x+"%";


element.style.top =
pos.y+"%";



element.title =
`${marker.name}

X: ${marker.x}
Y: ${marker.y}
Z: ${marker.z}`;



map.appendChild(element);



});


}





function addMarker(){


let name =
document.getElementById("markerName").value;


let input =
document.getElementById("coords").value;



let numbers =
input.match(/-?\d+(\.\d+)?/g);



if(!numbers || numbers.length < 3){

alert("Invalid vec3");

return;

}



let marker={

name:name || "Unnamed",

x:Number(numbers[0]),

y:Number(numbers[1]),

z:Number(numbers[2])

};



markers.push(marker);



drawMarkers();



}




function exportMarkers(){


let data =
JSON.stringify(
markers,
null,
4
);



let file =
new Blob(
[data],
{type:"application/json"}
);



let url =
URL.createObjectURL(file);



let link =
document.createElement("a");

link.href=url;

link.download="markers.json";

link.click();


}




// Load existing markers.json


fetch("markers.json")

.then(res=>res.json())

.then(data=>{


markers=data;

drawMarkers();


})

.catch(()=>{

console.log("No markers.json found");

});