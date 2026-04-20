//根据屏幕分辨率适配UI
function AdaptiveStyles(){
	const styleSheets = document.styleSheets;
	const canvas= gVar.canvas;
    const hardwareScalingLevel = gVar.hardwareScalingLevel;
    const canvasH = canvas.height;
	const iconSize = Math.round(canvasH * 0.052) * hardwareScalingLevel;
	const handleW = Math.round(canvasH * 0.013) * hardwareScalingLevel;
	const handleH = Math.round(canvasH * 0.039) * hardwareScalingLevel;
	const contentSize = Math.round(canvasH * 0.018) * hardwareScalingLevel;

	for (let i = 0; i < styleSheets.length; i++) {
		const styleSheet = styleSheets[i];

		const rules = styleSheet.cssRules;

		for (let j = 0; j < rules.length; j++) {
			const rule = rules[j];

			switch (rule.selectorText)
            {
                case '.Sel3DIcon .Icon':
                    rule.style.width = `${iconSize}px`;
                    rule.style.height = `${iconSize}px`;
                    break;
                case '.SurvCamIcon .Icon':
                    rule.style.width = `${iconSize * 0.6}px`;
                    rule.style.height = `${iconSize * 0.6}px`;
                    break;
                case '.Sel3DIcon .Handle':
                    rule.style.width = `${handleW}px`;
                    rule.style.height = `${handleH}px`;
                    break;
                case '.SurvCamIcon .Handle':
                    rule.style.width = `${handleW}px`;
                    rule.style.height = `${handleH * 0.33}px`;
                    break;
                case '.Sel3DIcon span':
                    rule.style.fontSize = `${contentSize}px`;
                    break;
                case '.SurvCamIcon span':
                    rule.style.fontSize = `${contentSize * 0.75}px`;
                    break;
                case '.InfoIcon img':
                    rule.style.width = `${iconSize}px`;
                    rule.style.height = `${iconSize}px`;
                    break;
                case '.InfoIcon span':
                    rule.style.fontSize = `${contentSize}px`;
                    break;
		    }
        }
	}
}

export { AdaptiveStyles };