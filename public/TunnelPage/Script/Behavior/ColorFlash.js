export class ColorFlash{
    constructor(brightnessMin, brightnessMax, period = 2){
        this.brightnessMin = brightnessMin;
        this.brightnessMax = brightnessMax;
        this.period = period < 0.1 ? 0.1 : period;
        this.process = 0;
        this.scene = null;
    }

    name(){return "colorFlash";}

    init(){}

    attach(mesh){
        this.scene = mesh.getScene();
        this.material = mesh.material;
        this.colorInit = null;
        this.standard = this.material instanceof BABYLON.StandardMaterial;
        this.colorInit = this.standard ? this.material.diffuseColor : this.material.albedoColor;

        mesh.onBeforeRenderObservable.add(() => this.flash());
    }

    detach(){}

    flash(){
        if(!this.colorInit)return;
        if(this.scene.deltaTime !== void 0 && !isNaN(this.scene.deltaTime)){
            this.process += this.scene.deltaTime * 0.001 / this.period;
            if (this.process > 1) this.process -= 1;
            var wave =  Math.sin(Math.PI * this.process * 2) *(this.brightnessMax - this.brightnessMin);
            wave = wave < 0 ? 0 : wave;
            var scaleVal = this.brightnessMin + wave;
            if(this.standard){
                this.material.diffuseColor =  this.colorInit.scale(scaleVal);
            }
            else{
                this.material.albedoColor =  this.colorInit.scale(scaleVal);
            }
        }
    }
}