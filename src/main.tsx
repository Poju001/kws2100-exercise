import React, {useEffect, useRef} from "react";
import { createRoot } from "react-dom/client";
import {Map, View} from "ol";
import TileLayer from "ol/layer/Tile";
import {OSM} from "ol/source";
import {useGeographic} from "ol/proj";
import VectorSource from "ol/source/Vector.js";
import {GeoJSON} from "ol/format.js";
import VectorLayer from "ol/layer/Vector.js";


useGeographic();

const fylkeSource = new VectorSource({
    url: `/geojson/fylker.geojson`,
    format: new GeoJSON(),
})

const map = new Map({
    layers: [
        new TileLayer({source: new OSM()}),
        new VectorLayer({source: fylkeSource})
    ],
    view: new View ({center: [11, 60], zoom: 8})
});

function Application() {
    const mapRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        map.setTarget(mapRef.current!);
    }, []);


    return <>
        <h1>My Map application</h1>
        <div ref={mapRef}>Here we want to put the map</div>
    </>;
}

createRoot(document.getElementById("root")!).render(<Application />);

