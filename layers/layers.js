var wms_layers = [];


        var lyr_google_0 = new ol.layer.Tile({
            'title': 'google',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TERRENOS_1 = new ol.format.GeoJSON();
var features_TERRENOS_1 = format_TERRENOS_1.readFeatures(json_TERRENOS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TERRENOS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TERRENOS_1.addFeatures(features_TERRENOS_1);
var lyr_TERRENOS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TERRENOS_1, 
                style: style_TERRENOS_1,
                popuplayertitle: 'TERRENOS',
                interactive: true,
                title: '<img src="styles/legend/TERRENOS_1.png" /> TERRENOS'
            });

lyr_google_0.setVisible(true);lyr_TERRENOS_1.setVisible(true);
var layersList = [lyr_google_0,lyr_TERRENOS_1];
lyr_TERRENOS_1.set('fieldAliases', {'PROPIETARI': 'PROPIETARI', 'NUM_CABEZA': 'NUM_CABEZA', 'AREA': 'AREA', 'TIPO_PROP': 'TIPO_PROP', 'ESTADO': 'ESTADO', 'MUNICIPIO': 'MUNICIPIO', 'ID': 'ID', });
lyr_TERRENOS_1.set('fieldImages', {'PROPIETARI': 'TextEdit', 'NUM_CABEZA': 'Range', 'AREA': 'TextEdit', 'TIPO_PROP': 'TextEdit', 'ESTADO': 'TextEdit', 'MUNICIPIO': 'TextEdit', 'ID': '', });
lyr_TERRENOS_1.set('fieldLabels', {'PROPIETARI': 'inline label - visible with data', 'NUM_CABEZA': 'inline label - visible with data', 'AREA': 'inline label - visible with data', 'TIPO_PROP': 'inline label - visible with data', 'ESTADO': 'inline label - visible with data', 'MUNICIPIO': 'inline label - visible with data', 'ID': 'hidden field', });
lyr_TERRENOS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});