import TextToSVG from "text-to-svg";
export default function textToPath(text) {
    const textToSVG = TextToSVG.loadSync();
    const attributes = { fill: 'red', stroke: 'black' };
    const options = { x: 16, y: 9, fontSize: 33, anchor: 'top', attributes: attributes };

    const svg = textToSVG.getD(text, options)
    return svg
}


