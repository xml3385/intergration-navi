export class LineRenderer{

    constructor(listPos, width, sideOrientation){
        this.listPos = listPos;
        this.width = width;
        this.sideOrientation = sideOrientation;
        this._updateMesh = null;
        this.positions = null;
    }

    name(){return "lineRenderer";}

    init(){}

    attach(mesh){
        this.mesh = mesh;
        this.scene = mesh.getScene();
        this.canvas = this.scene.getEngine().getRenderingCanvas();
        this._updateMesh = this.updateMesh.bind(this);
        
        this.scene.onBeforeRenderObservable.add(this._updateMesh);
    }

    detach(){
        this.scene.onBeforeRenderObservable.remove(this._updateMesh);
    }

    updateMesh(){
        if(this.listPos.length < 2)return;

        var positions = [];
        var normals = [];
        var indices = [];
        var uvs = [];

        const camera = this.scene.activeCamera;

        var hw = this.width * 0.5;
        var posCam = camera.position;

        var uvDist = 0;
        var uvDistPre = 0;

        var segLen = this.listPos.length - 1;
        var conLen = segLen - 1;
        for(var i = 0; i < segLen; i++){
            var pPre = this.listPos[i];
            var pNext = this.listPos[i + 1];
            var vecDir = pNext.subtract(pPre);
            var nodeToCam = posCam.subtract(pPre);
            var vecSec = vecDir.cross(nodeToCam).normalize();
            var vecSecScale = vecSec.scale(hw);
            var pA1 = pPre.subtract(vecSecScale);
            var pA2 = pNext.subtract(vecSecScale);
            var pB1 = pPre.add(vecSecScale);
            var pB2 = pNext.add(vecSecScale);
            
            positions.push(pA1.x);
            positions.push(pA1.y);
            positions.push(pA1.z);
            positions.push(pB1.x);
            positions.push(pB1.y);
            positions.push(pB1.z);
            positions.push(pA2.x);
            positions.push(pA2.y);
            positions.push(pA2.z);
            positions.push(pB2.x);
            positions.push(pB2.y);
            positions.push(pB2.z);

            const n = (pA2.subtract(pA1)).cross(pA1.subtract(pB1)).normalize();
            normals.push(n.x);
            normals.push(n.y);
            normals.push(n.z);
            normals.push(n.x);
            normals.push(n.y);
            normals.push(n.z);
            normals.push(n.x);
            normals.push(n.y);
            normals.push(n.z);
            normals.push(n.x);
            normals.push(n.y);
            normals.push(n.z);

            uvDistPre = uvDist;
            uvDist += BABYLON.Vector3.Distance(pA1, pA2);
            var vPre = uvDistPre/this.width;
            var v = uvDist/this.width
            uvs.push(0);
            uvs.push(vPre);
            uvs.push(1);
            uvs.push(vPre);
            uvs.push(0);
            uvs.push(v);
            uvs.push(1);
            uvs.push(v);

            // console.log("vPre = " + vPre);
            // console.log("v = " + v);

            var h = i * 4;
            switch(this.sideOrientation)
            {
                case SideOrientation.FRONTSIDE:
                    indices.push(h + 0);
                    indices.push(h + 2);
                    indices.push(h + 1);
                    indices.push(h + 1);
                    indices.push(h + 2);
                    indices.push(h + 3);
                    if(i < conLen){
                        indices.push(h + 2);
                        indices.push(h + 4);
                        indices.push(h + 3);
                        indices.push(h + 3);
                        indices.push(h + 4);
                        indices.push(h + 5);
                    }
                    break;
                case SideOrientation.BACKSIDE:
                    indices.push(h + 0);
                    indices.push(h + 1);
                    indices.push(h + 2);
                    indices.push(h + 1);
                    indices.push(h + 3);
                    indices.push(h + 2);
                    if(i < conLen){
                        indices.push(h + 2);
                        indices.push(h + 3);
                        indices.push(h + 4);
                        indices.push(h + 3);
                        indices.push(h + 5);
                        indices.push(h + 4);
                    }
                    break;
                case SideOrientation.DOUBLESIDE:
                    indices.push(h + 0);
                    indices.push(h + 2);
                    indices.push(h + 1);
                    indices.push(h + 1);
                    indices.push(h + 2);
                    indices.push(h + 3);
                    indices.push(h + 0);
                    indices.push(h + 1);
                    indices.push(h + 2);
                    indices.push(h + 1);
                    indices.push(h + 3);
                    indices.push(h + 2);
                    if(i < conLen){
                        indices.push(h + 2);
                        indices.push(h + 4);
                        indices.push(h + 3);
                        indices.push(h + 3);
                        indices.push(h + 4);
                        indices.push(h + 5);
                        indices.push(h + 2);
                        indices.push(h + 3);
                        indices.push(h + 4);
                        indices.push(h + 3);
                        indices.push(h + 5);
                        indices.push(h + 4);
                    }
                    break;
            }
        }
        
        const vertexData = new BABYLON.VertexData();

        vertexData.positions = positions;
        vertexData.indices = indices;
        vertexData.normals = normals;
        vertexData.uvs = uvs;

        vertexData.applyToMesh(this.mesh);
        this.positions = positions;
    }
}

export class SideOrientation {
    static FRONTSIDE = 0;
    static BACKSIDE = 1;
    static DOUBLESIDE = 2;
}