import { Selectable3D } from "../Behavior/Selectable3D.js";
import { Sel3DIcon } from "../Behavior/Sel3DIcon.js";

let curHovered = null;
let curSelected = null;
let selectedEffects = [];

let clickEnable = false;
let posMouseDown = new BABYLON.Vector2(0, 0);

export function initMouseOperation(scene){

    scene.onPointerDown = function (evt) {
        if (evt.button == 0) {
            clickEnable = true;
            posMouseDown.x = evt.x;
            posMouseDown.y = evt.y;
        }
    }

    scene.onPointerMove = function (evt) {
        var subX = evt.x - posMouseDown.x;
        var subY = evt.y - posMouseDown.y;
        if (subX*subX + subY*subY > 10) {
            clickEnable = false;
        }

        var pickingInfo = scene.pick(evt.x, evt.y);
        if (pickingInfo.hit) {
            var mesh = pickingInfo.pickedMesh;
            onMouseEnterMesh(mesh);
        }
        else {
            onMouseEnterMesh(null);
        }
    }

    scene.onPointerUp = function (evt) {
        if(clickEnable)
        {
            var pickingInfo = scene.pick(evt.x, evt.y);
            onGetPickResult(pickingInfo);
        }
    };
}

export function onMouseEnterMesh(mesh){
	if (mesh) {
		const hovered =  GetBehaviorInParent(mesh, Selectable3D);
		if(curHovered == hovered)return;
		if(curHovered){
			curHovered.setHovered(false);
		}
		curHovered = hovered;
		if(curHovered){
			curHovered.setHovered(true);
			onHovered(curHovered.id);
		}
	}
	else {
		if(curHovered){
			curHovered.setHovered(false);
			curHovered = null;
		}
	}
}

function onGetPickResult(pickingInfo) {
    if(!pickingInfo){
        console.log("pickingInfo is null.");
        return;
    }

	if (pickingInfo.hit) {
		var mesh = pickingInfo.pickedMesh;
		onPickMesh(mesh);
	}
	else {
		onPickMesh(null);
	}

    if(pickingInfo.pickedPoint){
        const p = pickingInfo.pickedPoint;
        const position = {};
        position.x = p.x;
        position.y = p.y;
        position.z = p.z;
        onGetHitLocation(position);
    }
}

export function onPickMesh(mesh){
	if (mesh) {
		var selected = GetBehaviorInParent(mesh, Selectable3D);
		
		selectedEffects.forEach((selectedEffect)=>{selectedEffect.setSelected(false);});
		selectedEffects.length = 0;
		curSelected = selected;
		if(curSelected){
			if(curSelected.id.includes("WinFlow")){
				gVar.listSel3D.forEach((sel3D)=>{
					if(sel3D.showName.includes("WinFlow")){
						sel3D.setSelected(true);
						selectedEffects.push(sel3D);
					}
				});
			}
			else if(curSelected.id.includes("CoalFlow")){
				gVar.listSel3D.forEach((sel3D)=>{
					if(sel3D.showName.includes("CoalFlow")){
						sel3D.setSelected(true);
						selectedEffects.push(sel3D);
					}
				});
			}
			else{
				curSelected.setSelected(true);
				selectedEffects.push(curSelected);
			}

			onSelected(curSelected.id);
		}
	}
	else {
		if(curSelected){
			curSelected.setSelected(false);
			curSelected = null;
		}
	}
}

function GetBehaviorInParent(mesh,behaviorType){
	if(!mesh)return null;
	if(mesh.behaviors){
		const behavior = mesh.behaviors.find(b =>b instanceof behaviorType);
		if(behavior)return behavior;
	}

	if(!mesh.parent)return null;
	return GetBehaviorInParent(mesh.parent,behaviorType);
}

export function setMeshSelectable(mesh, id, showName, iconUrl, handleSrc) {
    const sel3D = new Selectable3D(id, showName, gVar.layerSelected, gVar.layerHovered);
    mesh.addBehavior(sel3D);

    const sel3DIcon = new Sel3DIcon(containerSel3DIcon, sel3D, "template_Sel3DIcon", gVar.hardwareScalingLevel);
    mesh.addBehavior(sel3DIcon);

    if(iconUrl.length > 0 && handleSrc.length > 0){
        sel3DIcon.setImg(iconUrl, handleSrc);
    }

    sel3DIcon.onClick.add(onPickMesh);
    sel3DIcon.onMouseEnter.add(onMouseEnterMesh);
    sel3DIcon.onMouseLeave.add(()=>{onMouseEnterMesh(null);});

    return { sel3D, sel3DIcon };
}