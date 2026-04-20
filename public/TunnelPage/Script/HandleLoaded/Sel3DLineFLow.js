import { ColorFlash } from "../Behavior/ColorFlash.js";
import { LineRenderer, SideOrientation } from "../Behavior/LineRenderer.js";
import { Selectable3D } from "../Behavior/Selectable3D.js";

export class Sel3DLineFlow{
    constructor(showName, listPos, width, color, imgSrc, vScale, vOffsetSpeed, flash, scene){
        this.scene = scene;
		this.mesh = new BABYLON.Mesh("Sel3D_" + showName, this.scene);
        const lineRenderer = new LineRenderer(listPos, width, SideOrientation.FRONTSIDE);
        this.mesh.addBehavior(lineRenderer);
        const sel3D = new Selectable3D(showName, showName, gVar.layerSelected, gVar.layerHovered);
        gVar.listSel3D.push(sel3D);
        this.mesh.addBehavior(sel3D);
        const material = new BABYLON.PBRMaterial("lineRenderer", this.scene);
    
        const texture = new BABYLON.Texture(imgSrc, this.scene);
        material.albedoColor = color.scale(1.5);
        material.emissiveColor = color.clone();
        material.opacityTexture = texture;
        material.opacityTexture.vScale = vScale;
        material.disableLighting = true;
        this.mesh.material = material;
        if(vOffsetSpeed != 0){
            this.mesh.onBeforeRenderObservable.add(() => {
                const offset = vOffsetSpeed * gVar.engine.getDeltaTime() * 0.001;
                texture.vOffset += offset;
            });
        }
        if(flash){
            const colorFlash = new ColorFlash(1.5, 10);
            this.mesh.addBehavior(colorFlash);
            console.log("Flash");
        }
    
        this.meshSeeThrough = new BABYLON.Mesh("SeeThrough", this.scene);
        this.meshSeeThrough.isPickable = false;
        const lineRendererSeeThrough = new LineRenderer(listPos, width, SideOrientation.FRONTSIDE);
        this.meshSeeThrough.addBehavior(lineRendererSeeThrough);
        const matSeeThrough = new BABYLON.StandardMaterial("SeeThrough", this.scene);
        this.meshSeeThrough.material = matSeeThrough;
        matSeeThrough.diffuseColor = new BABYLON.Color3(0.1, 0.1, 0.1);
        matSeeThrough.opacityTexture = texture;
        matSeeThrough.alpha = 0.2;
        matSeeThrough.depthFunction = BABYLON.Engine.GREATER;
        matSeeThrough.disableDepthWrite = true;
    }

   setShow(show) {
		if(show){
			if(!this.scene.meshes.includes(this.mesh)){
				this.scene.addMesh(this.mesh);
			}
			if(!this.scene.meshes.includes(this.meshSeeThrough)){
				this.scene.addMesh(this.meshSeeThrough);
			}
		}
		else{
			if(this.scene.meshes.includes(this.mesh)){
				this.scene.removeMesh(this.mesh);
			}
			if(this.scene.meshes.includes(this.meshSeeThrough)){
				this.scene.removeMesh(this.meshSeeThrough);
			}
		}
	}
}