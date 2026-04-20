async function LoadProductionInfo(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();
        const json = JSON.parse(text);
        return json;
    } catch (error) {
        console.error("加载或解析文件时出错：", error);
    }
}

export { LoadProductionInfo }
