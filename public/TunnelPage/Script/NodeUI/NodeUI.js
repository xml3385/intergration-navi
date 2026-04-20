export class NodeUI{
    constructor(sel3D, div){
        if(!sel3D){
            console.log("sel3D is null !");
            return;
        }
        this.sel3D = sel3D;
        if(!div){
            console.log("div is null !");
            return;
        }

        this.div = div;
        this.node = this.sel3D.target;
        this.scene = this.node.getScene();
        this.engine = this.scene.getEngine();
        this.scalingLevel = this.engine.getHardwareScalingLevel();
    }

    parent = null;
    setParent(parent){
        if(!this.div){ console.log("iconRoot is null!"); return; }
        if(!parent){
            if(this.parent){
                this.parent.removeChild(this.div);
            }
            this.parent = null;
            console.log("parent is null!"); 
            return; 
        }
        this.parent = parent;
        this.parent.appendChild(this.div);
    }
    
    // setParent(parent){
	// 	if(!this.div){ 
	// 		console.log("iconRoot is null!"); 
	// 		return; 
	// 	}
		
	// 	// 如果已经有父元素，先移除
	// 	if(this.parent && this.div.parentNode === this.parent){
	// 		this.parent.removeChild(this.div);
	// 	}
		
	// 	this.parent = parent;
		
	// 	if(!parent){
	// 		console.log("parent is null!"); 
	// 		return; 
	// 	}
		
	// 	// 确保 div 还没有被添加到其他父元素
	// 	if (this.div.parentNode && this.div.parentNode !== parent) {
	// 		this.div.parentNode.removeChild(this.div);
	// 	}
		
	// 	this.parent.appendChild(this.div);
	// }

    setSel3D(sel3D){
        this.sel3D = sel3D;
        if(this.sel3D){
            this.node = sel3D.target;
        }
    }

    onRemovedObservable = new BABYLON.Observable();
    updateScreenPos(camera, renderW, renderH){
        if(!this.div || (this.parent && this.div.parentNode !== this.parent)){
            console.log("icon root is removed.");
            this.onRemovedObservable.notifyObservers(this);
            return;
        }

        const wPos = this.node.getAbsolutePosition();
        if(!wPos)return;

        const screenPos = this.convertWorldToScreenPos(wPos, camera, renderW, renderH);

        this.div.style.left = `${screenPos.x}px`;
        this.div.style.top = `${screenPos.y}px`;
    }

    convertWorldToScreenPos(wPos, cam, renderW, renderH){
        const camSpacePos = BABYLON.Vector3.TransformCoordinates(wPos, cam.getViewMatrix());
        const clipSpacePos = BABYLON.Vector3.TransformCoordinates(camSpacePos, cam.getProjectionMatrix());

        const logicalW = renderW * this.scalingLevel;
        const logicalH = renderH * this.scalingLevel;

        const vp = cam.viewport || new BABYLON.Viewport(0, 0, 1, 1);

        const screenX = (clipSpacePos.x + 1) * 0.5 * vp.width * logicalW + (vp.x * logicalW);
        const screenY = (1 - clipSpacePos.y) * 0.5 * vp.height * logicalH + (vp.y * logicalH);
        
        return new BABYLON.Vector2(screenX, screenY);
    }

    setInFrustum(inFrustum){
        this.inFrustum = inFrustum;
        if(!this.div){
            console.log("div is null !");
            return;
        }

        const style = this.div.style;
        if(!style){
            console.log("div style is null !");
            return;
        }

        style.visibility = this.inFrustum ? "visible" : "hidden";
    }
}