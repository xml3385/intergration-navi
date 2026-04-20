
export class Sel3DIcon {
    
    constructor(container, sel3D, templateId, scalingLevel = 1) {
        this.container = container;
        this.sel3D = sel3D;
        if(this.sel3D){
            this.sel3D.onSetShowName.add((showName) => this.setTextContent(showName));
            this.setTextContent(sel3D.showName);
        }
        this.templateId = templateId;
        this.scalingLevel = scalingLevel;
        this.mesh = null;
        this.scene = null;
        this.show = true;
        this.iconRoot = null;
        this.icon = null;
        this.handle = null;
        this.span = null;
        this.onClick = new BABYLON.Observable();
        this.onMouseEnter = new BABYLON.Observable();
        this.onMouseLeave = new BABYLON.Observable();
    }

	name() {return "sel3DIcon";}

    init() {}

    attached = false;
    attach(mesh) {
        if(this.attached)return;
        this.attached = true;

        this.mesh = mesh;
        this.scene = mesh.getScene();
        this.engine = this.scene.getEngine();
        this.canvas = this.engine.getRenderingCanvas();

        const template = document.getElementById(this.templateId);
        this.iconRoot = template.content.cloneNode(true).firstElementChild;
        this.icon = this.iconRoot.querySelector('.Icon');
        this.handle = this.iconRoot.querySelector('.Handle');
        this.SetShow(this.show)
        
        this.span = this.iconRoot.querySelector('span');
        if(this.span){
            this.span.innerHTML = this.showName;
        }

        if(this.container)this.container.appendChild(this.iconRoot);

        this.scene.onBeforeRenderObservable.add(() => {
            this.updateDivPosition();
        });

        this.iconRoot.addEventListener('click',()=>{this.onClick.notifyObservers(this.mesh);});
        this.iconRoot.addEventListener('mouseenter',()=>{this.onMouseEnter.notifyObservers(this.mesh);});
        this.iconRoot.addEventListener('mouseleave',()=>{this.onMouseLeave.notifyObservers(this.mesh);});
    }

    getOwner(){
        return this.mesh;
    }

    SetShow(show) {
      if(this.iconRoot)this.iconRoot.style.opacity = show ? 1 : 0;
    }

    detach() {
        this.scene.onBeforeRenderObservable.remove(this.scene.onBeforeRenderObservable.observers.find((observer) => observer.callback === this.updateDivPosition.bind(this)));

        if (this.iconRoot && this.container) {
            this.container.removeChild(this.iconRoot);
        }

        this.mesh = null;
        this.scene = null;
        this.engine = null;
        this.icon = null;
        this.span = null;
        this.iconRoot = null;
        this.nameElement = null;
    }

    updateDivPosition() {
        if(!this.mesh) return;
        if(!this.iconRoot)return;
        if(!this.icon)return;

        const sPos = this.ConvertPosToScreenPos(this.mesh.getAbsolutePosition());
        sPos.x *= this.scalingLevel;
        sPos.y *= this.scalingLevel;

        this.iconRoot.style.left = `${sPos.x}px`;
        this.iconRoot.style.top = `${sPos.y}px`;
    }

    ConvertPosToScreenPos(worldPos){
        const camera = this.scene.activeCamera;
        const cameraSpacePosition = BABYLON.Vector3.TransformCoordinates(worldPos, camera.getViewMatrix());
        const clipSpacePosition = BABYLON.Vector3.TransformCoordinates(cameraSpacePosition, camera.getProjectionMatrix());
        const canvasWidth = this.scene.getEngine().getRenderWidth();
        const canvasHeight = this.scene.getEngine().getRenderHeight();
        const screenX = (clipSpacePosition.x + 1) * 0.5 * canvasWidth - this.icon.width * 0.5 / this.scalingLevel;
        const screenY = (1 - (clipSpacePosition.y + 1) * 0.5) * canvasHeight - this.icon.height / this.scalingLevel;
        return new BABYLON.Vector2(screenX, screenY);
    }

    setInteraction(enabled){
        if(this.iconRoot){
            this.iconRoot.style.pointerEvents = enabled ? "auto" : "none";
        }
    }

    setImg(iconSrc, handleSrc){
        if (this.icon) {
            this.icon.src = iconSrc;
        }else {
            setTimeout(() => this.setImg(iconSrc, handleSrc), 20);
        }
        if (this.handle) {
            this.handle.src = handleSrc;
        } else {
            if(handleSrc){
                setTimeout(() => this.setImg(iconSrc, handleSrc), 20);
            }
        }
    }

    setTextColor(color){
        if(this.span){
            this.span.style.color = color;
        }else {
            setTimeout(() => this.setTextColor(color), 20);
        }
    }

    setTextContent(content){
        if(this.span){
            this.span.innerHTML = content;
        }else {
            setTimeout(() => this.setTextContent(content), 20);
        }
    }
}