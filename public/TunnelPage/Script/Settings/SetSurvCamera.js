import { Selectable3D } from "../Behavior/Selectable3D.js";
import { Sel3DIcon } from "../Behavior/Sel3DIcon.js";
import { onPickMesh, onMouseEnterMesh} from "../InputOperation/MouseOperation.js";

const listSurvCam = [];

function setSurvCam(node, id, showName){
    const sel3D = new Selectable3D(id, showName, gVar.layerSelected, gVar.layerHovered);
    node.addBehavior(sel3D);
    gVar.listSel3D.push(sel3D);

    const sel3DIcon = new Sel3DIcon(gVar.containerSel3DIcon, sel3D, "template_SurvCamIcon", gVar.hardwareScalingLevel);
    sel3DIcon.setImg("Icon/SurvCam.png","Icon/Handle_BlueGradient.png");
    node.addBehavior(sel3DIcon);

    sel3DIcon.onClick.add(onPickMesh);
    sel3DIcon.onMouseEnter.add(onMouseEnterMesh);
    sel3DIcon.onMouseLeave.add(()=>{onMouseEnterMesh(null);});

    if(!listSurvCam.includes(sel3D)){
        listSurvCam.push(sel3D);
    }
}

function addSurvCam(json){
    const survCamInfo = JSON.parse(json);
    if(survCamInfo)addSurvCamByObj(survCamInfo);
}

function addSurvCamByObj(survCamInfo){
    const node = new BABYLON.TransformNode("node", gVar.scene);
    const p = survCamInfo.position;
    node.setAbsolutePosition(new BABYLON.Vector3(p.x, p.y, p.z));
    setSurvCam(node, survCamInfo.id, survCamInfo.showName);
}

function removeSurvCam(id){
    for(let i = 0; i < listSurvCam.length; i++){
        const survCam = listSurvCam[i];
        if(survCam.id == id){
            survCam.target.dispose();
            console.log("delete SurvCam with id " + id +" succeed!");
            return;
        };
    }
    console.log("can not find SurvCam with id " + id + ",delete failed!");
}

function setSurvCams(json){
    const listSurvCamInfo = JSON.parse(json);
    if(listSurvCamInfo){
        clearSurvCam();
        listSurvCamInfo.forEach((info)=>{ addSurvCamByObj(info); });
    }else{
        console.log("listSurvCamInfo is not invalid.");
    }
}

function clearSurvCam(){
    listSurvCam.forEach((survCam)=>{survCam.target.dispose();});
    listSurvCam.length = 0;
}

function setSurvCamShowName(id, showName){
    for(let i = 0;i < listSurvCam.length; i++){
        const survCam = listSurvCam[i];
        if(survCam.id == id){
            survCam.setShowName(showName);
            console.log("set SurvCam showName with id " + id + " succeed!");
            return;
        };
    }
    console.log("can not find SurvCam with id " + id + ",set showName failed!");
}

function setSurvCamPosition(id, json){
    const position = JSON.parse(json);
    for(let i = 0; i < listSurvCam.length; i++){
        const survCam = listSurvCam[i];
        if(survCam.id == id){
            survCam.target.setAbsolutePosition (new BABYLON.Vector3(position.x, position.y, position.z));
            console.log("set SurvCam position with id " + id + " succeed!");
            return;
        };
    }
    console.log("can not find SurvCam with id " + id + ",set position failed!");
}

function showSurvCamInfo(){
    const infos =[];
    listSurvCam.forEach((sel3D)=>{
        const info = {};
        info.id = sel3D.id;
        info.showName = sel3D.showName;
        const p = sel3D.target.getAbsolutePosition();
        info.position = {"x":p.x,"y":p.y,"z":p.z};
        infos.push(info);
    });
    console.log(infos);
}

export {addSurvCam, removeSurvCam, setSurvCams, clearSurvCam, setSurvCamShowName, setSurvCamPosition, showSurvCamInfo};