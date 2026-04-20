export function HandleLoadedPiDai(meshes){
    const matPiDai = new BABYLON.StandardMaterial("PiDai", gVar.scene);
    const texPiDai = new BABYLON.Texture("Model/PiDaiUnit/PiDaiUnit.png", gVar.scene);
    matPiDai.diffuseTexture = texPiDai;
    matPiDai.emissiveColor = new BABYLON.Color3(2,2,2);
    matPiDai.disableLighting = true;
    const productionInfo = gVar.productionInfo;
    if(!productionInfo){
        throw new Error("productionInfo is null!");
    }

    const listProgressZongCai = productionInfo.listProgressZongCai;
    const listProgressJueJin = productionInfo.listProgressJueJin;
    
    meshes.forEach((mesh)=>{
        if(mesh.name.includes("PiDaiUnit")){
            gVar.scene.transformNodes.forEach((node)=>{
                if(node.name.includes("PiDai")){
                    const children = node.getChildren();
                    if(children.length > 0){
                        const childTransformNodes = children.filter(function (child) {
                            return child instanceof BABYLON.TransformNode;
                        });
                        if(childTransformNodes.length > 0){
                            let piDaiEnd = null;
                            if(childTransformNodes.length == 1)piDaiEnd = childTransformNodes[0];
                            if(childTransformNodes.length > 2){
                                let endStart = null;
                                let endEnd = null;
                                childTransformNodes.forEach((child)=>{
                                    if(child.name.includes("endStart"))endStart = child;
                                    else if(child.name.includes("endEnd"))endEnd = child;
                                    else if(child.name.includes("endPoint"))piDaiEnd = child;
                                });

                                if(piDaiEnd && endStart && endEnd){
                                    const posStart = endStart.getAbsolutePosition();
                                    const posEnd = endEnd.getAbsolutePosition();
                                    let position = null;
                                    if(node.name.includes("3217")){
                                        const process = listProgressZongCai.zongCai3217.process;
                                        position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                                    }else if(node.name.includes("3306")){
                                        const process = listProgressZongCai.zongCai3306.process;
                                        position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                                    }else if(node.name.includes("3218HuiFengShunCao")){
                                        const process = listProgressJueJin.jueJin3218HuiFengShunCao.process;
                                        position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                                    }else if(node.name.includes("3218YunShuShunCao")){
                                        const process = listProgressJueJin.jueJin3218YunShuShunCao.process;
                                        position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                                    }else if(node.name.includes("3305HuiFengShunCao")){
                                        const process = listProgressJueJin.jueJin3305HuiFengShunCao.process;
                                        position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                                    }else if(node.name.includes("3305WaSiZhiLi")){
                                        const process = listProgressJueJin.jueJin3305WaSiZhiLi.process;
                                        position = BABYLON.Vector3.Lerp(posStart, posEnd, process);
                                    }
                                    if(position)piDaiEnd.setAbsolutePosition(position);
                                }else{
                                    piDaiEnd = null;
                                    console.log(node.name + "'s piDaiEnd is null!");
                                }
                            }
                            if(piDaiEnd){
                                const dist = piDaiEnd.position.length();
                                //每个PiDaiUnit的长度是10厘米，就是0.1米。multi得到是小数的PiDaiUnit的数量。
                                const multi = dist / 0.1;
                                const num = Math.floor(multi);
                                const scaleZ = multi/num;
                                for(let i = 0; i < num; i++){
                                    let piDaiUnit = mesh.clone();
                                    piDaiUnit.parent = node;
                                    piDaiUnit.position = new BABYLON.Vector3(0, 0, i * -0.1 * scaleZ);
                                    piDaiUnit.rotation = new BABYLON.Vector3(0, 0, 0);
                                    piDaiUnit.scaling = new BABYLON.Vector3(0.1, 0.1, 0.1 * scaleZ);
                                    piDaiUnit.material = matPiDai;
                                }
                            }
                        }
                    }
                }
            });
            mesh.dispose();
        }
    });
}