import CoT from '@tak-ps/node-cot';
import Convert from 'xml-js';
import { CoTParser } from '@tak-ps/node-cot';

const xmlMsg = `<event version="2.0" uid="ANDROID-deadbeef" type="a-f-G-U-C" how="m-g" time="2021-02-27T20:32:24.771Z" start="2021-02-27T20:32:24.771Z" stale="2021-02-27T20:38:39.771Z">
        <point lat="1.234567" lon="-3.141592" hae="-25.7" ce="9.9" le="9999999.0"/>
    </event>`;

const msg = Convert.xml2json(xmlMsg, { compact: true });

console.log(JSON.parse(msg));

const cot = new CoT(JSON.parse(msg));
console.log(cot);

// Export Formats
const geojson = CoTParser.to_geojson(cot); // Output GeoJSON Representation
const xml = CoTParser.to_xml(cot); // Output String XML Representation

console.log(cot.raw); // JSON XML Representation
geojson.then(value => {
    console.log('converted: geojson', value);
});
console.log('converted: xml', xml);
