
// ============================================
// MORGANA LOGISTICS
// REAL WORLD GLOBAL MAP
// ============================================


// STEP 1: INITIALIZE THE GLOBAL MAP

const map = new maplibregl.Map({

    container: "world-map",

    style: "https://tiles.openfreemap.org/styles/dark",

    center: [20, 10],

    zoom: 2,

    minZoom: 1,

    maxZoom: 18,

    attributionControl: true

});


// STEP 2: ADD MAP CONTROLS

map.addControl(
    new maplibregl.NavigationControl(),
    "top-right"
);


// ============================================
// STEP 3: GLOBAL TRANSPORT NETWORK FILTERS
// ============================================

map.on("load", function () {

    console.log("Morgana Logistics map loaded successfully.");

    // Find the network filter buttons
    const layerButtons = document.querySelectorAll("[data-layer]");

    // Store the geographical map layers
    const mapLayers = map.getStyle().layers;


    // ============================================
    // IDENTIFY ROAD, RAIL AND AIR MAP LAYERS
    // ============================================

    const roadLayers = mapLayers.filter(layer =>
        /^(highway_|road_)/.test(layer.id)
    );

    const railLayers = mapLayers.filter(layer =>
        layer.id.startsWith("railway_")
    );

    const airLayers = mapLayers.filter(layer =>
        layer.id.startsWith("aeroway-")
    );


    // ============================================
// AFRICA: MAJOR ROAD FREIGHT CORRIDORS
// ============================================

const africanRoadCorridors = {
    type: "FeatureCollection",

    features: [

        // NORTHERN CORRIDOR
        {
            type: "Feature",

            properties: {
                name: "Northern Corridor",
                region: "East Africa"
            },

            geometry: {
                type: "LineString",

                coordinates: [
                    [39.6682, -4.0435],
                    [36.8219, -1.2921],
                    [36.0667, -0.3031],
                    [35.2698, 0.5143],
                    [34.2530, 0.2770],
                    [32.5825, 0.3476]
                ]
            }
        },

        // CENTRAL CORRIDOR
        {
            type: "Feature",

            properties: {
                name: "Central Corridor",
                region: "East Africa"
            },

            geometry: {
                type: "LineString",

                coordinates: [
                    [39.2894, -6.8235],
                    [37.6591, -6.8235],
                    [35.7516, -6.1630],
                    [34.7450, -4.8160],
                    [32.9000, -2.5164]
                ]
            }
        },

        // MOMBASA TO KAMPALA
        {
            type: "Feature",

            properties: {
                name: "Mombasa–Kampala Freight Connection",
                region: "East Africa"
            },

            geometry: {
                type: "LineString",

                coordinates: [
                    [39.6682, -4.0435],
                    [36.8219, -1.2921],
                    [34.2530, 0.2770],
                    [32.5825, 0.3476]
                ]
            }
        }

    ]
};


// REGISTER AFRICAN ROAD DATA

map.addSource("africa-road-source", {

    type: "geojson",

    data: africanRoadCorridors

});


// DISPLAY AFRICAN ROAD CORRIDORS

map.addLayer({

    id: "africa-road-corridors",

    type: "line",

    source: "africa-road-source",

    paint: {

        "line-color": "#36B9E8",

        "line-width": 3,

        "line-opacity": 0.9

    },

    layout: {

        visibility: "none"

    }

});


    // ============================================
    // SEA: REAL GLOBAL SHIPPING LANES
    // ============================================

    map.addSource("morgana-sea-source", {

        type: "geojson",

        data: "https://raw.githubusercontent.com/newzealandpaul/Shipping-Lanes/main/data/Shipping_Lanes_v1.geojson"

    });


    map.addLayer({

        id: "morgana-sea-lanes",

        type: "line",

        source: "morgana-sea-source",

        paint: {

            "line-color": "#D6B46A",

            "line-width": 2,

            "line-opacity": 0.9

        },

        layout: {

            visibility: "none"

        }

    });


    // ============================================
    // HUBS: INTERNATIONAL LOGISTICS CENTRES
    // ============================================

    const logisticsHubs = {

        type: "FeatureCollection",

        features: [

            {
                type: "Feature",

                properties: {
                    name: "Port of Mombasa",
                    country: "Kenya",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [39.6682, -4.0435]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Dar es Salaam",
                    country: "Tanzania",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [39.2894, -6.8235]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Durban",
                    country: "South Africa",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [31.0218, -29.8587]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Rotterdam",
                    country: "Netherlands",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [4.4777, 51.9244]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Singapore",
                    country: "Singapore",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [103.8198, 1.2644]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Shanghai",
                    country: "China",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [121.4737, 31.2304]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Los Angeles",
                    country: "United States",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [-118.2437, 33.7361]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Santos",
                    country: "Brazil",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [-46.3289, -23.9608]
                }
            },

            {
                type: "Feature",

                properties: {
                    name: "Port of Jebel Ali",
                    country: "United Arab Emirates",
                    type: "Seaport"
                },

                geometry: {
                    type: "Point",
                    coordinates: [55.0272, 24.9857]
                }
            }

        ]

    };


    // Register the logistics hubs data

    map.addSource("morgana-hubs-source", {

        type: "geojson",

        data: logisticsHubs

    });


    // ============================================
    // DISPLAY LOGISTICS HUB MARKERS
    // ============================================

    map.addLayer({

        id: "morgana-hubs",

        type: "circle",

        source: "morgana-hubs-source",

        paint: {

            "circle-radius": 7,

            "circle-color": "#D6B46A",

            "circle-stroke-color": "#FFFFFF",

            "circle-stroke-width": 1.5

        },

        layout: {

            visibility: "none"

        }

    });


    // ============================================
    // DISPLAY HUB NAMES
    // ============================================

    map.addLayer({

        id: "morgana-hub-labels",

        type: "symbol",

        source: "morgana-hubs-source",

        layout: {

            "text-field": ["get", "name"],

            "text-size": 11,

            "text-offset": [0, 1.5],

            "text-anchor": "top",

            visibility: "none"

        },

        paint: {

            "text-color": "#E8CD91",

            "text-halo-color": "#071321",

            "text-halo-width": 2

        }

    });


    // ============================================
    // DISPLAY HUB INFORMATION WHEN CLICKED
    // ============================================

    map.on("click", "morgana-hubs", function (event) {

        const properties = event.features[0].properties;

        new maplibregl.Popup()

            .setLngLat(event.lngLat)

            .setHTML(`
                <h3>${properties.name}</h3>
                <p>Country: ${properties.country}</p>
                <p>Facility: ${properties.type}</p>
            `)

            .addTo(map);

    });


    // Change cursor when hovering over a hub

    map.on("mouseenter", "morgana-hubs", function () {

        map.getCanvas().style.cursor = "pointer";

    });


    map.on("mouseleave", "morgana-hubs", function () {

        map.getCanvas().style.cursor = "";

    });


    // ============================================
    // FUNCTION TO SHOW OR HIDE MAP LAYERS
    // ============================================

    function setLayerVisibility(layers, visibility) {

        layers.forEach(layer => {

            if (map.getLayer(layer.id)) {

                map.setLayoutProperty(
                    layer.id,
                    "visibility",
                    visibility
                );

            }

        });

    }


    // ============================================
    // REMEMBER DEFAULT MAP VISIBILITY
    // ============================================

    const defaultVisibility = {};

    mapLayers.forEach(layer => {

        if (layer.layout && layer.layout.visibility) {

            defaultVisibility[layer.id] = layer.layout.visibility;

        } else {

            defaultVisibility[layer.id] = "visible";

        }

    });


    // ============================================
    // DISPLAY SELECTED TRANSPORT NETWORK
    // ============================================

    function selectNetwork(network) {


        // Hide all transport infrastructure first

        setLayerVisibility(roadLayers, "none");

        setLayerVisibility(railLayers, "none");

        setLayerVisibility(airLayers, "none");

map.setLayoutProperty(
    "africa-road-corridors",
    "visibility",
    "none"
);


        // Hide maritime and logistics hub layers

        map.setLayoutProperty(
            "morgana-sea-lanes",
            "visibility",
            "none"
        );

        map.setLayoutProperty(
            "morgana-hubs",
            "visibility",
            "none"
        );

        map.setLayoutProperty(
            "morgana-hub-labels",
            "visibility",
            "none"
        );


        // ============================================
        // ALL NETWORKS
        // ============================================

        if (network === "all") {

            Object.keys(defaultVisibility).forEach(id => {

                if (map.getLayer(id)) {

                    map.setLayoutProperty(
                        id,
                        "visibility",
                        defaultVisibility[id]
                    );

                }

            });


            // Show sea routes

            map.setLayoutProperty(
                "morgana-sea-lanes",
                "visibility",
                "visible"
            );


            // Show logistics hubs

            map.setLayoutProperty(
                "morgana-hubs",
                "visibility",
                "visible"
            );

            map.setLayoutProperty(
                "morgana-hub-labels",
                "visibility",
                "visible"
            );


            map.flyTo({

                center: [20, 10],

                zoom: 2

            });

        }


        // ============================================
        // SEA NETWORK
        // ============================================

        else if (network === "sea") {

            map.setLayoutProperty(
                "morgana-sea-lanes",
                "visibility",
                "visible"
            );

            map.flyTo({

                center: [20, 10],

                zoom: 2

            });

        }


        // ============================================
        // LOGISTICS HUBS
        // ============================================

        else if (network === "hubs") {

            map.setLayoutProperty(
                "morgana-hubs",
                "visibility",
                "visible"
            );

            map.setLayoutProperty(
                "morgana-hub-labels",
                "visibility",
                "visible"
            );

            map.flyTo({

                center: [20, 10],

                zoom: 2

            });

        }


        // ============================================
        // ROAD NETWORK
        // ============================================

        else if (network === "road") {

    setLayerVisibility(roadLayers, "visible");

    map.setLayoutProperty(
        "africa-road-corridors",
        "visibility",
        "visible"
    );

    map.flyTo({
        center: [37, 0],
        zoom: 5
    });

}

        // ============================================
        // RAIL NETWORK
        // ============================================

        else if (network === "rail") {

            setLayerVisibility(railLayers, "visible");

            map.flyTo({

                center: [37, 0],

                zoom: 13

            });

        }


        // ============================================
        // AIR NETWORK
        // ============================================

        else if (network === "air") {

            setLayerVisibility(airLayers, "visible");

            map.flyTo({

                center: [37, 0],

                zoom: 11

            });

        }


        // ============================================
        // UPDATE BUTTON APPEARANCE
        // ============================================

        layerButtons.forEach(button => {

            button.classList.remove("active");

            if (button.dataset.layer === network) {

                button.classList.add("active");

            }

        });


        console.log("Selected network:", network);

    }


    // ============================================
    // CONNECT THE FILTER BUTTONS
    // ============================================

    layerButtons.forEach(button => {

        button.addEventListener("click", function () {

            selectNetwork(button.dataset.layer);

        });

    });


});


// ============================================
// STEP 4: MAP ERROR HANDLING
// ============================================

map.on("error", function (event) {

    console.error("Map loading error:", event.error);

});
