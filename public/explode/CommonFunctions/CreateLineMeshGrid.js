export function CreateLineMeshGrid(scene, range, segCount, height, lineColor,clearColor) 
{
	const lines = [];
	var spaceInterval = range / segCount;

	for (var i = -range; i <= range; i += spaceInterval) {
		const points = [
			new BABYLON.Vector3(-range, height, i),
			new BABYLON.Vector3(0, height, i),
			new BABYLON.Vector3(range, height, i)
		];

		const colors = [
			clearColor,
			BABYLON.Color3.Lerp(lineColor, clearColor, Math.abs(i) / range),
			clearColor
		];

		const line = BABYLON.MeshBuilder.CreateLines("lineZ_" + i, {
			points: points,
			colors: colors
		}, scene);

		lines.push(line);
	}

	for (var i = -range; i <= range; i += spaceInterval) {
		const points = [
			new BABYLON.Vector3(i, height, -range),
			new BABYLON.Vector3(i, height, 0),
			new BABYLON.Vector3(i, height, range)
		];

		const colors = [
			clearColor,
			BABYLON.Color3.Lerp(lineColor, clearColor, Math.abs(i) / range),
			clearColor
		];

		const line = BABYLON.MeshBuilder.CreateLines("lineX_" + i, {
			points: points,
			colors: colors
		}, scene);

		lines.push(line);
	}

	return lines;
}