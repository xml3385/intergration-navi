export class Selectable3D {
    constructor(id, showName, layerSelected, layerHovered){
		this.mesh = null;
        this.id = id;
        this.showName = showName;
        this.selected = false;
        this.hovered = false;
        this.layerSelected = layerSelected;
        this.layerHovered = layerHovered;
    }

	name() {
		return "selectable3D";
	}

	init() {}

	attach(mesh) {
		this.mesh = mesh;
	}

	detach() {
	}

    setSelected(selected,includeChildren=true){
        this.selected = selected;
        if(includeChildren){
            this.setMeshSelectedEffectInChildren(this.mesh,this.selected);
        }
        else{
            this.setMeshSelectedEffect(this.mesh,this.selected);
        }
    }

    setHovered(hovered,includeChildren=true){
        if(this.selected)return;

        this.hovered = hovered;
        if(includeChildren){
            this.setMeshHoveredEffectInChildren(this.mesh, this.hovered)
        }
        else{
            this.setMeshHoveredEffect(this.mesh, this.hovered);
        }
    }

    setMeshSelectedEffect(mesh, selected){
        if(!mesh)return;
        const isMesh = mesh instanceof BABYLON.Mesh;
        if(!isMesh)return;
	
        if(this.layerSelected){
            if(selected){
                if(this.layerHovered.hasMesh(mesh)){
                    this.layerHovered.removeMesh(mesh);
                }
                this.layerSelected.addMesh(mesh, new BABYLON.Color3(1, 0.5, 0));
            }
            else{
                this.layerSelected.removeMesh(mesh);
            }
        }
    }

    setMeshSelectedEffectInChildren(mesh,selected){
        if(!mesh)return;
        this.setMeshSelectedEffect(mesh,selected);

        var childMeshes = mesh.getChildMeshes(true);

        for(var i = 0;i < childMeshes.length; i++){
            var childMesh = childMeshes[i];
            var selectable3D = childMesh.behaviors.find(b=>b.name()=="selectable3D");
            if(selectable3D)continue;

            this.setMeshSelectedEffectInChildren(childMesh,selected);
        }
    }

    setMeshHoveredEffect(mesh,hovered){
        if(!mesh)return;
        const isMesh = mesh instanceof BABYLON.Mesh;
        if(!isMesh)return;

        if(this.layerHovered){
            if(hovered){
                this.layerHovered.addMesh(mesh,new BABYLON.Color3(0.8, 0.4, 0));
            }
            else{
                this.layerHovered.removeMesh(mesh);
            }
        }
    }

    setMeshHoveredEffectInChildren(mesh,hovered){
        if(!mesh)return;
        this.setMeshHoveredEffect(mesh,hovered);

        var childMeshes = mesh.getChildMeshes(true);
        for(var i = 0;i < childMeshes.length; i++){
            var childMesh = childMeshes[i];
            var selectable3D = childMesh.behaviors.find(b=>b.name()=="selectable3D");
            if(selectable3D)continue;
            
            this.setMeshHoveredEffectInChildren(childMesh,hovered);
        }
    }
}