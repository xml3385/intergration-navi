export class Selectable3D {
    constructor(id, showName, layerSelected, layerHovered){
		this.target = null;
        this.id = id;
        this.showName = showName;
        this.selected = false;
        this.hovered = false;
        this.layerSelected = layerSelected;
        this.layerHovered = layerHovered;
        this.onSetShowName = new BABYLON.Observable();
    }

	name() {
		return "selectable3D";
	}

	init() {}

	attach(target) {
		this.target = target;
	}

	detach() {}

    setShowName(showName){
        this.showName = showName;
        this.onSetShowName.notifyObservers(showName);
    }

    setSelected(selected, includeChildren = true){
        this.selected = selected;
        if(includeChildren){
            this.setMeshSelectedEffectInChildren(this.target, this.selected);
        }
        else{
            this.setMeshSelectedEffect(this.target,this.selected);
        }
    }

    setHovered(hovered,includeChildren=true){
        if(this.selected)return;

        this.hovered = hovered;
        if(includeChildren){
            this.setMeshHoveredEffectInChildren(this.target, this.hovered)
        }
        else{
            this.setMeshHoveredEffect(this.target, this.hovered);
        }
    }

    setMeshSelectedEffect(target, selected){
        if(!target)return;
        const isMesh = target instanceof BABYLON.Mesh;
        if(!isMesh)return;
	
        if(this.layerSelected){
            if(selected){
                if(this.layerHovered.hasMesh(target)){
                    this.layerHovered.removeMesh(target);
                }
                this.layerSelected.addMesh(target, new BABYLON.Color3(1, 0.5, 0));
            }
            else{
                this.layerSelected.removeMesh(target);
            }

            target.renderingGroupId =  selected ? 1 : 0;
        }
    }

    setMeshSelectedEffectInChildren(target, selected){
        if(!target)return;
        this.setMeshSelectedEffect(target,selected);

        var childMeshes = target.getChildMeshes(true);

        for(var i = 0;i < childMeshes.length; i++){
            var childMesh = childMeshes[i];
            var selectable3D = childMesh.behaviors.find(b=>b.name()=="selectable3D");
            if(selectable3D)continue;

            this.setMeshSelectedEffectInChildren(childMesh,selected);
        }
    }

    setMeshHoveredEffect(target, hovered){
        if(!target)return;
        const isMesh = target instanceof BABYLON.Mesh;
        if(!isMesh)return;

        if(this.layerHovered){
            if(hovered){
                this.layerHovered.addMesh(target,new BABYLON.Color3(0.8, 0.4, 0));
            }
            else{
                this.layerHovered.removeMesh(target);
            }

            target.renderingGroupId =  hovered ? 1 : (this.selected ? 1 : 0);
        }
    }

    setMeshHoveredEffectInChildren(target,hovered){
        if(!target)return;
        this.setMeshHoveredEffect(target, hovered);

        var childMeshes = target.getChildMeshes(true);
        for(var i = 0;i < childMeshes.length; i++){
            var childMesh = childMeshes[i];
            var selectable3D = childMesh.behaviors.find(b=>b.name()=="selectable3D");
            if(selectable3D)continue;
            
            this.setMeshHoveredEffectInChildren(childMesh,hovered);
        }
    }
}