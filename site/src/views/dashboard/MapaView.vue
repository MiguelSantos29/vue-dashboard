<script>
import { mapaData } from "../../assets/mapaData.js";

export default {
    name: "MapView",
    data() {
    return {
        map: null,
        markers: [],
        polygons: [],
        };
    },
    mounted() {
        if (window.google && window.google.maps && window.google.maps.importLibrary) {
            this.initMap();
        } else {
            const checkInterval = setInterval(() => {
                if (window.google && window.google.maps && window.google.maps.importLibrary) {
                    clearInterval(checkInterval);
                    this.initMap();
                    }
                }, 100);
        }
    },
    beforeUnmount() {
        this.map = null;
        this.markers = [];
        this.polygons = [];
    },

    methods: {
    async initMap() {
        const { Map } = await window.google.maps.importLibrary("maps");

      // Create map
        this.map = new Map(this.$refs.mapContainer, {
        center: mapaData.center,
        zoom: mapaData.zoom,
        mapTypeId: "roadmap",
        });

      // --- Markers (pins) ---
        this.renderMarkers();

      // --- Polygons (area layers) ---
    if (Array.isArray(mapaData.polygons)) {
        this.polygons = mapaData.polygons.map((polygonData) => {
            const polygon = new window.google.maps.Polygon({
            paths: polygonData.paths,
            strokeColor: polygonData.strokeColor,
            strokeOpacity: polygonData.strokeOpacity,
            strokeWeight: polygonData.strokeWeight,
            fillColor: polygonData.fillColor,
            fillOpacity: polygonData.fillOpacity,
        });

        polygon.setMap(this.map);

        if (polygonData.infoHtml) {
            const index = polygonData.infoIndex ?? 0;
            const polygonInfo = new window.google.maps.InfoWindow({
                content: polygonData.infoHtml,
                position: polygonData.paths[index],
            });
            polygonInfo.open(this.map);
        }

        return polygon;
        });
        }
    },
    renderMarkers() {
    this.markers.forEach((marker) => marker.setMap(null));
    this.markers = [];

    const grupo = Array.isArray(mapaData.markers) ? mapaData.markers : [];
    this.markers = grupo.map((markerData) => {
        const marker = new window.google.maps.Marker({
            position: markerData.position,
            map: this.map,
            title: markerData.title,
        });

        if (markerData.infoHtml) {
            const markerInfo = new window.google.maps.InfoWindow({
            content: markerData.infoHtml,
            });
        markerInfo.open(this.map, marker);
        }

        return marker;
    });
    },
},
};
</script>

<template>
    <div class="body">
        <div class="map-wrapper">
            <div ref="mapContainer" class="map"></div>
        </div>
        <section class="legenda">
            <div class ="cor">
                <div>Legenda:</div>
                    <span class ="corEstilo1">●</span>
                    <span> -> Zona de densidade elevada</span>
                </div>
                <div class ="cor">
                    <span class ="corEstilo2">●</span>
                    <span> -> Zona de densidade moderada</span>
                </div>
                <div class ="cor">
                    <span class ="corEstilo3">●</span>
                    <span> -> Zona de densidade leve</span>
                </div>
        </section>
    </div>
</template>

<style scoped>

.body{
    background-color: #F4F7FE;
}
.map-wrapper {
    width: 100%;
    height: 60vh;
}

.map {
    width: 100%;
    height: 100%;
}

.legenda{
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    margin-top: 10px;
    font-size: 20px;
    margin-left: 1rem;
}

.corEstilo3 {
    color: #62f24c;
}

.corEstilo2 {
    color: #ffff00ff;
}

.corEstilo1 {
    color: #d84545;
}
</style>
