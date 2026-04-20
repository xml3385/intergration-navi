export class LookAtCam{

    constructor(camera) {
        this.mesh = null;
        this.scene = null;
        this._look = null;
        this.camera = camera;
    }

	name() {return "lookAtCam";}

    init() {}

    attach(mesh) {
        this.mesh = mesh;
        this.scene = mesh.getScene();
        this._look = this.look.bind(this);
        this.scene.onBeforeRenderObservable.add(this._look);
    }

    detach() {
        this.scene.onBeforeRenderObservable.remove(this._look);
    }

    look(){
       if(this.mesh){
            this.mesh.lookAt(this.camera.position);
       }
    }
}