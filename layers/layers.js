ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([669399.941804, 5919760.193925, 684248.638563, 5927911.881425]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_coord_transformadaUTM_1 = new ol.format.GeoJSON();
var features_coord_transformadaUTM_1 = format_coord_transformadaUTM_1.readFeatures(json_coord_transformadaUTM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_coord_transformadaUTM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_coord_transformadaUTM_1.addFeatures(features_coord_transformadaUTM_1);
cluster_coord_transformadaUTM_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_coord_transformadaUTM_1
});
var lyr_coord_transformadaUTM_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_coord_transformadaUTM_1, 
                style: style_coord_transformadaUTM_1,
                popuplayertitle: 'coord_transformadaUTM',
                interactive: true,
                title: '<img src="styles/legend/coord_transformadaUTM_1.png" /> coord_transformadaUTM'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_coord_transformadaUTM_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_coord_transformadaUTM_1];
lyr_coord_transformadaUTM_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'T_Pregunt': 'T_Pregunt', 'Porc_Co': 'Porc_Co', 'Porc_Inc': 'Porc_Inc', 'Video': 'Video', ' Por_Total': ' Por_Total', 'N_Preg_Cor': 'N_Preg_Cor', 'N_Preg_Inc': 'N_Preg_Inc', 'Nombre': 'Nombre', });
lyr_coord_transformadaUTM_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'T_Pregunt': 'Range', 'Porc_Co': 'Range', 'Porc_Inc': 'Range', 'Video': 'TextEdit', ' Por_Total': '', 'N_Preg_Cor': '', 'N_Preg_Inc': '', 'Nombre': '', });
lyr_coord_transformadaUTM_1.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', 'T_Pregunt': 'inline label - always visible', 'Porc_Co': 'inline label - visible with data', 'Porc_Inc': 'inline label - always visible', 'Video': 'inline label - always visible', ' Por_Total': 'inline label - always visible', 'N_Preg_Cor': 'inline label - always visible', 'N_Preg_Inc': 'inline label - always visible', 'Nombre': 'inline label - always visible', });
lyr_coord_transformadaUTM_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});