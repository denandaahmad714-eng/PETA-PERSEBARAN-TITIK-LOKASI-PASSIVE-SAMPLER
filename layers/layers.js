var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Clipped_1 = new ol.format.GeoJSON();
var features_Clipped_1 = format_Clipped_1.readFeatures(json_Clipped_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clipped_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clipped_1.addFeatures(features_Clipped_1);
var lyr_Clipped_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clipped_1, 
                style: style_Clipped_1,
                popuplayertitle: 'Clipped',
                interactive: true,
                title: '<img src="styles/legend/Clipped_1.png" /> Clipped'
            });
var format_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2 = new ol.format.GeoJSON();
var features_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2 = format_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.readFeatures(json_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.addFeatures(features_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2);
var lyr_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2, 
                style: style_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2,
                popuplayertitle: '[LapakGIS.com] Batas_Kabupaten_BIG_PPBW_V1',
                interactive: true,
                title: '<img src="styles/legend/LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.png" /> [LapakGIS.com] Batas_Kabupaten_BIG_PPBW_V1'
            });
var format_LapakGIScomBatas_Kecamatan_BIG_PPBW_3 = new ol.format.GeoJSON();
var features_LapakGIScomBatas_Kecamatan_BIG_PPBW_3 = format_LapakGIScomBatas_Kecamatan_BIG_PPBW_3.readFeatures(json_LapakGIScomBatas_Kecamatan_BIG_PPBW_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIScomBatas_Kecamatan_BIG_PPBW_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LapakGIScomBatas_Kecamatan_BIG_PPBW_3.addFeatures(features_LapakGIScomBatas_Kecamatan_BIG_PPBW_3);
var lyr_LapakGIScomBatas_Kecamatan_BIG_PPBW_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LapakGIScomBatas_Kecamatan_BIG_PPBW_3, 
                style: style_LapakGIScomBatas_Kecamatan_BIG_PPBW_3,
                popuplayertitle: '[LapakGIS.com] Batas_Kecamatan_BIG_PPBW',
                interactive: true,
                title: '<img src="styles/legend/LapakGIScomBatas_Kecamatan_BIG_PPBW_3.png" /> [LapakGIS.com] Batas_Kecamatan_BIG_PPBW'
            });
var format_SHP2022PASSIVE_4 = new ol.format.GeoJSON();
var features_SHP2022PASSIVE_4 = format_SHP2022PASSIVE_4.readFeatures(json_SHP2022PASSIVE_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP2022PASSIVE_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP2022PASSIVE_4.addFeatures(features_SHP2022PASSIVE_4);
var lyr_SHP2022PASSIVE_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP2022PASSIVE_4, 
                style: style_SHP2022PASSIVE_4,
                popuplayertitle: 'SHP 2022 PASSIVE',
                interactive: true,
                title: '<img src="styles/legend/SHP2022PASSIVE_4.png" /> SHP 2022 PASSIVE'
            });
var format_SHP2023FIX_5 = new ol.format.GeoJSON();
var features_SHP2023FIX_5 = format_SHP2023FIX_5.readFeatures(json_SHP2023FIX_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP2023FIX_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP2023FIX_5.addFeatures(features_SHP2023FIX_5);
var lyr_SHP2023FIX_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP2023FIX_5, 
                style: style_SHP2023FIX_5,
                popuplayertitle: 'SHP 2023 FIX',
                interactive: true,
                title: '<img src="styles/legend/SHP2023FIX_5.png" /> SHP 2023 FIX'
            });
var format_SHP2024PASSIVE_6 = new ol.format.GeoJSON();
var features_SHP2024PASSIVE_6 = format_SHP2024PASSIVE_6.readFeatures(json_SHP2024PASSIVE_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP2024PASSIVE_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP2024PASSIVE_6.addFeatures(features_SHP2024PASSIVE_6);
var lyr_SHP2024PASSIVE_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP2024PASSIVE_6, 
                style: style_SHP2024PASSIVE_6,
                popuplayertitle: 'SHP 2024 PASSIVE',
                interactive: true,
                title: '<img src="styles/legend/SHP2024PASSIVE_6.png" /> SHP 2024 PASSIVE'
            });
var format_SHP2025FIX_7 = new ol.format.GeoJSON();
var features_SHP2025FIX_7 = format_SHP2025FIX_7.readFeatures(json_SHP2025FIX_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP2025FIX_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP2025FIX_7.addFeatures(features_SHP2025FIX_7);
var lyr_SHP2025FIX_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP2025FIX_7, 
                style: style_SHP2025FIX_7,
                popuplayertitle: 'SHP 2025 FIX',
                interactive: true,
                title: '<img src="styles/legend/SHP2025FIX_7.png" /> SHP 2025 FIX'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Clipped_1.setVisible(true);lyr_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.setVisible(true);lyr_LapakGIScomBatas_Kecamatan_BIG_PPBW_3.setVisible(true);lyr_SHP2022PASSIVE_4.setVisible(true);lyr_SHP2023FIX_5.setVisible(true);lyr_SHP2024PASSIVE_6.setVisible(true);lyr_SHP2025FIX_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Clipped_1,lyr_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2,lyr_LapakGIScomBatas_Kecamatan_BIG_PPBW_3,lyr_SHP2022PASSIVE_4,lyr_SHP2023FIX_5,lyr_SHP2024PASSIVE_6,lyr_SHP2025FIX_7];
lyr_Clipped_1.set('fieldAliases', {'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'IPM': 'IPM', });
lyr_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.set('fieldAliases', {'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'IPM': 'IPM', });
lyr_LapakGIScomBatas_Kecamatan_BIG_PPBW_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'kpdtn_mrk': 'kpdtn_mrk', });
lyr_SHP2022PASSIVE_4.set('fieldAliases', {'Tahun': 'Tahun', 'No': 'No', 'Lokasi': 'Lokasi', 'Kelurahan': 'Kelurahan', 'Kecamatan': 'Kecamatan', 'Wilayah': 'Wilayah', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Tanggal': 'Tanggal', 'Waktu/WIB': 'Waktu/WIB', 'Tanggal_1': 'Tanggal_1', 'Waktu/WIB_': 'Waktu/WIB_', 'NO? ?g/m��': 'NO? ?g/m��', 'SO? ?g/m��': 'SO? ?g/m��', 'Hujan/Hari': 'Hujan/Hari', 'Cerah/Hari': 'Cerah/Hari', 'Metode': 'Metode', });
lyr_SHP2023FIX_5.set('fieldAliases', {'Tahun': 'Tahun', 'No': 'No', 'Lokasi': 'Lokasi', 'Kelurahan': 'Kelurahan', 'Kecamatan': 'Kecamatan', 'Wilayah': 'Wilayah', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Tanggal': 'Tanggal', 'Waktu/WIB': 'Waktu/WIB', 'Tanggal_1': 'Tanggal_1', 'Waktu/WIB_': 'Waktu/WIB_', 'NO? ?g/m��': 'NO? ?g/m��', 'SO? ?g/m��': 'SO? ?g/m��', 'Hujan/Hari': 'Hujan/Hari', 'Cerah/Hari': 'Cerah/Hari', 'Metode': 'Metode', });
lyr_SHP2024PASSIVE_6.set('fieldAliases', {'Tahun': 'Tahun', 'No': 'No', 'Lokasi': 'Lokasi', 'Kelurahan': 'Kelurahan', 'Kecamatan': 'Kecamatan', 'Wilayah': 'Wilayah', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Tanggal': 'Tanggal', 'Waktu/WIB': 'Waktu/WIB', 'Tanggal_1': 'Tanggal_1', 'Waktu/WIB_': 'Waktu/WIB_', 'NO?g/m�': 'NO?g/m�', 'SO?g/m�': 'SO?g/m�', 'Hujan/Hari': 'Hujan/Hari', 'Cerah/Hari': 'Cerah/Hari', 'Metode': 'Metode', });
lyr_SHP2025FIX_7.set('fieldAliases', {'Tahun': 'Tahun', 'No': 'No', 'Lokasi': 'Lokasi', 'Kelurahan': 'Kelurahan', 'Kecamatan': 'Kecamatan', 'Wilayah': 'Wilayah', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Tanggal': 'Tanggal', 'Waktu/WIB': 'Waktu/WIB', 'Tanggal_1': 'Tanggal_1', 'Waktu/WIB_': 'Waktu/WIB_', 'NO? ?g/m��': 'NO? ?g/m��', 'SO? ?g/m��': 'SO? ?g/m��', 'Hujan/Hari': 'Hujan/Hari', 'Cerah/Hari': 'Cerah/Hari', 'Metode': 'Metode', });
lyr_Clipped_1.set('fieldImages', {'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'IPM': 'TextEdit', });
lyr_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.set('fieldImages', {'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'IPM': 'TextEdit', });
lyr_LapakGIScomBatas_Kecamatan_BIG_PPBW_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'kpdtn_mrk': 'Range', });
lyr_SHP2022PASSIVE_4.set('fieldImages', {'Tahun': '', 'No': '', 'Lokasi': '', 'Kelurahan': '', 'Kecamatan': '', 'Wilayah': '', 'Latitude': '', 'Longitude': '', 'Tanggal': '', 'Waktu/WIB': '', 'Tanggal_1': '', 'Waktu/WIB_': '', 'NO? ?g/m��': '', 'SO? ?g/m��': '', 'Hujan/Hari': '', 'Cerah/Hari': '', 'Metode': '', });
lyr_SHP2023FIX_5.set('fieldImages', {'Tahun': '', 'No': '', 'Lokasi': '', 'Kelurahan': '', 'Kecamatan': '', 'Wilayah': '', 'Latitude': '', 'Longitude': '', 'Tanggal': '', 'Waktu/WIB': '', 'Tanggal_1': '', 'Waktu/WIB_': '', 'NO? ?g/m��': '', 'SO? ?g/m��': '', 'Hujan/Hari': '', 'Cerah/Hari': '', 'Metode': '', });
lyr_SHP2024PASSIVE_6.set('fieldImages', {'Tahun': '', 'No': '', 'Lokasi': '', 'Kelurahan': '', 'Kecamatan': '', 'Wilayah': '', 'Latitude': '', 'Longitude': '', 'Tanggal': '', 'Waktu/WIB': '', 'Tanggal_1': '', 'Waktu/WIB_': '', 'NO?g/m�': '', 'SO?g/m�': '', 'Hujan/Hari': '', 'Cerah/Hari': '', 'Metode': '', });
lyr_SHP2025FIX_7.set('fieldImages', {'Tahun': '', 'No': '', 'Lokasi': '', 'Kelurahan': '', 'Kecamatan': '', 'Wilayah': '', 'Latitude': '', 'Longitude': '', 'Tanggal': '', 'Waktu/WIB': '', 'Tanggal_1': '', 'Waktu/WIB_': '', 'NO? ?g/m��': '', 'SO? ?g/m��': '', 'Hujan/Hari': '', 'Cerah/Hari': '', 'Metode': '', });
lyr_Clipped_1.set('fieldLabels', {'METADATA': 'no label', 'SRS_ID': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'IPM': 'no label', });
lyr_LapakGIScomBatas_Kabupaten_BIG_PPBW_V1_2.set('fieldLabels', {'METADATA': 'no label', 'SRS_ID': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'IPM': 'no label', });
lyr_LapakGIScomBatas_Kecamatan_BIG_PPBW_3.set('fieldLabels', {'OBJECTID': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'kpdtn_mrk': 'no label', });
lyr_SHP2022PASSIVE_4.set('fieldLabels', {'Tahun': 'inline label - visible with data', 'No': 'inline label - visible with data', 'Lokasi': 'inline label - visible with data', 'Kelurahan': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Wilayah': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Tanggal': 'inline label - visible with data', 'Waktu/WIB': 'inline label - visible with data', 'Tanggal_1': 'inline label - visible with data', 'Waktu/WIB_': 'inline label - visible with data', 'NO? ?g/m��': 'inline label - visible with data', 'SO? ?g/m��': 'inline label - visible with data', 'Hujan/Hari': 'inline label - visible with data', 'Cerah/Hari': 'inline label - visible with data', 'Metode': 'inline label - visible with data', });
lyr_SHP2023FIX_5.set('fieldLabels', {'Tahun': 'inline label - visible with data', 'No': 'inline label - visible with data', 'Lokasi': 'inline label - visible with data', 'Kelurahan': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Wilayah': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Tanggal': 'inline label - visible with data', 'Waktu/WIB': 'inline label - visible with data', 'Tanggal_1': 'inline label - visible with data', 'Waktu/WIB_': 'inline label - visible with data', 'NO? ?g/m��': 'inline label - visible with data', 'SO? ?g/m��': 'inline label - visible with data', 'Hujan/Hari': 'inline label - visible with data', 'Cerah/Hari': 'inline label - visible with data', 'Metode': 'inline label - visible with data', });
lyr_SHP2024PASSIVE_6.set('fieldLabels', {'Tahun': 'inline label - visible with data', 'No': 'inline label - visible with data', 'Lokasi': 'inline label - visible with data', 'Kelurahan': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Wilayah': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Tanggal': 'inline label - visible with data', 'Waktu/WIB': 'inline label - visible with data', 'Tanggal_1': 'inline label - visible with data', 'Waktu/WIB_': 'inline label - visible with data', 'NO?g/m�': 'inline label - visible with data', 'SO?g/m�': 'inline label - visible with data', 'Hujan/Hari': 'inline label - visible with data', 'Cerah/Hari': 'inline label - visible with data', 'Metode': 'inline label - visible with data', });
lyr_SHP2025FIX_7.set('fieldLabels', {'Tahun': 'inline label - visible with data', 'No': 'inline label - visible with data', 'Lokasi': 'header label - visible with data', 'Kelurahan': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Wilayah': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Tanggal': 'inline label - visible with data', 'Waktu/WIB': 'inline label - visible with data', 'Tanggal_1': 'inline label - visible with data', 'Waktu/WIB_': 'inline label - visible with data', 'NO? ?g/m��': 'inline label - visible with data', 'SO? ?g/m��': 'inline label - visible with data', 'Hujan/Hari': 'inline label - visible with data', 'Cerah/Hari': 'inline label - visible with data', 'Metode': 'inline label - visible with data', });
lyr_SHP2025FIX_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});