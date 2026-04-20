
export class Sel3DIcon {
    constructor(container, showName,show, opacityObservable, scalingLevel = 1) {
        this.mesh = null;
        this.scene = null;
        this.container = container;
        this.showName = showName;
        this.opacityObservable = opacityObservable;
        this.scalingLevel = scalingLevel;
        this.show = show;
        this.icon = null;
        this.onClick = new BABYLON.Observable();
        this.onMouseEnter = new BABYLON.Observable();
        this.onMouseLeave = new BABYLON.Observable();
    }

	name() {return "sel3DIcon";}

    init() {}

    attach(mesh) {
        this.mesh = mesh;
        this.scene = mesh.getScene();
        this.engine = this.scene.getEngine();
        this.canvas = this.engine.getRenderingCanvas();

        const template = document.getElementById("template_Sel3DIcon");
        this.icon = template.content.cloneNode(true).firstElementChild;
        this.SetShow(this.show)
        
        this.img = this.icon.querySelector('img');
        this.span = this.icon.querySelector('span');
        if(this.span){
            this.span.textContent = this.showName;
        }

        if(this.container)this.container.appendChild(this.icon);

        this.scene.onBeforeRenderObservable.add(() => {
            this.updateDivPosition();
        });

        if(this.opacityObservable){
            this.opacityObservable.add((show)=>{this.SetShow(show)});
        }

        this.icon.addEventListener('click',()=>{this.onClick.notifyObservers(this.mesh);});
        this.icon.addEventListener('mouseenter',()=>{this.onMouseEnter.notifyObservers(this.mesh);});
        this.icon.addEventListener('mouseleave',()=>{this.onMouseLeave.notifyObservers(this.mesh);});
    }

    SetShow(show) {
      if(this.icon)this.icon.style.opacity = show ? 1 : 0;
    }

    detach() {
        this.scene.onBeforeRenderObservable.remove(this.scene.onBeforeRenderObservable.getObservers().find((observer) => observer.callback === this.updateDivPosition.bind(this)));
        if(this.opacityObservable){
            this.opacityObservable.remove(this.opacityObservable.getObservers().find((observer) => observer.callback === this.SetShow.bind(this)));
        }

        if (this.icon && this.container) {
            this.container.removeChild(this.icon);
        }

        this.mesh = null;
        this.scene = null;
        this.engine = null;
        this.icon = null;
        this.nameElement = null;
    }

    updateDivPosition() {
        if (!this.mesh) return;

        const sPos = this.ConvertPosToScreenPos(this.mesh.getAbsolutePosition());
        sPos.x *= this.scalingLevel;
        sPos.y *= this.scalingLevel;

        const isOnScreen = sPos.x >= 0 && sPos.x <= this.canvas.clientWidth &&
                           sPos.y >= 0 && sPos.y <= this.canvas.clientHeight;

        if(this.icon){
            if (isOnScreen) {
                this.icon.style.display = "block";
                this.icon.style.left = `${sPos.x}px`;
                this.icon.style.top = `${sPos.y}px`;
                this.span.text = this.mesh.name;
            } else {
                this.icon.style.display = "none";
            }
        }
    }

    ConvertPosToScreenPos(worldPos){
        var camera = this.scene.activeCamera;
        var cameraSpacePosition = BABYLON.Vector3.TransformCoordinates(worldPos, camera.getViewMatrix());
        var clipSpacePosition = BABYLON.Vector3.TransformCoordinates(cameraSpacePosition, camera.getProjectionMatrix());
        var canvasWidth = this.scene.getEngine().getRenderWidth();
        var canvasHeight = this.scene.getEngine().getRenderHeight();
        var screenX = (clipSpacePosition.x + 1) * 0.5 * canvasWidth;
        var screenY = (1 - (clipSpacePosition.y + 1) * 0.5) * canvasHeight;
        var screenX = (clipSpacePosition.x + 1) * 0.5 * canvasWidth - this.img.width * 0.5 / this.scalingLevel;
        var screenY = (1 - (clipSpacePosition.y + 1) * 0.5) * canvasHeight - this.img.height / this.scalingLevel;
        return new BABYLON.Vector2(screenX, screenY);
    }
}