import { NodeUI } from "./NodeUI.js";

export default class NodeUIManager{

    listNodeUI = [];
    divParent = null;

    constructor(divParent, listSel3D, scene){
        this.scene = scene;

        const camera = this.scene.activeCamera;
        this.engine = this.scene.getEngine();
        this.scene.onBeforeRenderObservable.add( () => { this.updateDivPos(camera); } );

        this.divParent = divParent;
        this.listSel3D = listSel3D;
    }

    updateDivPos(camera){
        const camRay = camera.getForwardRay();
		const camDir = camRay.direction;
		const camPos = camera.globalPosition;
		const renderW = this.engine.getRenderWidth();
		const renderH = this.engine.getRenderHeight();

		this.listNodeUI.forEach((nodeUI)=>{
			const worldPos = nodeUI.node.getAbsolutePosition();
			if(worldPos){
				const inFrontOfCam = BABYLON.Vector3.Dot(camDir, worldPos.subtract(camPos)) > 0;
				nodeUI.setInFrustum(inFrontOfCam);
				if(inFrontOfCam){
					nodeUI.updateScreenPos(camera, renderW, renderH);
				}
			}
		});
    }

    setDivFollowNode(nodeId, div){
        console.log("this.divParent = " + this.divParent);
        if(!this.divParent){
            console.log("div parent is null !");
            return;
        }

        let sel3D;
        for(let i = 0; i < this.listSel3D.length; i++){
            if(this.listSel3D[i].id === nodeId){
                sel3D = this.listSel3D[i];
                break;
            }
        }

        if(!sel3D){
            console.log("can not find node with id:" + nodeId);
            return;
        }

        for(let i = 0; i < this.listNodeUI.length; i++){
            const nodeUI = this.listNodeUI[i];
            if(nodeUI.div === div){
				nodeUI.sel3D = sel3D;
				console.log(`Change div followed Node !`);
				return;
			}
        }

        const nodeUI = new NodeUI(sel3D, div);
        nodeUI.setParent(this.divParent);
        this.listNodeUI.push(nodeUI);
        nodeUI.onRemovedObservable.add(() => {
            const index = this.listNodeUI.indexOf(nodeUI);
            if(index !== -1){
                this.listNodeUI.splice(index, 1);
                console.log("div is removed.");
            }
        });
    }

    cancelDivFollowNode(div){
        for(let i = 0; i < this.listNodeUI.length; i++){
            let nodeUI = this.listNodeUI[i];
            if(nodeUI.div === div){
                nodeUI.div = null;
                nodeUI.setParent(null);
				if(nodeUI.sel3D){
					console.log("cancel Div Follow Node width id:" + nodeUI.sel3D.id + ".");
				}
				return;
            }
        }
    }
}