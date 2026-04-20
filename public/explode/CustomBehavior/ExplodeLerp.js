export class ExplodeLerp {
	constructor(positionOrigin, positionExplode) {
		this.target = null;
		this.scene = null;
		this.positionOrigin = positionOrigin;
		this.positionExplode = positionExplode;
		this.process = 0.0;
		this.sceneUpdateOutEvent = null;
		this.sceneUpdateInEvent = null;
		this.isExplode = false;
		this.onExplodeObservable = new BABYLON.Observable();
	}

	name() {
		return "explodeLerp";
	}

	init() {}

	attach(target) {
		this.target = target;
		this.scene = target.getScene();
	}


	detach() {
	}

	UpdateOut(eLerp) {
		eLerp.process += eLerp.scene.deltaTime * 0.001;
		if (eLerp.process < 1) {
			var worldPosition = BABYLON.Vector3.Lerp(eLerp.positionOrigin, eLerp.positionExplode, eLerp.process);
			eLerp.target.setAbsolutePosition(worldPosition);
		} else {
			eLerp.target.setAbsolutePosition(eLerp.positionExplode);
			eLerp.process = 1;
			eLerp.scene.onBeforeRenderObservable.remove(eLerp.sceneUpdateOutEvent);
		}
	}

	UpdateIn(eLerp) {
		eLerp.process -= eLerp.scene.deltaTime * 0.001;
		if (eLerp.process > 0) {
			var worldPosition = BABYLON.Vector3.Lerp(eLerp.positionOrigin, eLerp.positionExplode, eLerp.process);
			eLerp.target.setAbsolutePosition(worldPosition);
		} else {
			eLerp.target.setAbsolutePosition(eLerp.positionOrigin);
			eLerp.process = 0;
			eLerp.scene.onBeforeRenderObservable.remove(eLerp.sceneUpdateInEvent);
		}
	}

	Explode(isExplode) {
		if(this.isExplode == isExplode) return;

		this.isExplode = isExplode;

		if (this.sceneUpdateInEvent) this.scene.onBeforeRenderObservable.remove(this.sceneUpdateInEvent);
		if (this.sceneUpdateOutEvent) this.scene.onBeforeRenderObservable.remove(this.sceneUpdateOutEvent);

		if (this.isExplode) {
			this.sceneUpdateOutEvent = this.scene.onBeforeRenderObservable.add(() => this.UpdateOut(this));
		} else {
			this.sceneUpdateInEvent = this.scene.onBeforeRenderObservable.add(() => this.UpdateIn(this));
		}

		this.onExplodeObservable.notifyObservers(this.isExplode);
	}
}